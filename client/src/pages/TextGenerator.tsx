import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";
import { ArrowLeft, Copy, Download, Share2, Loader2, Sparkles, Lightbulb } from "lucide-react";
import { toast } from "sonner";

export default function TextGenerator() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [idea, setIdea] = useState("");
  const [contentType, setContentType] = useState("script");
  const [isLoading, setIsLoading] = useState(false);
  const [generatedText, setGeneratedText] = useState<string | null>(null);
  const [showTrending, setShowTrending] = useState(false);

  const contentTypes = [
    { id: "script", label: "سكريبت فيديو", description: "سكريبت كامل للفيديو" },
    { id: "instagram", label: "تعليق إنستغرام", description: "تعليق جذاب لإنستغرام" },
    { id: "tiktok", label: "تعليق تيك توك", description: "تعليق قصير وجذاب" },
    { id: "youtube", label: "وصف يوتيوب", description: "وصف فيديو يوتيوب" },
  ];

  const trendingIdeas = [
    "تحدي الطبخ السريع",
    "نصائح للعمل من المنزل",
    "تطبيقات مفيدة للإنتاجية",
    "رحلة سفر إلى دبي",
    "تعليم اللغة الإنجليزية",
    "تمارين اللياقة البدنية",
  ];

  const handleGenerate = async () => {
    if (!idea.trim()) return;
    
    setIsLoading(true);
    try {
      // محاكاة توليد النص
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const templates: Record<string, string> = {
        script: `[المقدمة]\nمرحباً بكم في فيديونا اليوم! سنتحدث عن: ${idea}\n\n[الجسم الرئيسي]\n${idea} هو موضوع مهم جداً. دعنا نستكشف النقاط الأساسية:\n\n1. النقطة الأولى: ...\n2. النقطة الثانية: ...\n3. النقطة الثالثة: ...\n\n[الخاتمة]\nشكراً لمشاهدتكم! لا تنسوا الاشتراك والإعجاب بالفيديو.`,
        instagram: `✨ ${idea}\n\nهل تعلم أن...؟ 🤔\n\n#${idea.replace(/\\s+/g, '_')} #محتوى #إنستغرام #يومي\n\n👍 اضغط لايك\n💬 شارك رأيك\n➡️ اتبعنا للمزيد`,
        tiktok: `🎬 ${idea}\n\n⏱️ فيديو قصير وممتع\n🔥 لا تفوتك!\n\n#${idea.replace(/\\s+/g, '_')} #فيديو #تيك_توك`,
        youtube: `${idea}\n\nفي هذا الفيديو، سنستكشف كل ما تحتاج معرفته عن ${idea}. تابع معنا لتعلم المزيد!`,
      };

      setGeneratedText(templates[contentType] || templates.script);
    } catch (error) {
      console.error('Error generating text:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (generatedText) {
      navigator.clipboard.writeText(generatedText);
      toast.success("تم نسخ النص!");
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold mb-4">يجب تسجيل الدخول أولاً</h2>
          <p className="text-muted-foreground mb-6">
            يرجى تسجيل الدخول للوصول إلى مولّد النصوص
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
            <h1 className="text-2xl font-bold">مولّد النصوص</h1>
            <p className="text-sm text-muted-foreground">إنشاء سكريبتات وتعليقات احترافية</p>
          </div>
        </div>
      </header>

      <div className="container py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <Card className="p-8">
              <h2 className="text-xl font-bold mb-6">أدخل فكرتك</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">الفكرة أو الموضوع</label>
                  <Textarea
                    placeholder="صف الموضوع الذي تريد كتابة نص عنه... مثال: نصائح للعمل من المنزل"
                    value={idea}
                    onChange={(e) => setIdea(e.target.value)}
                    className="min-h-24"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3">نوع المحتوى</label>
                  <div className="grid grid-cols-2 gap-3">
                    {contentTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setContentType(type.id)}
                        className={`p-4 rounded-lg border-2 transition-smooth text-left ${
                          contentType === type.id
                            ? "border-accent bg-accent/10"
                            : "border-border hover:border-accent/50"
                        }`}
                      >
                        <div className="font-semibold text-sm">{type.label}</div>
                        <div className="text-xs text-muted-foreground">{type.description}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={handleGenerate}
                  disabled={!idea.trim() || isLoading}
                  className="btn-primary w-full py-6 text-lg"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      جاري التوليد...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" />
                      توليد النص
                    </>
                  )}
                </Button>
              </div>
            </Card>

            {/* Trending Ideas */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-accent" />
                  أفكار رائجة
                </h3>
                <button
                  onClick={() => setShowTrending(!showTrending)}
                  className="text-sm text-accent hover:underline"
                >
                  {showTrending ? "إخفاء" : "عرض"}
                </button>
              </div>
              
              {showTrending && (
                <div className="space-y-2">
                  {trendingIdeas.map((idea, idx) => (
                    <button
                      key={idx}
                      onClick={() => setIdea(idea)}
                      className="w-full text-left p-3 rounded-lg bg-muted hover:bg-accent/10 transition-smooth text-sm"
                    >
                      {idea}
                    </button>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {/* Preview Section */}
          <div>
            <Card className="p-8 h-full flex flex-col">
              <h2 className="text-xl font-bold mb-6">النص المُنشأ</h2>
              
              {generatedText ? (
                <div className="space-y-6 flex-grow">
                  <div className="bg-muted rounded-lg p-6 flex-grow overflow-auto max-h-96">
                    <p className="text-sm whitespace-pre-wrap leading-relaxed">{generatedText}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <Button
                      onClick={handleCopy}
                      className="btn-primary flex items-center justify-center gap-2"
                    >
                      <Copy className="w-4 h-4" />
                      <span className="hidden sm:inline">نسخ</span>
                    </Button>
                    <Button className="btn-secondary flex items-center justify-center gap-2">
                      <Download className="w-4 h-4" />
                      <span className="hidden sm:inline">تحميل</span>
                    </Button>
                    <Button className="btn-secondary flex items-center justify-center gap-2">
                      <Share2 className="w-4 h-4" />
                      <span className="hidden sm:inline">نشر</span>
                    </Button>
                  </div>

                  <Button
                    onClick={() => {
                      setGeneratedText(null);
                      setIdea("");
                    }}
                    className="btn-secondary w-full"
                  >
                    إنشاء نص جديد
                  </Button>
                </div>
              ) : (
                <div className="flex-grow flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                      <Sparkles className="w-10 h-10 text-accent" />
                    </div>
                    <p className="text-muted-foreground">
                      أدخل فكرة واختر نوع المحتوى لبدء الإنشاء
                    </p>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
