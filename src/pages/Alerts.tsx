import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Bell,
  AlertTriangle,
  Cloud,
  MapPin,
  Calendar,
  Bug,
  Droplets,
  Wind,
  ThermometerSun,
  MessageCircle
} from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const mockAlerts = [
  {
    id: 1,
    type: "pest",
    severity: "high",
    title: "Aphid Outbreak Alert",
    description: "High aphid activity reported in your district. Wheat and mustard crops at risk.",
    crop: "Wheat",
    location: "Ludhiana, Punjab",
    date: "Today",
    actions: ["Inspect your crops immediately", "Consider neem oil spray if infestation found"]
  },
  {
    id: 2,
    type: "pest",
    severity: "medium",
    title: "Whitefly Risk Warning",
    description: "Favorable conditions for whitefly development. Cotton crops should be monitored.",
    crop: "Cotton",
    location: "Ludhiana, Punjab",
    date: "Today",
    actions: ["Install yellow sticky traps", "Check underside of leaves regularly"]
  },
  {
    id: 3,
    type: "weather",
    severity: "medium",
    title: "Rain Expected Tomorrow",
    description: "Avoid spraying pesticides as rain is expected. Wait 48 hours after rain for optimal spray timing.",
    crop: "All Crops",
    location: "Punjab Region",
    date: "Tomorrow",
    actions: ["Postpone any planned spray applications", "Ensure drainage channels are clear"]
  },
  {
    id: 4,
    type: "pest",
    severity: "low",
    title: "Stem Borer Season",
    description: "Rice stem borer activity typically increases this month. Preventive measures recommended.",
    crop: "Rice",
    location: "Ludhiana, Punjab",
    date: "This Week",
    actions: ["Release Trichogramma parasitoids", "Use pheromone traps for monitoring"]
  }
];

const weatherData = {
  current: {
    temp: 28,
    humidity: 65,
    wind: 12,
    condition: "Partly Cloudy"
  },
  forecast: [
    { day: "Tomorrow", condition: "Rainy", high: 24, low: 18, pestRisk: "Low" },
    { day: "Thu", condition: "Cloudy", high: 26, low: 19, pestRisk: "Medium" },
    { day: "Fri", condition: "Sunny", high: 30, low: 21, pestRisk: "High" }
  ]
};

const Alerts = () => {
  const { t } = useTranslation();
  
  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case "high":
        return {
          badge: "destructive" as const,
          bg: "bg-destructive/5 border-destructive/20",
          icon: "text-destructive",
          label: t('alerts.high')
        };
      case "medium":
        return {
          badge: "warning" as const,
          bg: "bg-warning/5 border-warning/20",
          icon: "text-warning",
          label: t('alerts.medium')
        };
      default:
        return {
          badge: "info" as const,
          bg: "bg-info/5 border-info/20",
          icon: "text-info",
          label: t('alerts.low')
        };
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 glass border-b border-border/50 px-4 py-3">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="font-display font-bold text-xl">{t('alerts.title')}</h1>
              <p className="text-sm text-muted-foreground">{t('alerts.weatherWarning')}</p>
            </div>
          </div>
          <LanguageSwitcher />
        </div>
      </header>

      <main className="container mx-auto px-4 py-6 max-w-4xl">
        {/* Weather Overview */}
        <Card variant="nature" className="mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Cloud className="w-5 h-5 text-info" />
              Weather & Pest Risk Forecast
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Current Weather */}
              <div className="p-4 rounded-xl bg-background border border-border">
                <p className="text-sm text-muted-foreground mb-1">Now</p>
                <p className="text-3xl font-display font-bold">{weatherData.current.temp}°C</p>
                <p className="text-sm text-muted-foreground">{weatherData.current.condition}</p>
                <div className="mt-3 space-y-1 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Droplets className="w-4 h-4" />
                    {weatherData.current.humidity}% Humidity
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Wind className="w-4 h-4" />
                    {weatherData.current.wind} km/h Wind
                  </div>
                </div>
              </div>

              {/* Forecast */}
              {weatherData.forecast.map((day) => (
                <div key={day.day} className="p-4 rounded-xl bg-background border border-border">
                  <p className="text-sm text-muted-foreground mb-1">{day.day}</p>
                  <div className="flex items-center gap-2 mb-2">
                    {day.condition === "Sunny" ? (
                      <ThermometerSun className="w-6 h-6 text-accent" />
                    ) : day.condition === "Rainy" ? (
                      <Droplets className="w-6 h-6 text-info" />
                    ) : (
                      <Cloud className="w-6 h-6 text-muted-foreground" />
                    )}
                    <span className="font-semibold">{day.high}°/{day.low}°</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{day.condition}</p>
                  <Badge
                    variant={day.pestRisk === "High" ? "destructive" : day.pestRisk === "Medium" ? "warning" : "success"}
                    className="text-xs"
                  >
                    Pest Risk: {day.pestRisk}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Location */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
          <MapPin className="w-4 h-4" />
          Showing alerts for: <span className="font-medium text-foreground">Ludhiana, Punjab</span>
        </div>

        {/* Alerts List */}
        <div className="space-y-4">
          {mockAlerts.map((alert) => {
            const styles = getSeverityStyles(alert.severity);
            return (
              <Card key={alert.id} className={`${styles.bg} border-2`}>
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl ${alert.type === "pest" ? "bg-primary/10" : "bg-info/10"} flex items-center justify-center flex-shrink-0`}>
                      {alert.type === "pest" ? (
                        <Bug className={styles.icon + " w-5 h-5"} />
                      ) : (
                        <Cloud className={styles.icon + " w-5 h-5"} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h3 className="font-display font-bold">{alert.title}</h3>
                        <Badge variant={styles.badge} className="capitalize flex-shrink-0">
                          {alert.severity} Risk
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">{alert.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        <Badge variant="outline" className="gap-1">
                          <Bug className="w-3 h-3" />
                          {alert.crop}
                        </Badge>
                        <Badge variant="muted" className="gap-1">
                          <Calendar className="w-3 h-3" />
                          {alert.date}
                        </Badge>
                      </div>

                      {/* Recommended Actions */}
                      <div className="bg-background/50 rounded-lg p-3 border border-border/50">
                        <p className="font-medium text-sm mb-2 flex items-center gap-1">
                          <AlertTriangle className="w-4 h-4 text-warning" />
                          Recommended Actions:
                        </p>
                        <ul className="space-y-1">
                          {alert.actions.map((action, i) => (
                            <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                              <span className="text-primary">•</span>
                              {action}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* No More Alerts */}
        <p className="text-center text-muted-foreground text-sm mt-8">
          Showing all {mockAlerts.length} active alerts for your region
        </p>
      </main>

      {/* Floating Chat Button */}
      <Link to="/chat">
        <button className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-hero shadow-glow flex items-center justify-center text-primary-foreground hover:scale-110 transition-transform z-50">
          <MessageCircle className="w-6 h-6" />
        </button>
      </Link>
    </div>
  );
};

export default Alerts;
