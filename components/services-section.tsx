import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bot, Cog, MessageSquare, Gauge, Shield, GitBranch } from "lucide-react"

const services = [
  {
    icon: Cog,
    title: "Automation Testing",
    description:
      "Streamline your testing process with advanced automation frameworks and tools that ensure consistent, reliable results across all platforms.",
    features: ["Cross-platform testing", "CI/CD integration", "Custom frameworks"],
  },
  {
    icon: Bot,
    title: "AI Testing",
    description:
      "Leverage artificial intelligence to enhance testing efficiency, predict potential issues, and optimize test coverage with intelligent automation.",
    features: ["Smart test generation", "Predictive analytics", "ML-powered insights"],
  },
  {
    icon: MessageSquare,
    title: "Chatbot Testing",
    description:
      "Comprehensive testing for conversational AI systems, ensuring optimal user experience and accurate response handling.",
    features: ["NLP validation", "Intent recognition", "Multi-channel testing"],
  },
  {
    icon: Gauge,
    title: "Performance Testing",
    description:
      "Optimize your application's performance with load testing, stress testing, and comprehensive performance analysis.",
    features: ["Load testing", "Stress analysis", "Performance optimization"],
  },
  {
    icon: Shield,
    title: "Security Testing",
    description:
      "Protect your applications with thorough security assessments, vulnerability testing, and compliance validation.",
    features: ["Vulnerability assessment", "Penetration testing", "Compliance audits"],
  },
  {
    icon: GitBranch,
    title: "DevOps Integration",
    description:
      "Seamlessly integrate testing into your DevOps pipeline for continuous delivery and quality assurance.",
    features: ["Pipeline integration", "Continuous testing", "Infrastructure as code"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-balance">
            Our collection of testing services spans various needs at every stage of the development process
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Explore how we help businesses transform their testing approach with cutting-edge solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20"
            >
              <CardHeader>
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 w-fit group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                >
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
