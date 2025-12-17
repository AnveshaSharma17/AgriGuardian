import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Send,
  Bot,
  User,
  Loader2,
  Leaf,
  Bug,
  AlertTriangle,
  ChevronRight,
  Sparkles
} from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "@/components/LanguageSwitcher";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  likelyPests?: Array<{ name: string; confidence: number }>;
  actions?: string[];
  warnings?: string[];
  followUpQuestions?: string[];
}

const initialMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content: "Namaste! 🌱 I'm your KrishiRakshak assistant. I can help you identify pests, get treatment recommendations, and answer any farming questions. What crop are you growing, and what issues are you facing?",
    followUpQuestions: [
      "What symptoms are you seeing on your crops?",
      "Which crop needs help?",
      "Do you have any photos to share?"
    ]
  }
];

const Chat = () => {
  const { t } = useTranslation();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: t('chat.welcome'),
      followUpQuestions: [
        t('chat.followUp1', 'What symptoms are you seeing on your crops?'),
        t('chat.followUp2', 'Which crop needs help?'),
        t('chat.followUp3', 'Do you have any photos to share?')
      ]
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Based on your description, it sounds like your wheat crop may be affected by **Aphids**. These small insects cluster on the underside of leaves and suck sap, causing yellowing and curling.\n\nHere's my IPM recommendation:",
        likelyPests: [
          { name: "Aphids", confidence: 0.75 },
          { name: "Thrips", confidence: 0.18 }
        ],
        actions: [
          "**Prevention**: Remove weeds around the field which can host aphids",
          "**Mechanical**: Spray a strong jet of water to dislodge aphids",
          "**Biological**: Introduce ladybugs or lacewings (natural predators)",
          "**Chemical (last resort)**: Apply neem oil spray (2ml/liter water)"
        ],
        warnings: [
          "Avoid broad-spectrum pesticides as they kill beneficial insects",
          "If using chemical spray, observe 7-day pre-harvest interval",
          "Apply spray in early morning or evening to avoid harming pollinators"
        ],
        followUpQuestions: [
          "How severe is the infestation?",
          "When did you first notice the symptoms?",
          "Would you like specific product recommendations?"
        ]
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
    }, 2000);
  };

  const handleQuestionClick = (question: string) => {
    setInput(question);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 glass border-b border-border/50 px-4 py-3">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-hero flex items-center justify-center">
                <Bot className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-display font-bold">{t('chat.title')}</h1>
                <div className="flex items-center gap-1 text-xs text-success">
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                  {t('chat.online', 'Online')}
                </div>
              </div>
            </div>
          </div>
          <LanguageSwitcher />
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="container mx-auto max-w-3xl space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {message.role === "assistant" && (
                <div className="w-8 h-8 rounded-lg bg-gradient-hero flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot className="w-4 h-4 text-primary-foreground" />
                </div>
              )}
              
              <div className={`max-w-[85%] md:max-w-[75%] space-y-3 ${message.role === "user" ? "order-first" : ""}`}>
                <div className={`p-4 rounded-2xl ${
                  message.role === "user"
                    ? "bg-primary text-primary-foreground rounded-br-sm"
                    : "bg-card border border-border rounded-bl-sm"
                }`}>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed">
                    {message.content.split('**').map((part, i) =>
                      i % 2 === 1 ? <strong key={i}>{part}</strong> : part
                    )}
                  </p>
                </div>

                {/* Likely Pests */}
                {message.likelyPests && (
                  <div className="flex flex-wrap gap-2">
                    {message.likelyPests.map((pest) => (
                      <Badge key={pest.name} variant="outline" className="gap-1.5 py-1.5">
                        <Bug className="w-3 h-3" />
                        {pest.name}
                        <span className="text-muted-foreground">
                          ({Math.round(pest.confidence * 100)}%)
                        </span>
                      </Badge>
                    ))}
                  </div>
                )}

                {/* Actions */}
                {message.actions && (
                  <Card variant="nature" className="overflow-hidden">
                    <CardContent className="p-4">
                      <p className="font-semibold text-sm mb-3 flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-primary" />
                        IPM Recommendations
                      </p>
                      <ul className="space-y-2">
                        {message.actions.map((action, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <ChevronRight className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                            <span>
                              {action.split('**').map((part, j) =>
                                j % 2 === 1 ? <strong key={j}>{part}</strong> : part
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}

                {/* Warnings */}
                {message.warnings && (
                  <div className="bg-warning/10 border border-warning/20 rounded-xl p-4">
                    <p className="font-semibold text-sm mb-2 flex items-center gap-2 text-warning-foreground">
                      <AlertTriangle className="w-4 h-4 text-warning" />
                      Safety Warnings
                    </p>
                    <ul className="space-y-1">
                      {message.warnings.map((warning, i) => (
                        <li key={i} className="text-sm text-warning-foreground/80 flex items-start gap-2">
                          <span className="text-warning">•</span>
                          {warning}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Follow-up Questions */}
                {message.followUpQuestions && (
                  <div className="flex flex-wrap gap-2">
                    {message.followUpQuestions.map((question) => (
                      <button
                        key={question}
                        onClick={() => handleQuestionClick(question)}
                        className="px-3 py-1.5 text-xs font-medium bg-muted hover:bg-muted/80 rounded-full transition-colors"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {message.role === "user" && (
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0 mt-1">
                  <User className="w-4 h-4 text-secondary-foreground" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-hero flex items-center justify-center">
                <Bot className="w-4 h-4 text-primary-foreground" />
              </div>
              <div className="p-4 rounded-2xl bg-card border border-border rounded-bl-sm">
                <div className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  <span className="text-sm text-muted-foreground">{t('chat.thinking')}</span>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="sticky bottom-0 glass border-t border-border/50 p-4">
        <div className="container mx-auto max-w-3xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-3"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('chat.placeholder')}
              className="flex-1"
              disabled={isLoading}
            />
            <Button
              type="submit"
              variant="hero"
              size="icon"
              disabled={!input.trim() || isLoading}
              className="w-11 h-11"
            >
              <Send className="w-5 h-5" />
            </Button>
          </form>
          <p className="text-xs text-muted-foreground text-center mt-2">
            AI recommendations are for guidance only. Consult local experts for specific advice.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Chat;
