import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";
import { ArrowLeft, Download, Edit2, Share2, Loader2, Sparkles } from "lucide-react";

export default function ImageGenerator() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("realistic");
  const [isLoading, setIsLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const styles = [
    { id: "realistic", label: "واقعي", description: "صور واقعية وطبيعية" },
    { id: "cinematic", label: "سينمائي", description: "صور درامية وسينمائية" },
    { id: "cartoon", label: "كرتوني", description: "صور كرتونية وملونة" },
  ];

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsLoading(true);
    try {
      // محاكاة توليد الصورة
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // صورة وهمية للعرض
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const gradient = ctx.createLinearGradient(0, 0, 512, 512);
        gradient.addColorStop(0, '#667eea');
        gradient.addColorStop(1, '#764ba2');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 512, 512);
        
        ctx.fillStyle = 'white';
        ctx.font = 'bold 24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(`${prompt.substring(0, 30)}...`, 256, 256);
      }
      setGeneratedImage(canvas.toDataURL());
    } catch (error) {
      console.error('Error generating image:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold mb-4">يجب تسجيل الدخول أولاً</h2>
          <p className="text-muted-foreground mb-6">
            يرجى تسجيل الدخول للوصول إلى مولّد الصور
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
            <h1 className="text-2xl font-bold">مولّد الصور</h1>
            <p className="text-sm text-muted-foreground">توليد صور احترافية بوصف نصي</p>
          </div>
        </div>
      </header>

      <div className="container py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <Card className="p-8">
              <h2 className="text-xl font-bold mb-6">صف صورتك</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">الوصف</label>
                  <Textarea
                    placeholder="صف الصورة التي تريدها بالتفصيل... مثال: منظر طبيعي جبلي في الغروب مع بحيرة زرقاء"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-32"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3">الأسلوب البصري</label>
                  <div className="grid grid-cols-3 gap-3">
                    {styles.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setStyle(s.id)}
                        className={`p-4 rounded-lg border-2 transition-smooth text-center ${
                          style === s.id
                            ? "border-accent bg-accent/10"
                            : "border-border hover:border-accent/50"
                        }`}
                      >
                        <div className="font-semibold">{s.label}</div>
                        <div className="text-xs text-muted-foreground">{s.description}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={handleGenerate}
                  disabled={!prompt.trim() || isLoading}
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
                      توليد الصورة
                    </>
                  )}
                </Button>
              </div>
            </Card>

            {/* Tips */}
            <Card className="p-6 bg-accent/5 border-accent/20">
              <h3 className="font-semibold mb-3">نصائح للحصول على نتائج أفضل:</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• كن محدداً في وصفك - أضف تفاصيل عن الألوان والإضاءة</li>
                <li>• اذكر نوع الفن أو الأسلوب المطلوب</li>
                <li>• استخدم كلمات وصفية قوية وغنية</li>
                <li>• حدد الحالة المزاجية والأجواء المطلوبة</li>
              </ul>
            </Card>
          </div>

          {/* Preview Section */}
          <div>
            <Card className="p-8 h-full flex flex-col">
              <h2 className="text-xl font-bold mb-6">معاينة</h2>
              
              {generatedImage ? (
                <div className="space-y-6 flex-grow">
                  <div className="bg-muted rounded-lg overflow-hidden aspect-square flex items-center justify-center">
                    <img
                      src={generatedImage}
                      alt="Generated"
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <Button
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = generatedImage;
                        link.download = 'visioncraft-image.png';
                        link.click();
                      }}
                      className="btn-primary flex items-center justify-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      <span className="hidden sm:inline">تحميل</span>
                    </Button>
                    <Button className="btn-secondary flex items-center justify-center gap-2">
                      <Edit2 className="w-4 h-4" />
                      <span className="hidden sm:inline">تعديل</span>
                    </Button>
                    <Button className="btn-secondary flex items-center justify-center gap-2">
                      <Share2 className="w-4 h-4" />
                      <span className="hidden sm:inline">نشر</span>
                    </Button>
                  </div>

                  <Button
                    onClick={() => {
                      setGeneratedImage(null);
                      setPrompt("");
                    }}
                    className="btn-secondary w-full"
                  >
                    إنشاء صورة جديدة
                  </Button>
                </div>
              ) : (
                <div className="flex-grow flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                      <Sparkles className="w-10 h-10 text-accent" />
                    </div>
                    <p className="text-muted-foreground">
                      أدخل وصفاً وانقر على "توليد الصورة" لبدء الإنشاء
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
