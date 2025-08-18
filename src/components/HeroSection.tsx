import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown, Download, Mail, ExternalLink } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const [typedText, setTypedText] = useState("");
  const [currentRole, setCurrentRole] = useState(0);
  
  const roles = [
    "Engineering Student",
    "Cloud & DevOps Enthusiast", 
    "UI/UX Designer",
    "Emerging Tech Explorer"
  ];

  useEffect(() => {
    const typeText = () => {
      const currentRoleText = roles[currentRole];
      let currentIndex = 0;
      
      const typeInterval = setInterval(() => {
        if (currentIndex <= currentRoleText.length) {
          setTypedText(currentRoleText.substring(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(typeInterval);
          setTimeout(() => {
            const deleteInterval = setInterval(() => {
              if (currentIndex > 0) {
                setTypedText(currentRoleText.substring(0, currentIndex - 1));
                currentIndex--;
              } else {
                clearInterval(deleteInterval);
                setCurrentRole((prev) => (prev + 1) % roles.length);
              }
            }, 50);
          }, 2000);
        }
      }, 100);
    };

    typeText();
  }, [currentRole]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-background/70 backdrop-blur-sm"></div>
      </div>

      {/* Animated Particles */}
      <div className="particles absolute inset-0">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 20}s`,
              animationDuration: `${15 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="animate-floating">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">Ammar Ahmad</span>
          </h1>
          
          <div className="h-16 mb-8">
            <p className="text-xl md:text-2xl text-muted-foreground">
              <span className="typing-cursor">{typedText}</span>
            </p>
          </div>

          <p className="text-lg md:text-xl text-foreground/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            Passionate about building the future through cloud technologies, 
            innovative design, and emerging tech solutions. Let's create something amazing together.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-gradient-primary hover:bg-gradient-glow text-white px-8 py-4 text-lg font-semibold transition-all duration-300 hover:shadow-glow hover:scale-105"
              onClick={() => scrollToSection("projects")}
            >
              <ExternalLink className="mr-2 h-5 w-5" />
              View Projects
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              className="glass border-primary/50 hover:bg-primary/10 hover:border-primary px-8 py-4 text-lg font-semibold transition-all duration-300"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
            
            <Button 
              variant="ghost" 
              size="lg"
              className="hover:bg-accent/10 hover:text-accent px-8 py-4 text-lg font-semibold transition-all duration-300"
              onClick={() => scrollToSection("contact")}
            >
              <Mail className="mr-2 h-5 w-5" />
              Contact Me
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <Button
            variant="ghost"
            size="icon"
            className="text-muted-foreground hover:text-primary transition-colors"
            onClick={() => scrollToSection("about")}
          >
            <ChevronDown className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;