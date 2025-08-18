import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Target, Lightbulb, Users } from "lucide-react";

const AboutSection = () => {
  const highlights = [
    {
      icon: <User className="h-6 w-6" />,
      title: "Engineering Background",
      description: "Strong foundation in engineering principles with a passion for innovative solutions"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Leadership Qualities", 
      description: "Natural leader with experience in team collaboration and mentorship"
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Problem Solver",
      description: "Curious mind always seeking creative solutions to complex challenges"
    },
    {
      icon: <Target className="h-6 w-6" />,
      title: "Future-Focused",
      description: "Committed to exploring emerging technologies and their real-world applications"
    }
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">About Me</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            I'm an engineering student with a deep passion for cloud technologies, DevOps, and user experience design. 
            My journey combines technical expertise with creative problem-solving to build meaningful solutions.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Card */}
          <div className="relative">
            <Card className="glass p-8 hover:shadow-card transition-all duration-300 group">
              <div className="mb-6">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-primary animate-pulse-glow flex items-center justify-center">
                  <User className="h-16 w-16 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-center mb-4">Ammar Ahmad</h3>
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                    Engineering Student
                  </Badge>
                  <Badge variant="secondary" className="bg-secondary/10 text-secondary border-secondary/20">
                    Tech Enthusiast
                  </Badge>
                  <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                    Creative Designer
                  </Badge>
                </div>
              </div>
              
              <p className="text-center text-muted-foreground leading-relaxed">
                "I believe in the power of technology to transform ideas into reality. 
                My approach combines analytical thinking with creative design to deliver 
                solutions that are both functional and beautiful."
              </p>
            </Card>
          </div>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <Card 
                key={index}
                className="glass p-6 hover:shadow-card transition-all duration-300 hover:scale-105 group"
              >
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-semibold mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: "3+", label: "Years Learning" },
            { number: "15+", label: "Projects Built" },
            { number: "5+", label: "Technologies" },
            { number: "100%", label: "Passion" }
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-3xl md:text-4xl font-bold gradient-text mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.number}
              </div>
              <div className="text-muted-foreground text-sm uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;