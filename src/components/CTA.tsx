import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function CTA() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <Card className="bg-gradient-hero border-primary/20 shadow-glow overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-primary/10"></div>
          <CardContent className="relative z-10 p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to <span className="gradient-accent bg-clip-text text-transparent">transform</span> your portfolio?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of developers who've automated their client interactions with Syntax+ AI. Start building your intelligent portfolio today.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="hero" size="xl" className="min-w-48">
                Start Free Trial
              </Button>
              <Button variant="glow" size="xl" className="min-w-48">
                View Pricing
              </Button>
            </div>
            
            <div className="flex items-center justify-center gap-8 mt-12 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                No credit card required
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                Setup in minutes
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                Cancel anytime
              </div>
            </div>
          </CardContent>
          
          {/* Decorative elements */}
          <div className="absolute top-4 right-4 w-16 h-16 bg-primary/20 rounded-full blur-xl"></div>
          <div className="absolute bottom-4 left-4 w-12 h-12 bg-accent/20 rounded-full blur-lg"></div>
        </Card>
      </div>
    </section>
  );
}