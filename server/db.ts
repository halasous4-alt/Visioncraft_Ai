import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, subscriptionPlans, userSubscriptions, usageTracking, generatedContent, brandCustomization } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Subscription Plans
export async function getSubscriptionPlans() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(subscriptionPlans);
}

export async function getPlanBySlug(slug: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(subscriptionPlans).where(eq(subscriptionPlans.slug, slug)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// User Subscriptions
export async function getUserSubscription(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(userSubscriptions)
    .where(and(eq(userSubscriptions.userId, userId), eq(userSubscriptions.status, "active")))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createUserSubscription(userId: number, planId: number, stripeSubscriptionId?: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const endDate = new Date();
  endDate.setMonth(endDate.getMonth() + 1);
  
  await db.insert(userSubscriptions).values({
    userId,
    planId,
    status: "active",
    startDate: new Date(),
    endDate,
    stripeSubscriptionId,
  });
}

// Usage Tracking
export async function getMonthlyUsage(userId: number, month: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db
    .select()
    .from(usageTracking)
    .where(and(eq(usageTracking.userId, userId), eq(usageTracking.month, month)))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function incrementUsage(userId: number, month: string, type: "imagesUsed" | "textsUsed" | "audioUsed" | "analysisUsed") {
  const db = await getDb();
  if (!db) return;
  
  const existing = await getMonthlyUsage(userId, month);
  if (existing) {
    await db
      .update(usageTracking)
      .set({ [type]: existing[type] + 1 })
      .where(and(eq(usageTracking.userId, userId), eq(usageTracking.month, month)));
  } else {
    const newUsage: any = {
      userId,
      month,
      imagesUsed: 0,
      textsUsed: 0,
      audioUsed: 0,
      analysisUsed: 0,
    };
    newUsage[type] = 1;
    await db.insert(usageTracking).values(newUsage);
  }
}

// Generated Content
export async function saveGeneratedContent(userId: number, type: "image" | "text" | "audio" | "analysis", title: string, prompt?: string, content?: string, storageUrl?: string) {
  const db = await getDb();
  if (!db) return;
  
  await db.insert(generatedContent).values({
    userId,
    type,
    title,
    prompt,
    content,
    storageUrl,
    createdAt: new Date(),
  });
}

export async function getUserContent(userId: number, limit = 10) {
  const db = await getDb();
  if (!db) return [];
  
  return await db
    .select()
    .from(generatedContent)
    .where(eq(generatedContent.userId, userId))
    .limit(limit)
    .orderBy((t) => t.createdAt);
}

// Brand Customization
export async function getBrandCustomization(userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db
    .select()
    .from(brandCustomization)
    .where(eq(brandCustomization.userId, userId))
    .limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function saveBrandCustomization(userId: number, brandName?: string, logoUrl?: string, primaryColor?: string, secondaryColor?: string, accentColor?: string) {
  const db = await getDb();
  if (!db) return;
  
  const existing = await getBrandCustomization(userId);
  if (existing) {
    await db
      .update(brandCustomization)
      .set({
        brandName,
        logoUrl,
        primaryColor,
        secondaryColor,
        accentColor,
        updatedAt: new Date(),
      })
      .where(eq(brandCustomization.userId, userId));
  } else {
    await db.insert(brandCustomization).values({
      userId,
      brandName,
      logoUrl,
      primaryColor,
      secondaryColor,
      accentColor,
    });
  }
}
