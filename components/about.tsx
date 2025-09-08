import { Card, CardContent } from "@/components/ui/card"
import { Code, Palette, Zap } from "lucide-react"

export function About() {
  const skills = [
    {
      icon: Code,
      title: "Development",
      description: "Full-stack development with modern frameworks like React, Next.js, and Node.js",
    },
    {
      icon: Palette,
      title: "Design",
      description: "UI/UX design with focus on user experience and modern design principles",
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Optimized solutions that are fast, scalable, and maintainable",
    },
  ]

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">About Me</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto leading-relaxed">
            I'm a passionate full-stack developer and designer with over 5 years of experience creating digital
            solutions that make a difference. I specialize in building modern, scalable applications that users love.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold mb-6">My Journey</h3>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Started as a self-taught developer, I've grown into a versatile professional who bridges the gap between
                design and development. My background in both technical implementation and user experience design allows
                me to create solutions that are not only functional but also delightful to use.
              </p>
              <p>
                I believe in continuous learning and staying up-to-date with the latest technologies and design trends.
                This passion for growth has led me to work with startups, agencies, and established companies across
                various industries.
              </p>
            </div>
          </div>

          <div className="grid gap-6">
            {skills.map((skill, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <skill.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">{skill.title}</h4>
                      <p className="text-sm text-muted-foreground">{skill.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
