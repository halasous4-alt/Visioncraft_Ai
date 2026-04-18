import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import ImageGenerator from "./pages/ImageGenerator";
import TextGenerator from "./pages/TextGenerator";
import TextToSpeech from "./pages/TextToSpeech";
import TrendAnalyzer from "./pages/TrendAnalyzer";
import BrandCustomization from "./pages/BrandCustomization";
import Dashboard from "./pages/Dashboard";
import Pricing from "./pages/Pricing";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/image-generator" component={ImageGenerator} />
      <Route path="/text-generator" component={TextGenerator} />
      <Route path="/text-to-speech" component={TextToSpeech} />
      <Route path="/trend-analyzer" component={TrendAnalyzer} />
      <Route path="/brand-customization" component={BrandCustomization} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
