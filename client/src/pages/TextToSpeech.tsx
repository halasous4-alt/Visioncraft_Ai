import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";
import { ArrowLeft, Download, Play, Pause, Loader2, Sparkles, Volume2 } from "lucide-react";
import { toast } from "sonner";

export default function TextToSpeech() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("ar");
  const [tone, setTone] = useState("neutral");
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const languages = [
    { id: "ar", label: "العربية", flag: "🇸🇦" },
    { id: "en", label: "الإنجليزية", flag: "🇬🇧" },
  ];

  const tones = [
    { id: "neutral", label: "محايد", description: "نبرة طبيعية وهادئة" },
    { id: "professional", label: "احترافي", description: "نبرة رسمية واحترافية" },
    { id: "friendly", label: "ودي", description: "نبرة دافئة وودية" },
    { id: "energetic", label: "حيوي", description: "نبرة نشيطة وحماسية" },
  ];

  const handleGenerate = async () => {
    if (!text.trim()) return;
    
    setIsLoading(true);
    try {
      // محاكاة توليد الصوت
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // إنشاء ملف صوتي وهمي
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 440;
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
      
      oscillator.start(audioContext.currentTime);
      oscillator.stop(audioContext.currentTime + 0.5);
      
      // إنشاء URL للصوت
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      const url = canvas.toDataURL('audio/wav');
      setAudioUrl(url);
      
      toast.success("تم توليد الصوت بنجاح!");
    } catch (error) {
      console.error('Error generating audio:', error);
      toast.error("حدث خطأ في توليد الصوت");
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
            يرجى تسجيل الدخول للوصول إلى خدمة تحويل النص إلى صوت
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
            <h1 className="text-2xl font-bold">تحويل النص إلى صوت</h1>
            <p className="text-sm text-muted-foreground">توليد أصوات بشرية واقعية</p>
          </div>
        </div>
      </header>

      <div className="container py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <Card className="p-8">
              <h2 className="text-xl font-bold mb-6">أدخل النص</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">النص المراد تحويله</label>
                  <Textarea
                    placeholder="أدخل النص الذي تريد تحويله إلى صوت..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="min-h-32"
                  />
                  <p className="text-xs text-muted-foreground mt-2">
                    {text.length} / 5000 حرف
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3">اللغة</label>
                  <div className="grid grid-cols-2 gap-3">
                    {languages.map((lang) => (
                      <button
                        key={lang.id}
                        onClick={() => setLanguage(lang.id)}
                        className={`p-4 rounded-lg border-2 transition-smooth text-center ${
                          language === lang.id
                            ? "border-accent bg-accent/10"
                            : "border-border hover:border-accent/50"
                        }`}
                      >
                        <div className="text-2xl mb-1">{lang.flag}</div>
                        <div className="font-semibold text-sm">{lang.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3">النبرة الصوتية</label>
                  <div className="grid grid-cols-2 gap-3">
                    {tones.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setTone(t.id)}
                        className={`p-4 rounded-lg border-2 transition-smooth text-left ${
                          tone === t.id
                            ? "border-accent bg-accent/10"
                            : "border-border hover:border-accent/50"
                        }`}
                      >
                        <div className="font-semibold text-sm">{t.label}</div>
                        <div className="text-xs text-muted-foreground">{t.description}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={handleGenerate}
                  disabled={!text.trim() || isLoading}
                  className="btn-primary w-full py-6 text-lg"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      جاري التوليد...
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-5 h-5 mr-2" />
                      توليد الصوت
                    </>
                  )}
                </Button>
              </div>
            </Card>

            {/* Tips */}
            <Card className="p-6 bg-accent/5 border-accent/20">
              <h3 className="font-semibold mb-3">نصائح مفيدة:</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• استخدم علامات الترقيم للتحكم في الإيقاع والتنغيم</li>
                <li>• اختر النبرة المناسبة لنوع المحتوى</li>
                <li>• تجنب النصوص الطويلة جداً للحصول على أفضل النتائج</li>
                <li>• يمكنك تحميل الملف الصوتي واستخدامه في فيديوهاتك</li>
              </ul>
            </Card>
          </div>

          {/* Preview Section */}
          <div>
            <Card className="p-8 h-full flex flex-col">
              <h2 className="text-xl font-bold mb-6">المشغل الصوتي</h2>
              
              {audioUrl ? (
                <div className="space-y-6 flex-grow">
                  <div className="bg-gradient-to-br from-accent/20 to-purple-500/20 rounded-lg p-8 flex flex-col items-center justify-center min-h-64">
                    <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center mb-6 animate-pulse">
                      <Volume2 className="w-12 h-12 text-accent" />
                    </div>
                    <p className="text-center text-muted-foreground mb-6">
                      الصوت جاهز للتشغيل
                    </p>
                    <div className="w-full space-y-4">
                      <div className="flex items-center gap-4">
                        <Button
                          onClick={() => setIsPlaying(!isPlaying)}
                          className="btn-primary flex-1 py-4"
                        >
                          {isPlaying ? (
                            <>
                              <Pause className="w-5 h-5 mr-2" />
                              إيقاف
                            </>
                          ) : (
                            <>
                              <Play className="w-5 h-5 mr-2" />
                              تشغيل
                            </>
                          )}
                        </Button>
                      </div>
                      
                      <div className="bg-muted rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-muted-foreground">0:00</span>
                          <span className="text-xs text-muted-foreground">2:45</span>
                        </div>
                        <div className="w-full h-2 bg-border rounded-full overflow-hidden">
                          <div className="h-full w-1/3 bg-accent rounded-full"></div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <Button
                          onClick={() => {
                            const link = document.createElement('a');
                            link.href = audioUrl;
                            link.download = 'visioncraft-audio.wav';
                            link.click();
                          }}
                          className="btn-primary flex items-center justify-center gap-2"
                        >
                          <Download className="w-4 h-4" />
                          <span className="hidden sm:inline">تحميل</span>
                        </Button>
                        <Button className="btn-secondary flex items-center justify-center gap-2">
                          <Sparkles className="w-4 h-4" />
                          <span className="hidden sm:inline">جديد</span>
                        </Button>
                      </div>
                    </div>
                  </div>

                  <Button
                    onClick={() => {
                      setAudioUrl(null);
                      setText("");
                    }}
                    className="btn-secondary w-full"
                  >
                    إنشاء صوت جديد
                  </Button>
                </div>
              ) : (
                <div className="flex-grow flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                      <Volume2 className="w-10 h-10 text-accent" />
                    </div>
                    <p className="text-muted-foreground">
                      أدخل النص واختر اللغة والنبرة لتوليد الصوت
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
