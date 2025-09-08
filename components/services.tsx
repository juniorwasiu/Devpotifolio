import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Globe, Smartphone, Database, Paintbrush } from "lucide-react"

export function Services() {
  const services = [
    {
      icon: Globe,
      title: "Web Development",
      description:
        "Custom websites and web applications built with modern technologies like React, Next.js, and TypeScript.",
      features: ["Responsive Design", "SEO Optimization", "Performance Focused", "Modern Frameworks"],
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      description: "Cross-platform mobile applications that provide native-like experiences across iOS and Android.",
      features: ["React Native", "Cross-Platform", "Native Performance", "App Store Ready"],
    },
    {
      icon: Database,
      title: "Backend Development",
      description: "Scalable backend solutions with APIs, databases, and cloud infrastructure for your applications.",
      features: ["RESTful APIs", "Database Design", "Cloud Deployment", "Security First"],
    },
    {
      icon: Paintbrush,
      title: "UI/UX Design",
      description: "User-centered design that creates intuitive and engaging experiences for your digital products.",
      features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
    },
  ]

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Services</h2>
          <p className="text-xl text-muted-foreground text-balance max-w-3xl mx-auto leading-relaxed">
            I offer comprehensive digital solutions from concept to deployment. Here's how I can help bring your ideas
            to life.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="h-full">
              <CardHeader>
                <div className="p-3 bg-primary/10 rounded-lg w-fit mb-4">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="text-sm text-muted-foreground flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
