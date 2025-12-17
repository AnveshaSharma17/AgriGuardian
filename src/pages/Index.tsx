import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Bug, 
  Shield, 
  Sparkles, 
  Sprout, 
  MessageCircle, 
  Bell,
  Users,
  ClipboardList,
  ChevronRight,
  Leaf,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center shadow-card">
              <Leaf className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl text-foreground">KrishiRakshak</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-muted-foreground hover:text-primary transition-colors font-medium">{t('landing.features.title')}</a>
            <a href="#how-it-works" className="text-muted-foreground hover:text-primary transition-colors font-medium">{t('landing.howItWorks', 'How it Works')}</a>
            <a href="#testimonials" className="text-muted-foreground hover:text-primary transition-colors font-medium">{t('landing.testimonials', 'Testimonials')}</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />
            <Link to="/login">
              <Button variant="ghost" size="sm">{t('nav.login')}</Button>
            </Link>
            <Link to="/register">
              <Button variant="default" size="sm">{t('nav.register')}</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border/50 animate-fade-in">
            <div className="flex flex-col gap-3">
              <a href="#features" className="px-4 py-2 text-muted-foreground hover:text-primary transition-colors font-medium">{t('landing.features.title')}</a>
              <a href="#how-it-works" className="px-4 py-2 text-muted-foreground hover:text-primary transition-colors font-medium">{t('landing.howItWorks', 'How it Works')}</a>
              <a href="#testimonials" className="px-4 py-2 text-muted-foreground hover:text-primary transition-colors font-medium">{t('landing.testimonials', 'Testimonials')}</a>
              <div className="px-4 pt-2">
                <LanguageSwitcher />
              </div>
              <div className="flex flex-col gap-2 px-4 pt-4">
                <Link to="/login">
                  <Button variant="outline" className="w-full">{t('nav.login')}</Button>
                </Link>
                <Link to="/register">
                  <Button variant="default" className="w-full">{t('nav.register')}</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

const getFeatures = (t: any) => [
  {
    icon: Bug,
    title: t('landing.features.identify.title'),
    description: t('landing.features.identify.description'),
    color: "bg-primary/10 text-primary"
  },
  {
    icon: Shield,
    title: t('landing.features.advisory.title'),
    description: t('landing.features.advisory.description'),
    color: "bg-success/10 text-success"
  },
  {
    icon: MessageCircle,
    title: t('nav.chat'),
    description: t('landing.features.community.description'),
    color: "bg-info/10 text-info"
  },
  {
    icon: Bell,
    title: t('landing.features.alerts.title'),
    description: t('landing.features.alerts.description'),
    color: "bg-warning/10 text-warning"
  },
  {
    icon: ClipboardList,
    title: t('nav.sprayLog'),
    description: t('sprayLog.title'),
    color: "bg-secondary/10 text-secondary"
  },
  {
    icon: Users,
    title: t('landing.features.community.title'),
    description: t('landing.features.community.description'),
    color: "bg-accent/10 text-accent-foreground"
  }
];

const getSteps = (t: any) => [
  {
    step: 1,
    title: t('landing.steps.upload', 'Upload or Describe'),
    description: t('landing.steps.uploadDesc', 'Take a photo of the affected crop or describe the symptoms you\'re observing in your field.')
  },
  {
    step: 2,
    title: t('landing.steps.analysis', 'AI Analysis'),
    description: t('landing.steps.analysisDesc', 'Our advanced AI analyzes the input to identify potential pests and assess the severity.')
  },
  {
    step: 3,
    title: t('landing.steps.advice', 'Get IPM Advice'),
    description: t('landing.steps.adviceDesc', 'Receive comprehensive integrated pest management recommendations tailored to your situation.')
  },
  {
    step: 4,
    title: t('landing.steps.action', 'Take Action'),
    description: t('landing.steps.actionDesc', 'Implement the suggested measures and track your progress with our spray log feature.')
  }
];

const testimonials = [
  {
    name: "Rajesh Kumar",
    location: "Punjab, India",
    quote: "KrishiRakshak helped me identify aphids early and save my entire wheat crop. The IPM advice was practical and effective.",
    crop: "Wheat"
  },
  {
    name: "Priya Sharma",
    location: "Maharashtra, India",
    quote: "The AI chatbot answered all my questions about cotton pest management. It's like having an expert in my pocket!",
    crop: "Cotton"
  },
  {
    name: "Suresh Patel",
    location: "Gujarat, India",
    quote: "The spray log feature helped me reduce pesticide use by 40% while maintaining crop health. Highly recommended!",
    crop: "Tomato"
  }
];

const Index = () => {
  const { t } = useTranslation();
  const features = getFeatures(t);
  const steps = getSteps(t);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 pattern-leaves opacity-50" />
        <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-semibold">AI-Powered Pest Management</span>
            </div>
            
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight animate-slide-up">
              Protect Your Crops with{" "}
              <span className="text-gradient">Smart Farming</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Identify pests instantly, get expert IPM recommendations, and connect with a community of farmers. 
              Your intelligent partner in sustainable agriculture.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <Link to="/register">
                <Button variant="hero" size="xl" className="w-full sm:w-auto">
                  <Sprout className="w-5 h-5" />
                  Start Free Today
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" size="xl" className="w-full sm:w-auto">
                  Login to Dashboard
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>

            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: "0.6s" }}>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-success" />
                <span>10,000+ Farmers</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span>500+ Pest Species</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent" />
                <span>24/7 AI Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 md:py-24 bg-gradient-nature">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Everything You Need for{" "}
              <span className="text-primary">Crop Protection</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From pest identification to community support, KrishiRakshak provides comprehensive tools 
              for modern, sustainable farming.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group p-6 rounded-2xl bg-card border border-border/50 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              How <span className="text-primary">KrishiRakshak</span> Works
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get expert pest management advice in four simple steps
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map((step, index) => (
                <div key={step.step} className="relative">
                  <div className="p-6 rounded-2xl bg-card border border-border/50 shadow-card text-center">
                    <div className="w-12 h-12 rounded-full bg-gradient-hero text-primary-foreground font-display font-bold text-xl flex items-center justify-center mx-auto mb-4">
                      {step.step}
                    </div>
                    <h3 className="font-display font-bold text-lg mb-2">{step.title}</h3>
                    <p className="text-muted-foreground text-sm">{step.description}</p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-border" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 md:py-24 bg-gradient-nature">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Trusted by <span className="text-primary">Farmers</span> Across India
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              See how KrishiRakshak is helping farmers protect their crops and increase yields
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="p-6 rounded-2xl bg-card border border-border/50 shadow-card"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-hero flex items-center justify-center text-primary-foreground font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-display font-bold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 italic">"{testimonial.quote}"</p>
                <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                  <Sprout className="w-3 h-3" />
                  {testimonial.crop} Farmer
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center p-8 md:p-12 rounded-3xl bg-gradient-hero relative overflow-hidden">
            <div className="absolute inset-0 bg-black/10" />
            <div className="relative">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-primary-foreground">
                Ready to Protect Your Crops?
              </h2>
              <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
                Join thousands of farmers who are already using KrishiRakshak for smarter, 
                more sustainable pest management.
              </p>
              <Link to="/register">
                <Button variant="glass" size="xl" className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/30">
                  Get Started for Free
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-hero flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg">KrishiRakshak</span>
            </div>
            <p className="text-muted-foreground text-sm">
              © 2024 KrishiRakshak. Empowering farmers with AI-driven pest management.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Privacy</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Terms</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors text-sm">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
