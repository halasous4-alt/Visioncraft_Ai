import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";
import { Sparkles, Image, FileText, Zap, TrendingUp, Palette, BarChart3, ArrowRight } from "lucide-react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  const features = [
    {
      icon: Image,
      title: "مولّد الصور بالذكاء الاصطناعي",
      description: "توليد صور واقعية وسينمائية وكرتونية عالية الجودة من وصف نصي بسيط",
    },
    {
      icon: FileText,
      title: "مولّد النصوص والسكريبتات",
      description: "إنشاء سكريبتات فيديو وتعليقات لوسائل التواصل الاجتماعي تلقائياً",
    },
    {
      icon: Zap,
      title: "تحويل النص إلى صوت",
      description: "توليد أصوات بشرية واقعية بلغات وأنبرات مختلفة",
    },
    {
      icon: TrendingUp,
      title: "تحليل المحتوى الرائج",
      description: "تحليل الفيديوهات الرائجة واستخراج أفكار محتوى أصلية",
    },
    {
      icon: Palette,
      title: "تخصيص الهوية البصرية",
      description: "رفع شعارك واختر ألوانك لتطبيقها على جميع المخرجات",
    },
    {
      icon: BarChart3,
      title: "لوحة التحكم والإحصائيات",
      description: "تتبع استخدامك وإدارة اشتراكك بسهولة",
    },
  ];

  const plans = [
    {
      name: "مجاني",
      price: "0",
      description: "ابدأ مع الميزات الأساسية",
      features: [
        "5 صور شهرياً",
        "3 نصوص شهرياً",
        "2 تحويل صوت شهرياً",
        "تحليل واحد شهرياً",
        "دعم عربي وإنجليزي",
      ],
      cta: "ابدأ الآن",
      highlighted: false,
    },
    {
      name: "أساسي",
      price: "10",
      description: "للمنشئين الناشئين",
      features: [
        "50 صورة شهرياً",
        "50 نص شهرياً",
        "50 تحويل صوت شهرياً",
        "10 تحليلات شهرياً",
        "تخصيص الهوية البصرية",
        "دعم الأولويات",
      ],
      cta: "اشترك الآن",
      highlighted: false,
    },
    {
      name: "احترافي",
      price: "25",
      description: "للمنشئين المحترفين",
      features: [
        "500 صورة شهرياً",
        "500 نص شهرياً",
        "500 تحويل صوت شهرياً",
        "100 تحليل شهرياً",
        "تخصيص كامل للهوية البصرية",
        "أولويات عالية",
        "دعم 24/7",
      ],
      cta: "اشترك الآن",
      highlighted: true,
    },
    {
      name: "متقدم",
      price: "50",
      description: "للوكالات والشركات",
      features: [
        "استخدام غير محدود",
        "أولويات قصوى",
        "API مخصص",
        "دعم مخصص 24/7",
        "تقارير متقدمة",
        "تكامل مع أدوات أخرى",
        "ضمان وقت التشغيل",
      ],
      cta: "اتصل بنا",
      highlighted: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-purple-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold gradient-text">VisionCraft AI</h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-foreground hover:text-accent transition-smooth">
              المميزات
            </a>
            <a href="#pricing" className="text-foreground hover:text-accent transition-smooth">
              التسعير
            </a>
            <a href="#" className="text-foreground hover:text-accent transition-smooth">
              حول
            </a>
          </nav>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-muted-foreground">مرحباً، {user?.name}</span>
                <Button
                  onClick={() => navigate("/dashboard")}
                  className="btn-primary"
                >
                  لوحة التحكم
                </Button>
              </>
            ) : (
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                className="btn-primary"
              >
                دخول
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-b from-white to-muted/30 dark:from-slate-900 dark:to-slate-800">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              حول أفكارك إلى <span className="gradient-text">محتوى احترافي</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              منصة متكاملة تجمع قوة الذكاء الاصطناعي لتحويل أفكارك البسيطة إلى محتوى بصري واحترافي في ثوانٍ معدودة. صور، نصوص، أصوات، وتحليلات - كل ما تحتاجه في مكان واحد.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isAuthenticated ? (
                <>
                  <Button
                    onClick={() => navigate("/image-generator")}
                    className="btn-primary text-lg py-6 px-8"
                  >
                    ابدأ الإنشاء <ArrowRight className="w-5 h-5 mr-2" />
                  </Button>
                  <Button
                    onClick={() => navigate("/dashboard")}
                    className="btn-secondary text-lg py-6 px-8"
                  >
                    لوحة التحكم
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    onClick={() => (window.location.href = getLoginUrl())}
                    className="btn-primary text-lg py-6 px-8"
                  >
                    ابدأ الإنشاء مجاناً <ArrowRight className="w-5 h-5 mr-2" />
                  </Button>
                  <Button
                    onClick={() => (window.location.href = getLoginUrl())}
                    className="btn-secondary text-lg py-6 px-8"
                  >
                    تعرف على المزيد
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="section-padding bg-background">
        <div className="container">
          <h3 className="text-3xl font-bold text-center mb-12">ماذا تريد أن تنشئ؟</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: Image, title: "إنشاء صورة", description: "توليد صور احترافية", path: "/image-generator" },
              { icon: FileText, title: "إنشاء نص", description: "كتابة سكريبتات وتعليقات", path: "/text-generator" },
              { icon: Zap, title: "توليد فكرة", description: "اكتشف أفكار رائجة", path: "/trend-analyzer" },
            ].map((action, idx) => (
              <Card
                key={idx}
                className="p-8 text-center cursor-pointer card-hover"
                onClick={() => isAuthenticated ? navigate(action.path) : (window.location.href = getLoginUrl())}
              >
                <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <action.icon className="w-8 h-8 text-accent" />
                </div>
                <h4 className="text-xl font-semibold mb-2">{action.title}</h4>
                <p className="text-muted-foreground">{action.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section-padding bg-muted/50 dark:bg-slate-800/50">
        <div className="container">
          <h3 className="text-4xl font-bold text-center mb-4">المميزات الرئيسية</h3>
          <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
            كل الأدوات التي تحتاجها لإنشاء محتوى احترافي بسهولة وسرعة
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <Card key={idx} className="p-8 shadow-soft hover:shadow-lg transition-smooth">
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h4 className="text-xl font-semibold mb-3">{feature.title}</h4>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="section-padding bg-background">
        <div className="container">
          <h3 className="text-4xl font-bold text-center mb-4">خطط التسعير</h3>
          <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
            اختر الخطة التي تناسب احتياجاتك. يمكنك الترقية في أي وقت
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {plans.map((plan, idx) => (
              <Card
                key={idx}
                className={`p-8 flex flex-col ${
                  plan.highlighted
                    ? "border-2 border-accent shadow-lg scale-105 md:scale-100 lg:scale-105"
                    : ""
                }`}
              >
                {plan.highlighted && (
                  <div className="mb-4 inline-block">
                    <span className="bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">
                      الأكثر شيوعاً
                    </span>
                  </div>
                )}
                <h4 className="text-2xl font-bold mb-2">{plan.name}</h4>
                <p className="text-muted-foreground mb-4">{plan.description}</p>
                <div className="mb-6">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="text-muted-foreground">/شهر</span>
                </div>
                <Button
                  onClick={() => isAuthenticated ? navigate("/pricing") : (window.location.href = getLoginUrl())}
                  className={plan.highlighted ? "btn-primary mb-6" : "btn-secondary mb-6"}
                >
                  {plan.cta}
                </Button>
                <ul className="space-y-3 flex-grow">
                  {plan.features.map((feature, fidx) => (
                    <li key={fidx} className="flex items-start gap-3">
                      <span className="text-accent mt-1">✓</span>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-accent/10 via-purple-500/10 to-pink-500/10">
        <div className="container text-center">
          <h3 className="text-4xl font-bold mb-6">جاهز لبدء الإنشاء؟</h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            انضم إلى آلاف صناع المحتوى الذين يستخدمون VisionCraft AI لإنشاء محتوى احترافي
          </p>
          <Button
            onClick={() => isAuthenticated ? navigate("/image-generator") : (window.location.href = getLoginUrl())}
            className="btn-primary text-lg py-6 px-8"
          >
            ابدأ مجاناً الآن <ArrowRight className="w-5 h-5 mr-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 dark:bg-slate-800/50 border-t border-border py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h5 className="font-bold mb-4">VisionCraft AI</h5>
              <p className="text-sm text-muted-foreground">منصة الذكاء الاصطناعي لصناع المحتوى</p>
            </div>
            <div>
              <h5 className="font-bold mb-4">المنتج</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#features" className="hover:text-accent transition-smooth">المميزات</a></li>
                <li><a href="#pricing" className="hover:text-accent transition-smooth">التسعير</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4">الشركة</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition-smooth">حول</a></li>
                <li><a href="#" className="hover:text-accent transition-smooth">المدونة</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-4">قانوني</h5>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-accent transition-smooth">الخصوصية</a></li>
                <li><a href="#" className="hover:text-accent transition-smooth">الشروط</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 VisionCraft AI. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
