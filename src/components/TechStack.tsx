import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

const techStack = [
  { name: "Next.js 14", category: "Frontend" },
  { name: "TypeScript", category: "Language" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "MongoDB", category: "Database" },
  { name: "GROQ API", category: "AI" },
  { name: "Google OAuth", category: "Auth" },
  { name: "Gmail SMTP", category: "Email" },
  { name: "Calendar API", category: "Scheduling" }
];

const benefits = [
  "Save Time with automated client communication",
  "Increase Conversions through professional responses", 
  "Better Organization with centralized management",
  "Professional Image with consistent client experience",
  "Scalable Growth to handle more clients seamlessly"
];

export default function TechStack() {
  return (
    <section className="py-24 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Tech Stack */}
          <div>
            <Badge className="bg-accent/10 text-accent border-accent/20 mb-6">
              🛠️ Technical Stack
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Built with <span className="gradient-secondary bg-clip-text text-transparent">modern technology</span>
            </h2>
            <p className="text-muted-foreground mb-8">
              Syntax+ AI leverages cutting-edge technologies to deliver a fast, reliable, and scalable solution for your freelance business.
            </p>
            
            <div className="grid grid-cols-2 gap-3">
              {techStack.map((tech, index) => (
                <Card key={index} className="bg-card/30 border-border/50 hover:border-primary/30 transition-smooth">
                  <CardContent className="p-4">
                    <div className="font-medium text-sm">{tech.name}</div>
                    <div className="text-xs text-muted-foreground">{tech.category}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          {/* Benefits */}
          <div>
            <Badge className="bg-success/10 text-success border-success/20 mb-6">
              📈 Benefits
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Transform your <span className="gradient-primary bg-clip-text text-transparent">freelance workflow</span>
            </h2>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-card/30 border border-border/50">
                  <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
                  <div className="text-sm font-medium">{benefit}</div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-6 rounded-lg bg-gradient-primary/10 border border-primary/20">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary mb-2">Perfect For</div>
                <div className="text-sm text-muted-foreground">
                  Freelance Developers • Agencies • Consultants • Portfolio Websites
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}