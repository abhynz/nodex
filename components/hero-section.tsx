import { Button } from "@/components/ui/button"
import { ArrowRight, Code, Shield, Zap } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />
      <div className="absolute inset-0 bg-[url('/abstract-tech-pattern.png')] opacity-5" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance">
              Where expert testing meets
              <span className="text-primary block">innovative solutions</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty">
              We are a collective of specialized testing professionals united by our deep tech knowledge, innovative
              mindset and passion for delivering robust digital solutions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="text-lg px-8 py-6">
              Explore Our Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent">
              Start Your Journey
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            <div className="flex flex-col items-center space-y-4">
              <div className="p-4 rounded-full bg-primary/10 border border-primary/20">
                <Code className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Advanced Testing</h3>
              <p className="text-muted-foreground text-center">
                Cutting-edge automation and AI-powered testing solutions
              </p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <div className="p-4 rounded-full bg-accent/10 border border-accent/20">
                <Shield className="h-8 w-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold">Security First</h3>
              <p className="text-muted-foreground text-center">
                Comprehensive security testing and vulnerability assessment
              </p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <div className="p-4 rounded-full bg-chart-3/10 border border-chart-3/20">
                <Zap className="h-8 w-8 text-chart-3" />
              </div>
              <h3 className="text-lg font-semibold">Performance Optimized</h3>
              <p className="text-muted-foreground text-center">High-performance testing and optimization strategies</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
