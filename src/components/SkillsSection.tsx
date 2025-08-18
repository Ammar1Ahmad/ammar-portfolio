import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Cloud, Code, Palette, Users, Server, Database, Globe, Smartphone } from "lucide-react";

const SkillsSection = () => {
  const [activeCategory, setActiveCategory] = useState("cloud");

  const skillCategories = {
    cloud: {
      title: "Cloud & DevOps",
      icon: <Cloud className="h-6 w-6" />,
      color: "primary",
      skills: [
        { name: "AWS", level: 85, description: "EC2, S3, Lambda, RDS, CloudFormation" },
        { name: "Docker", level: 80, description: "Containerization & orchestration" },
        { name: "Kubernetes", level: 70, description: "Container orchestration" },
        { name: "CI/CD", level: 75, description: "Jenkins, GitHub Actions, GitLab" },
        { name: "Terraform", level: 65, description: "Infrastructure as Code" }
      ]
    },
    design: {
      title: "UI/UX Design",
      icon: <Palette className="h-6 w-6" />,
      color: "secondary",
      skills: [
        { name: "Figma", level: 90, description: "Interface design & prototyping" },
        { name: "Adobe XD", level: 80, description: "User experience design" },
        { name: "Responsive Design", level: 85, description: "Mobile-first approach" },
        { name: "Design Systems", level: 75, description: "Component libraries" },
        { name: "User Research", level: 70, description: "User testing & analytics" }
      ]
    },
    development: {
      title: "Programming & Development", 
      icon: <Code className="h-6 w-6" />,
      color: "accent",
      skills: [
        { name: "Python", level: 85, description: "Backend development & automation" },
        { name: "JavaScript", level: 80, description: "Modern ES6+ & frameworks" },
        { name: "React", level: 85, description: "Component-based architecture" },
        { name: "Node.js", level: 75, description: "Server-side JavaScript" },
        { name: "TypeScript", level: 70, description: "Type-safe development" }
      ]
    },
    leadership: {
      title: "Leadership & Soft Skills",
      icon: <Users className="h-6 w-6" />,
      color: "success",
      skills: [
        { name: "Team Collaboration", level: 90, description: "Cross-functional teamwork" },
        { name: "Mentorship", level: 80, description: "Guiding team members" },
        { name: "Problem-Solving", level: 85, description: "Analytical thinking" },
        { name: "Communication", level: 85, description: "Technical & non-technical" },
        { name: "Project Management", level: 75, description: "Agile methodologies" }
      ]
    }
  };

  const categories = Object.keys(skillCategories);

  return (
    <section id="skills" className="py-20 px-6 bg-gradient-mesh">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Skills & Technologies</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive toolkit spanning cloud infrastructure, modern development, 
            and user-centered design principles.
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => {
            const categoryData = skillCategories[category as keyof typeof skillCategories];
            const isActive = activeCategory === category;
            
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? 'glass border-primary/50 text-primary shadow-glow' 
                    : 'glass border-border/50 hover:border-primary/30 text-muted-foreground hover:text-foreground'
                }`}
              >
                {categoryData.icon}
                <span className="font-medium">{categoryData.title}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Display */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Skills List */}
          <div className="space-y-6">
            {skillCategories[activeCategory as keyof typeof skillCategories].skills.map((skill, index) => (
              <Card key={skill.name} className="glass p-6 hover:shadow-card transition-all duration-300 group">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                      {skill.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {skill.description}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-primary border-primary/20">
                    {skill.level}%
                  </Badge>
                </div>
                <Progress 
                  value={skill.level} 
                  className="h-2"
                />
              </Card>
            ))}
          </div>

          {/* Technology Stack Overview */}
          <div className="space-y-6">
            <Card className="glass p-8">
              <h3 className="text-2xl font-bold mb-6 gradient-text">
                Technology Stack
              </h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Server className="h-5 w-5 text-primary" />
                    <span className="font-semibold">Backend</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["Python", "Node.js", "Express", "FastAPI"].map(tech => (
                      <Badge key={tech} variant="secondary" className="bg-primary/10 text-primary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Globe className="h-5 w-5 text-secondary" />
                    <span className="font-semibold">Frontend</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["React", "TypeScript", "Tailwind CSS", "Next.js"].map(tech => (
                      <Badge key={tech} variant="secondary" className="bg-secondary/10 text-secondary">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Database className="h-5 w-5 text-accent" />
                    <span className="font-semibold">Database</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["PostgreSQL", "MongoDB", "Redis", "Supabase"].map(tech => (
                      <Badge key={tech} variant="secondary" className="bg-accent/10 text-accent">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Smartphone className="h-5 w-5 text-success" />
                    <span className="font-semibold">Tools & Platforms</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["VS Code", "Git", "Postman", "Figma"].map(tech => (
                      <Badge key={tech} variant="secondary" className="bg-success/10 text-success">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;