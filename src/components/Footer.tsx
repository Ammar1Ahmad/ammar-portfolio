import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ArrowUp, Github, Linkedin, Twitter, Mail } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background/95 backdrop-blur-xl border-t border-border/50">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand & Quote */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold gradient-text">Ammar Ahmad</h3>
            <p className="text-muted-foreground max-w-sm">
              "Building the future through innovative technology solutions 
              and thoughtful design."
            </p>
            <div className="flex gap-2">
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                Engineering Student
              </Badge>
              <Badge variant="secondary" className="bg-secondary/10 text-secondary border-secondary/20">
                Tech Enthusiast
              </Badge>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "About", href: "#about" },
                { label: "Skills", href: "#skills" },
                { label: "Projects", href: "#projects" },
                { label: "Contact", href: "#contact" }
              ].map((link) => (
                <button
                  key={link.label}
                  onClick={() => {
                    const element = document.getElementById(link.href.replace('#', ''));
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="text-muted-foreground hover:text-primary transition-colors text-left"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social & Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">Connect With Me</h4>
            <div className="flex gap-3">
              {[
                { icon: <Github className="h-4 w-4" />, href: "https://github.com", label: "GitHub" },
                { icon: <Linkedin className="h-4 w-4" />, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: <Twitter className="h-4 w-4" />, href: "https://twitter.com", label: "Twitter" },
                { icon: <Mail className="h-4 w-4" />, href: "mailto:ammar.ahmad@example.com", label: "Email" }
              ].map((social) => (
                <Button
                  key={social.label}
                  variant="outline"
                  size="icon"
                  className="glass border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 group"
                  asChild
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <div className="group-hover:scale-110 transition-transform duration-300">
                      {social.icon}
                    </div>
                  </a>
                </Button>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Open for collaborations and exciting opportunities
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border/50 gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>© {currentYear} Ammar Ahmad. Made with</span>
            <Heart className="h-4 w-4 text-red-500 animate-pulse" />
            <span>and modern tech.</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-sm text-muted-foreground">
              Built with React, TailwindCSS & ❤️
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={scrollToTop}
              className="glass border-primary/30 hover:bg-primary/10 hover:border-primary transition-all duration-300 group"
            >
              <ArrowUp className="h-4 w-4 group-hover:-translate-y-1 transition-transform duration-300" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;