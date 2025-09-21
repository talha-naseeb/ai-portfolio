import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: "🤖",
    title: "AI-Powered Chat Assistant",
    description: "Intelligent conversations that understand your expertise and provide accurate project estimates and technical guidance.",
    highlights: ["Context-Aware Responses", "Professional Tone", "Project Insights"]
  },
  {
    icon: "📊",
    title: "Smart Lead Management",
    description: "Automatically capture and organize client inquiries with intelligent lead scoring and follow-up tracking.",
    highlights: ["Automated Capture", "Lead Scoring", "Email Integration"]
  },
  {
    icon: "📅",
    title: "Intelligent Scheduling",
    description: "Real-time availability display with Google Calendar integration and automatic meeting confirmations.",
    highlights: ["Real-time Sync", "Meet Integration", "Auto Confirmations"]
  },
  {
    icon: "💰",
    title: "Accurate Estimation",
    description: "Rule-based pricing with document analysis capabilities for precise project quotes and proposals.",
    highlights: ["$10/hour Rate", "PDF Analysis", "Professional Proposals"]
  }
];

export default function Features() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="bg-secondary/10 text-secondary border-secondary/20 mb-4">
            ✨ Key Features
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Everything you need to <span className="gradient-accent bg-clip-text text-transparent">scale your freelance business</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Powered by advanced AI technology, Syntax+ provides all the tools you need to automate client interactions and grow your portfolio.
          </p>
        </div>
        
        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-card/50 border-border/50 hover:border-primary/30 transition-smooth hover:shadow-card backdrop-blur-sm group">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="text-4xl">{feature.icon}</div>
                  <div>
                    <CardTitle className="text-xl group-hover:text-primary transition-smooth">
                      {feature.title}
                    </CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {feature.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {feature.highlights.map((highlight, i) => (
                    <Badge key={i} variant="secondary" className="text-xs">
                      {highlight}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}