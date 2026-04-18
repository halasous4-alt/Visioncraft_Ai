import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";
import { ArrowLeft, Check, X, Zap } from "lucide-react";
import { toast } from "sonner";

export default function Pricing() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  const plans = [
    {
      id: "free",
      name: "مجاني",
      price: "0",
      description: "ابدأ مع الميزات الأساسية",
      features: [
        { name: "5 صور شهرياً", included: true },
        { name: "3 نصوص شهرياً", included: true },
        { name: "2 تحويل صوت شهرياً", included: true },
        { name: "تحليل واحد شهرياً", included: true },
        { name: "دعم عربي وإنجليزي", included: true },
        { name: "تخصيص الهوية البصرية", included: false },
        { name: "دعم الأولويات", included: false },
        { name: "API مخصص", included: false },
      ],
      cta: "ابدأ الآن",
      highlighted: false,
    },
    {
      id: "basic",
      name: "أساسي",
      price: "10",
      description: "للمنشئين الناشئين",
      features: [
        { name: "50 صورة شهرياً", included: true },
        { name: "50 نص شهرياً", included: true },
        { name: "50 تحويل صوت شهرياً", included: true },
        { name: "10 تحليلات شهرياً", included: true },
        { name: "دعم عربي وإنجليزي", included: true },
        { name: "تخصيص الهوية البصرية", included: true },
        { name: "دعم الأولويات", included: false },
        { name: "API مخصص", included: false },
      ],
      cta: "اشترك الآن",
      highlighted: false,
    },
    {
      id: "pro",
      name: "احترافي",
      price: "25",
      description: "للمنشئين المحترفين",
      features: [
        { name: "500 صورة شهرياً", included: true },
        { name: "500 نص شهرياً", included: true },
        { name: "500 تحويل صوت شهرياً", included: true },
        { name: "100 تحليل شهرياً", included: true },
        { name: "دعم عربي وإنجليزي", included: true },
        { name: "تخصيص الهوية البصرية", included: true },
        { name: "دعم الأولويات", included: true },
        { name: "API مخصص", included: false },
      ],
      cta: "اشترك الآن",
      highlighted: true,
    },
    {
      id: "advanced",
      name: "متقدم",
      price: "50",
      description: "للوكالات والشركات",
      features: [
        { name: "استخدام غير محدود", included: true },
        { name: "أولويات قصوى", included: true },
        { name: "دعم عربي وإنجليزي", included: true },
        { name: "تخصيص الهوية البصرية", included: true },
        { name: "دعم الأولويات", included: true },
        { name: "API مخصص", included: true },
        { name: "دعم مخصص 24/7", included: true },
        { name: "تقارير متقدمة", included: true },
      ],
      cta: "اتصل بنا",
      highlighted: false,
    },
  ];

  const comparisonTable = [
    { feature: "الصور الشهرية", free: "5", basic: "50", pro: "500", advanced: "غير محدود" },
    { feature: "النصوص الشهرية", free: "3", basic: "50", pro: "500", advanced: "غير محدود" },
    { feature: "تحويل الصوت الشهري", free: "2", basic: "50", pro: "500", advanced: "غير محدود" },
    { feature: "التحليلات الشهرية", free: "1", basic: "10", pro: "100", advanced: "غير محدود" },
    { feature: "تخصيص الهوية البصرية", free: "❌", basic: "✓", pro: "✓", advanced: "✓" },
    { feature: "دعم الأولويات", free: "❌", basic: "❌", pro: "✓", advanced: "✓" },
    { feature: "API مخصص", free: "❌", basic: "❌", pro: "❌", advanced: "✓" },
    { feature: "دعم 24/7", free: "❌", basic: "❌", pro: "❌", advanced: "✓" },
  ];

  const handleSubscribe = (planId: string) => {
    if (!isAuthenticated) {
      window.location.href = getLoginUrl();
      return;
    }
    toast.success(`تم اختيار خطة ${plans.find(p => p.id === planId)?.name}!`);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border py-4">
        <div className="container flex items-center gap-4">
          <button
            onClick={() => navigate("/")}
            className="p-2 hover:bg-muted rounded-lg transition-smooth"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold">خطط التسعير</h1>
            <p className="text-sm text-muted-foreground">اختر الخطة التي تناسب احتياجاتك</p>
          </div>
        </div>
      </header>

      <div className="container py-12">
        {/* Pricing Cards */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">خطط مرنة وبأسعار معقولة</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              ابدأ مجاناً وارقِ خطتك متى ما احتجت إلى المزيد من الميزات
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className={`p-8 flex flex-col ${
                  plan.highlighted
                    ? "border-2 border-accent shadow-lg scale-105 md:scale-100 lg:scale-105"
                    : ""
                }`}
              >
                {plan.highlighted && (
                  <div className="mb-4 inline-block">
                    <span className="bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 w-fit">
                      <Zap className="w-3 h-3" />
                      الأكثر شيوعاً
                    </span>
                  </div>
                )}

                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-muted-foreground mb-6 text-sm">{plan.description}</p>

                <div className="mb-8">
                  <span className="text-5xl font-bold">${plan.price}</span>
                  <span className="text-muted-foreground">/شهر</span>
                </div>

                <Button
                  onClick={() => handleSubscribe(plan.id)}
                  className={plan.highlighted ? "btn-primary mb-8" : "btn-secondary mb-8"}
                >
                  {plan.cta}
                </Button>

                <div className="space-y-4 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      {feature.included ? (
                        <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-5 h-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                      )}
                      <span className={feature.included ? "" : "text-muted-foreground"}>
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">مقارنة شاملة</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-4 px-4 font-bold">الميزة</th>
                  <th className="text-center py-4 px-4 font-bold">مجاني</th>
                  <th className="text-center py-4 px-4 font-bold">أساسي</th>
                  <th className="text-center py-4 px-4 font-bold">احترافي</th>
                  <th className="text-center py-4 px-4 font-bold">متقدم</th>
                </tr>
              </thead>
              <tbody>
                {comparisonTable.map((row, idx) => (
                  <tr key={idx} className="border-b border-border hover:bg-muted/50 transition-smooth">
                    <td className="py-4 px-4 font-semibold">{row.feature}</td>
                    <td className="text-center py-4 px-4">{row.free}</td>
                    <td className="text-center py-4 px-4">{row.basic}</td>
                    <td className="text-center py-4 px-4 bg-accent/5">{row.pro}</td>
                    <td className="text-center py-4 px-4">{row.advanced}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center">أسئلة شائعة</h2>
          <div className="space-y-6">
            {[
              {
                q: "هل يمكنني تغيير خطتي لاحقاً؟",
                a: "نعم، يمكنك الترقية أو التنزيل في أي وقت. التغييرات تسري فوراً.",
              },
              {
                q: "هل هناك فترة تجربة مجانية؟",
                a: "نعم، الخطة المجانية متاحة دائماً بدون الحاجة لبطاقة ائتمان.",
              },
              {
                q: "هل يمكنني الحصول على استرجاع أموالي؟",
                a: "نعم، نقدم ضمان استرجاع 30 يوم بدون أسئلة.",
              },
              {
                q: "هل هناك خصومات للدفع السنوي؟",
                a: "نعم، احصل على خصم 20% عند الاشتراك السنوي.",
              },
            ].map((item, idx) => (
              <Card key={idx} className="p-6">
                <h3 className="font-bold mb-3">{item.q}</h3>
                <p className="text-muted-foreground">{item.a}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-accent/10 via-purple-500/10 to-pink-500/10 rounded-lg p-12 text-center">
          <h3 className="text-3xl font-bold mb-4">جاهز للبدء؟</h3>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            اختر خطتك الآن وابدأ في إنشاء محتوى احترافي
          </p>
          <Button
            onClick={() => handleSubscribe("pro")}
            className="btn-primary text-lg py-6 px-8"
          >
            اختر الخطة الاحترافية
          </Button>
        </div>
      </div>
    </div>
  );
}
