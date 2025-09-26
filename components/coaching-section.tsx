import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Users, MessageCircle, BookOpen, Target } from "lucide-react"

export function CoachingSection() {
  return (
    <section id="coaching" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold text-balance">Want to be a testing expert too?</h2>
              <p className="text-xl text-muted-foreground text-pretty">
                We are the tech collective of experienced Certified Testers, a leading organization specializing in
                helping countless organizations succeed in their most important and strategic transformations.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground">
                In our collective, there is always room for more people with that delicious combination of technical and
                interpersonal strategy.
              </p>
              <Button size="lg" className="text-lg px-8 py-6">
                Join the Collective
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="border-border/50">
              <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                <div className="p-2 rounded-lg bg-primary/10 border border-primary/20 mr-4">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-lg">1:1 Support</CardTitle>
                  <CardDescription>Personalized guidance for your testing journey</CardDescription>
                </div>
              </CardHeader>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                <div className="p-2 rounded-lg bg-accent/10 border border-accent/20 mr-4">
                  <MessageCircle className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <CardTitle className="text-lg">Mock Interviews</CardTitle>
                  <CardDescription>Practice with industry experts and get real feedback</CardDescription>
                </div>
              </CardHeader>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                <div className="p-2 rounded-lg bg-chart-3/10 border border-chart-3/20 mr-4">
                  <BookOpen className="h-5 w-5 text-chart-3" />
                </div>
                <div>
                  <CardTitle className="text-lg">Interview Preparation</CardTitle>
                  <CardDescription>Comprehensive prep for testing roles at top companies</CardDescription>
                </div>
              </CardHeader>
            </Card>

            <Card className="border-border/50">
              <CardHeader className="flex flex-row items-center space-y-0 pb-4">
                <div className="p-2 rounded-lg bg-chart-4/10 border border-chart-4/20 mr-4">
                  <Target className="h-5 w-5 text-chart-4" />
                </div>
                <div>
                  <CardTitle className="text-lg">Job-Oriented Coaching</CardTitle>
                  <CardDescription>Ambitious? Get targeted coaching for your dream role</CardDescription>
                </div>
              </CardHeader>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
