import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";
import { ArrowLeft, Link as LinkIcon, Loader2, Sparkles, TrendingUp, Copy, Save } from "lucide-react";
import { toast } from "sonner";

export default function TrendAnalyzer() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [videoUrl, setVideoUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [analysis, setAnalysis] = useState<{
    title: string;
    mainTheme: string;
    keyPoints: string[];
    targetAudience: string;
    suggestedIdeas: string[];
    trendingElements: string[];
  } | null>(null);

  const handleAnalyze = async () => {
    if (!videoUrl.trim()) return;
    
    setIsLoading(true);
    try {
      // محاكاة تحليل الفيديو
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setAnalysis({
        title: "تحليل المحتوى الرائج",
        mainTheme: "نصائح العمل من المنزل وزيادة الإنتاجية",
        keyPoints: [
          "أهمية بيئة العمل المناسبة",
          "إدارة الوقت والجدولة",
          "التوازن بين العمل والحياة الشخصية",
          "أدوات الإنتاجية الحديثة",
        ],
        targetAudience: "العاملون بالعمل الحر والموظفون البعيدون",
        suggestedIdeas: [
          "تحدي تنظيم مكتب العمل المنزلي",
          "روتين صباحي للعاملين بالعمل من المنزل",
          "أفضل التطبيقات لإدارة المشاريع",
          "نصائح للتركيز والإنتاجية",
          "كيفية تجنب الملل في العمل المنزلي",
        ],
        trendingElements: [
          "محتوى تعليمي عملي",
          "نصائح قابلة للتطبيق الفوري",
          "شهادات حقيقية من المستخدمين",
          "مقارنات بين الأدوات والتطبيقات",
        ],
      });
    } catch (error) {
      console.error('Error analyzing video:', error);
      toast.error("حدث خطأ في التحليل");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyIdea = (idea: string) => {
    navigator.clipboard.writeText(idea);
    toast.success("تم نسخ الفكرة!");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold mb-4">يجب تسجيل الدخول أولاً</h2>
          <p className="text-muted-foreground mb-6">
            يرجى تسجيل الدخول للوصول إلى محلل المحتوى الرائج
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
            <h1 className="text-2xl font-bold">محلل المحتوى الرائج</h1>
            <p className="text-sm text-muted-foreground">تحليل الفيديوهات واستخراج أفكار أصلية</p>
          </div>
        </div>
      </header>

      <div className="container py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1">
            <Card className="p-8 sticky top-24">
              <h2 className="text-xl font-bold mb-6">أدخل رابط الفيديو</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">رابط الفيديو</label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="https://youtube.com/watch?v=..."
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      className="flex-grow"
                    />
                    <button className="p-2 hover:bg-muted rounded-lg transition-smooth">
                      <LinkIcon className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <Button
                  onClick={handleAnalyze}
                  disabled={!videoUrl.trim() || isLoading}
                  className="btn-primary w-full py-6 text-lg"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      جاري التحليل...
                    </>
                  ) : (
                    <>
                      <TrendingUp className="w-5 h-5 mr-2" />
                      تحليل الفيديو
                    </>
                  )}
                </Button>

                <div className="pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground mb-3">المنصات المدعومة:</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">▶️</span>
                      <span>YouTube</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">📱</span>
                      <span>TikTok</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">📸</span>
                      <span>Instagram</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2 space-y-6">
            {analysis ? (
              <>
                {/* Main Theme */}
                <Card className="p-8">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-accent" />
                    الموضوع الرئيسي
                  </h3>
                  <p className="text-lg text-foreground">{analysis.mainTheme}</p>
                </Card>

                {/* Key Points */}
                <Card className="p-8">
                  <h3 className="text-xl font-bold mb-4">النقاط الرئيسية</h3>
                  <ul className="space-y-3">
                    {analysis.keyPoints.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="text-accent font-bold mt-1">{idx + 1}.</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </Card>

                {/* Target Audience */}
                <Card className="p-8">
                  <h3 className="text-xl font-bold mb-4">الجمهور المستهدف</h3>
                  <p className="text-foreground">{analysis.targetAudience}</p>
                </Card>

                {/* Trending Elements */}
                <Card className="p-8">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-accent" />
                    العناصر الرائجة
                  </h3>
                  <div className="space-y-2">
                    {analysis.trendingElements.map((element, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 bg-accent/5 rounded-lg">
                        <span className="text-accent">✓</span>
                        <span>{element}</span>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Suggested Ideas */}
                <Card className="p-8">
                  <h3 className="text-xl font-bold mb-4">أفكار محتوى مقترحة</h3>
                  <div className="space-y-3">
                    {analysis.suggestedIdeas.map((idea, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-muted rounded-lg flex items-center justify-between group hover:bg-accent/10 transition-smooth"
                      >
                        <span>{idea}</span>
                        <button
                          onClick={() => handleCopyIdea(idea)}
                          className="opacity-0 group-hover:opacity-100 transition-smooth p-2 hover:bg-background rounded-lg"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </Card>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-4">
                  <Button
                    onClick={() => {
                      setAnalysis(null);
                      setVideoUrl("");
                    }}
                    className="btn-secondary"
                  >
                    تحليل فيديو جديد
                  </Button>
                  <Button className="btn-primary flex items-center justify-center gap-2">
                    <Save className="w-4 h-4" />
                    حفظ النتائج
                  </Button>
                </div>
              </>
            ) : (
              <Card className="p-16 text-center">
                <div className="w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-12 h-12 text-accent" />
                </div>
                <h3 className="text-2xl font-bold mb-3">ابدأ التحليل</h3>
                <p className="text-muted-foreground">
                  أدخل رابط فيديو من YouTube أو TikTok أو Instagram لتحليل محتواه واستخراج أفكار جديدة
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
