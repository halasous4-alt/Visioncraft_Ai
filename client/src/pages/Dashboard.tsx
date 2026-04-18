import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";
import { ArrowLeft, Image, FileText, Volume2, TrendingUp, Settings, LogOut, Download, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function Dashboard() {
  const { user, isAuthenticated, logout } = useAuth();
  const [, navigate] = useLocation();

  const stats = [
    { icon: Image, label: "الصور المُنشأة", value: "24", limit: "50" },
    { icon: FileText, label: "النصوص المُنشأة", value: "18", limit: "50" },
    { icon: Volume2, label: "الأصوات المُنشأة", value: "12", limit: "50" },
    { icon: TrendingUp, label: "التحليلات", value: "5", limit: "10" },
  ];

  const recentContent = [
    {
      id: 1,
      type: "صورة",
      title: "منظر طبيعي جبلي",
      date: "2026-04-18",
      icon: Image,
    },
    {
      id: 2,
      type: "نص",
      title: "سكريبت فيديو عن الإنتاجية",
      date: "2026-04-17",
      icon: FileText,
    },
    {
      id: 3,
      type: "صوت",
      title: "تحويل نص إلى صوت - نبرة احترافية",
      date: "2026-04-16",
      icon: Volume2,
    },
    {
      id: 4,
      type: "صورة",
      title: "تصميم إعلان",
      date: "2026-04-15",
      icon: Image,
    },
  ];

  const currentPlan = {
    name: "أساسي",
    price: "$10",
    features: [
      "50 صورة شهرياً",
      "50 نص شهرياً",
      "50 تحويل صوت شهرياً",
      "10 تحليلات شهرياً",
    ],
    nextBillingDate: "2026-05-18",
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold mb-4">يجب تسجيل الدخول أولاً</h2>
          <p className="text-muted-foreground mb-6">
            يرجى تسجيل الدخول للوصول إلى لوحة التحكم
          </p>
          <Button
            onClick={() => (window.location.href = getLoginUrl())}
            className="btn-primary w-full"
          >
            دخول
          </Button>
        </Card>
      </div>
    );
  }

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border py-4">
        <div className="container flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/")}
              className="p-2 hover:bg-muted rounded-lg transition-smooth"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-2xl font-bold">لوحة التحكم</h1>
              <p className="text-sm text-muted-foreground">مرحباً، {user?.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button
              onClick={() => navigate("/brand-customization")}
              className="btn-secondary flex items-center gap-2"
            >
              <Settings className="w-4 h-4" />
              الإعدادات
            </Button>
            <Button
              onClick={handleLogout}
              className="btn-secondary flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              تسجيل الخروج
            </Button>
          </div>
        </div>
      </header>

      <div className="container py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats */}
            <div>
              <h2 className="text-2xl font-bold mb-6">إحصائيات الاستخدام</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {stats.map((stat, idx) => (
                  <Card key={idx} className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                        <p className="text-3xl font-bold">{stat.value}</p>
                      </div>
                      <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                        <stat.icon className="w-6 h-6 text-accent" />
                      </div>
                    </div>
                    <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent rounded-full"
                        style={{ width: `${(parseInt(stat.value) / parseInt(stat.limit)) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      {stat.value} من {stat.limit}
                    </p>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recent Content */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">المحتوى الأخير</h2>
                <Button
                  onClick={() => navigate("/")}
                  className="btn-secondary text-sm"
                >
                  إنشاء محتوى جديد
                </Button>
              </div>
              <div className="space-y-3">
                {recentContent.map((content) => (
                  <Card key={content.id} className="p-4 flex items-center justify-between hover:bg-muted/50 transition-smooth">
                    <div className="flex items-center gap-4 flex-grow">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                        <content.icon className="w-5 h-5 text-accent" />
                      </div>
                      <div className="flex-grow">
                        <p className="font-semibold">{content.title}</p>
                        <p className="text-xs text-muted-foreground">{content.date}</p>
                      </div>
                      <span className="text-xs bg-accent/10 text-accent px-3 py-1 rounded-full">
                        {content.type}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <button
                        onClick={() => toast.success("تم التحميل!")}
                        className="p-2 hover:bg-background rounded-lg transition-smooth"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toast.success("تم الحذف!")}
                        className="p-2 hover:bg-background rounded-lg transition-smooth text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Current Plan */}
            <Card className="p-8 bg-gradient-to-br from-accent/10 to-purple-500/10 border-accent/20">
              <h3 className="text-xl font-bold mb-4">الخطة الحالية</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">الخطة</p>
                  <p className="text-2xl font-bold">{currentPlan.name}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">السعر</p>
                  <p className="text-2xl font-bold">{currentPlan.price}</p>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="text-sm text-muted-foreground mb-3">المميزات المتضمنة:</p>
                  <ul className="space-y-2">
                    {currentPlan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <span className="text-accent mt-1">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-border pt-4">
                  <p className="text-xs text-muted-foreground mb-2">الفاتورة التالية:</p>
                  <p className="font-semibold">{currentPlan.nextBillingDate}</p>
                </div>
              </div>
            </Card>

            {/* Upgrade CTA */}
            <Card className="p-8">
              <h3 className="text-lg font-bold mb-4">ترقية خطتك</h3>
              <p className="text-sm text-muted-foreground mb-6">
                احصل على وصول غير محدود وميزات متقدمة
              </p>
              <Button
                onClick={() => navigate("/pricing")}
                className="btn-primary w-full"
              >
                عرض الخطط
              </Button>
            </Card>

            {/* Quick Actions */}
            <Card className="p-8">
              <h3 className="text-lg font-bold mb-4">الإجراءات السريعة</h3>
              <div className="space-y-3">
                <Button
                  onClick={() => navigate("/image-generator")}
                  className="btn-secondary w-full justify-start"
                >
                  <Image className="w-4 h-4 mr-2" />
                  إنشاء صورة
                </Button>
                <Button
                  onClick={() => navigate("/text-generator")}
                  className="btn-secondary w-full justify-start"
                >
                  <FileText className="w-4 h-4 mr-2" />
                  إنشاء نص
                </Button>
                <Button
                  onClick={() => navigate("/text-to-speech")}
                  className="btn-secondary w-full justify-start"
                >
                  <Volume2 className="w-4 h-4 mr-2" />
                  تحويل صوت
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
