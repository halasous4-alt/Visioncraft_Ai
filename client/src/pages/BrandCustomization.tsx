import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";
import { getLoginUrl } from "@/const";
import { ArrowLeft, Upload, Palette, Save, Eye, RotateCcw } from "lucide-react";
import { toast } from "sonner";

export default function BrandCustomization() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const [brandName, setBrandName] = useState("علامتي التجارية");
  const [primaryColor, setPrimaryColor] = useState("#667eea");
  const [secondaryColor, setSecondaryColor] = useState("#764ba2");
  const [accentColor, setAccentColor] = useState("#f093fb");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setLogoUrl(event.target?.result as string);
        toast.success("تم رفع الشعار بنجاح!");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    toast.success("تم حفظ إعدادات العلامة التجارية!");
  };

  const handleReset = () => {
    setBrandName("علامتي التجارية");
    setPrimaryColor("#667eea");
    setSecondaryColor("#764ba2");
    setAccentColor("#f093fb");
    setLogoUrl(null);
    toast.info("تم إعادة تعيين الإعدادات");
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold mb-4">يجب تسجيل الدخول أولاً</h2>
          <p className="text-muted-foreground mb-6">
            يرجى تسجيل الدخول للوصول إلى تخصيص العلامة التجارية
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
            <h1 className="text-2xl font-bold">تخصيص الهوية البصرية</h1>
            <p className="text-sm text-muted-foreground">خصص علامتك التجارية وألوانك</p>
          </div>
        </div>
      </header>

      <div className="container py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Settings Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Brand Name */}
            <Card className="p-8">
              <h2 className="text-xl font-bold mb-6">معلومات العلامة التجارية</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">اسم العلامة التجارية</label>
                  <Input
                    placeholder="أدخل اسم علامتك التجارية"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="text-lg"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">شعار العلامة التجارية</label>
                  <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-accent/50 transition-smooth cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      className="hidden"
                      id="logo-upload"
                    />
                    <label htmlFor="logo-upload" className="cursor-pointer block">
                      {logoUrl ? (
                        <div className="space-y-3">
                          <img src={logoUrl} alt="Logo" className="h-32 mx-auto" />
                          <p className="text-sm text-muted-foreground">انقر لتغيير الشعار</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <Upload className="w-12 h-12 text-muted-foreground mx-auto" />
                          <p className="font-semibold">اسحب الشعار هنا أو انقر للاختيار</p>
                          <p className="text-sm text-muted-foreground">PNG, JPG, SVG (حد أقصى 5MB)</p>
                        </div>
                      )}
                    </label>
                  </div>
                </div>
              </div>
            </Card>

            {/* Colors */}
            <Card className="p-8">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Palette className="w-5 h-5 text-accent" />
                الألوان الأساسية
              </h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold mb-3">اللون الأساسي</label>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <input
                        type="color"
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="w-20 h-20 rounded-lg cursor-pointer"
                      />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">القيمة الحالية:</p>
                      <Input
                        value={primaryColor}
                        onChange={(e) => setPrimaryColor(e.target.value)}
                        className="font-mono text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3">اللون الثانوي</label>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <input
                        type="color"
                        value={secondaryColor}
                        onChange={(e) => setSecondaryColor(e.target.value)}
                        className="w-20 h-20 rounded-lg cursor-pointer"
                      />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">القيمة الحالية:</p>
                      <Input
                        value={secondaryColor}
                        onChange={(e) => setSecondaryColor(e.target.value)}
                        className="font-mono text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3">لون التركيز</label>
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <input
                        type="color"
                        value={accentColor}
                        onChange={(e) => setAccentColor(e.target.value)}
                        className="w-20 h-20 rounded-lg cursor-pointer"
                      />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">القيمة الحالية:</p>
                      <Input
                        value={accentColor}
                        onChange={(e) => setAccentColor(e.target.value)}
                        className="font-mono text-sm"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Actions */}
            <div className="flex gap-4">
              <Button onClick={handleSave} className="btn-primary flex-1 py-6">
                <Save className="w-5 h-5 mr-2" />
                حفظ الإعدادات
              </Button>
              <Button onClick={handleReset} className="btn-secondary flex-1 py-6">
                <RotateCcw className="w-5 h-5 mr-2" />
                إعادة تعيين
              </Button>
            </div>
          </div>

          {/* Preview Section */}
          <div>
            <Card className="p-8 sticky top-24">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Eye className="w-5 h-5 text-accent" />
                معاينة
              </h2>

              <div className="space-y-6">
                {/* Logo Preview */}
                <div className="bg-muted rounded-lg p-6 flex items-center justify-center min-h-32">
                  {logoUrl ? (
                    <img src={logoUrl} alt="Logo Preview" className="h-24 object-contain" />
                  ) : (
                    <div className="text-center">
                      <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">لم يتم رفع شعار</p>
                    </div>
                  )}
                </div>

                {/* Color Palette */}
                <div>
                  <p className="text-sm font-semibold mb-3">لوحة الألوان</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-lg border border-border"
                        style={{ backgroundColor: primaryColor }}
                      ></div>
                      <div>
                        <p className="text-xs text-muted-foreground">اللون الأساسي</p>
                        <p className="font-mono text-sm">{primaryColor}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-lg border border-border"
                        style={{ backgroundColor: secondaryColor }}
                      ></div>
                      <div>
                        <p className="text-xs text-muted-foreground">اللون الثانوي</p>
                        <p className="font-mono text-sm">{secondaryColor}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-lg border border-border"
                        style={{ backgroundColor: accentColor }}
                      ></div>
                      <div>
                        <p className="text-xs text-muted-foreground">لون التركيز</p>
                        <p className="font-mono text-sm">{accentColor}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Brand Name Preview */}
                <div className="bg-gradient-to-br from-muted to-muted/50 rounded-lg p-6 text-center">
                  <p className="text-sm text-muted-foreground mb-2">اسم العلامة</p>
                  <h3 className="text-2xl font-bold" style={{ color: primaryColor }}>
                    {brandName}
                  </h3>
                </div>

                {/* Sample Button */}
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">عينة من الأزرار</p>
                  <button
                    className="w-full py-2 rounded-lg font-semibold text-white transition-smooth"
                    style={{ backgroundColor: primaryColor }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                  >
                    زر أساسي
                  </button>
                  <button
                    className="w-full py-2 rounded-lg font-semibold text-white transition-smooth"
                    style={{ backgroundColor: accentColor }}
                    onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.9")}
                    onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
                  >
                    زر تركيز
                  </button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
