export default function Footer() {
  return (
    <footer className="py-16 px-6 border-t border-border/50 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">S+</span>
              </div>
              <span className="text-xl font-bold">Syntax+ AI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Transform your freelance development workflow with intelligent AI assistance.
            </p>
          </div>
          
          {/* Product */}
          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div>Features</div>
              <div>Pricing</div>
              <div>Demo</div>
              <div>Documentation</div>
            </div>
          </div>
          
          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4">Company</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div>About</div>
              <div>Blog</div>
              <div>Careers</div>
              <div>Contact</div>
            </div>
          </div>
          
          {/* Support */}
          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div>Help Center</div>
              <div>Community</div>
              <div>Status</div>
              <div>Privacy Policy</div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-muted-foreground">
            © 2024 Syntax+ AI. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div>Terms</div>
            <div>Privacy</div>
            <div>Security</div>
          </div>
        </div>
      </div>
    </footer>
  );
}