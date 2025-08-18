import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Globe, Smartphone, Cloud, Palette, Bot } from "lucide-react";

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Cloud Infrastructure Automation",
      description: "Automated cloud deployment pipeline using Terraform and AWS services with monitoring and scaling capabilities.",
      category: "cloud",
      technologies: ["AWS", "Terraform", "Docker", "Kubernetes", "Python"],
      status: "Completed",
      github: "#",
      demo: "#",
      image: "🌥️"
    },
    {
      id: 2,
      title: "DevOps Dashboard",
      description: "Real-time monitoring dashboard for CI/CD pipelines with performance metrics and deployment tracking.",
      category: "web",
      technologies: ["React", "Node.js", "MongoDB", "Docker", "Jenkins"],
      status: "In Progress", 
      github: "#",
      demo: "#",
      image: "📊"
    },
    {
      id: 3,
      title: "Design System Library",
      description: "Comprehensive UI component library with design tokens and documentation for rapid prototyping.",
      category: "design",
      technologies: ["Figma", "React", "Storybook", "Tailwind CSS", "TypeScript"],
      status: "Completed",
      github: "#",
      demo: "#",
      image: "🎨"
    },
    {
      id: 4,
      title: "AI-Powered Code Review",
      description: "Machine learning tool that analyzes code quality, suggests improvements, and detects potential bugs.",
      category: "ai",
      technologies: ["Python", "TensorFlow", "FastAPI", "React", "PostgreSQL"],
      status: "In Development",
      github: "#",
      demo: "#",
      image: "🤖"
    },
    {
      id: 5,
      title: "Mobile-First E-commerce",
      description: "Responsive e-commerce platform with modern UX patterns and seamless checkout experience.",
      category: "web",
      technologies: ["React Native", "Node.js", "Stripe", "MongoDB", "AWS"],
      status: "Completed",
      github: "#",
      demo: "#",
      image: "📱"
    },
    {
      id: 6,
      title: "Container Orchestration Tool",
      description: "Kubernetes management interface with visual cluster monitoring and automated scaling policies.",
      category: "cloud",
      technologies: ["Kubernetes", "Go", "React", "Docker", "Prometheus"],
      status: "Ongoing",
      github: "#",
      demo: "#", 
      image: "⚙️"
    }
  ];

  const categories = [
    { id: "all", label: "All Projects", icon: <Globe className="h-4 w-4" /> },
    { id: "web", label: "Web Dev", icon: <Globe className="h-4 w-4" /> },
    { id: "cloud", label: "Cloud", icon: <Cloud className="h-4 w-4" /> },
    { id: "design", label: "UI/UX", icon: <Palette className="h-4 w-4" /> },
    { id: "ai", label: "AI/ML", icon: <Bot className="h-4 w-4" /> }
  ];

  const filteredProjects = activeFilter === "all" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "bg-success/10 text-success border-success/20";
      case "In Progress": return "bg-primary/10 text-primary border-primary/20";
      case "In Development": return "bg-secondary/10 text-secondary border-secondary/20";
      case "Ongoing": return "bg-accent/10 text-accent border-accent/20";
      default: return "bg-muted/10 text-muted-foreground border-border";
    }
  };

  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Projects Dashboard</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of innovative solutions across cloud infrastructure, 
            web development, design systems, and emerging technologies.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 ${
                activeFilter === category.id
                  ? 'glass border-primary/50 text-primary shadow-glow'
                  : 'glass border-border/50 hover:border-primary/30 text-muted-foreground hover:text-foreground'
              }`}
            >
              {category.icon}
              <span className="font-medium">{category.label}</span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Card 
              key={project.id}
              className="glass overflow-hidden hover:shadow-card transition-all duration-300 group hover:scale-105"
            >
              {/* Project Header */}
              <div className="p-6 pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl group-hover:scale-110 transition-transform duration-300">
                    {project.image}
                  </div>
                  <Badge 
                    variant="outline" 
                    className={getStatusColor(project.status)}
                  >
                    {project.status}
                  </Badge>
                </div>
                
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1 mb-6">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <Badge 
                      key={tech} 
                      variant="secondary" 
                      className="text-xs bg-primary/5 text-primary/80 border-primary/10"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge 
                      variant="secondary" 
                      className="text-xs bg-muted/10 text-muted-foreground"
                    >
                      +{project.technologies.length - 3}
                    </Badge>
                  )}
                </div>
              </div>

              {/* Project Actions */}
              <div className="p-6 pt-0 flex gap-3">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1 glass border-primary/30 hover:bg-primary/10 hover:border-primary"
                >
                  <Github className="mr-2 h-4 w-4" />
                  Code
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1 glass border-accent/30 hover:bg-accent/10 hover:border-accent"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Demo
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Card className="glass p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 gradient-text">
              Interested in Collaborating?
            </h3>
            <p className="text-muted-foreground mb-6">
              I'm always excited to work on innovative projects and explore new technologies. 
              Let's build something amazing together!
            </p>
            <Button 
              size="lg"
              className="bg-gradient-primary hover:bg-gradient-glow text-white px-8 hover:shadow-glow hover:scale-105 transition-all duration-300"
            >
              <ExternalLink className="mr-2 h-5 w-5" />
              Start a Project
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;