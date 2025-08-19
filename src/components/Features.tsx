// Template-enhanced component
// Generated: 2025-08-19T14:32:56.445Z
// Section: features
// Category: features
// Template ID: features-c001

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Zap, 
  Shield, 
  Smartphone, 
  Globe, 
  BarChart3, 
  Palette,
  Code2,
  Headphones,
  Lock
} from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Zap,
      title: "Effortless Invoicing",
      description: "Create and send professional invoices with just a few clicks. Get paid faster with our intuitive invoicing tools.",
      badge: "Invoicing"
    },
    {
      icon: Shield,
      title: "Secure Accounting",
      description: "Protect your financial data with industry-leading security measures and compliance certifications.",
      badge: "Accounting"
    },
    {
      icon: Smartphone,
      title: "Mobile-Friendly",
      description: "Access your financial data anytime, anywhere with our responsive, mobile-optimized platform.",
      badge: "Mobility"
    },
    {
      icon: Globe,
      title: "Global Reach",
      description: "Serve clients worldwide with our global content delivery network for fast, reliable performance.",
      badge: "Scalability"
    },
    {
      icon: BarChart3,
      title: "Insightful Analytics",
      description: "Gain deep insights into your business performance with our advanced reporting and analytics tools.",
      badge: "Reporting"
    },
    {
      icon: Palette,
      title: "Branded Experience",
      description: "Customize Drongo to match your brand identity and create a seamless, professional experience for your clients.",
      badge: "Branding"
    },
    {
      icon: Code2,
      title: "Developer-Friendly",
      description: "Leverage our powerful APIs and developer tools to integrate Drongo with your existing systems and workflows.",
      badge: "Integration"
    },
    {
      icon: Headphones,
      title: "Dedicated Support",
      description: "Get expert assistance whenever you need it with our 24/7 customer support team.",
      badge: "Support"
    },
    {
      icon: Lock,
      title: "Privacy-Focused",
      description: "Your sensitive financial data is always protected, with a strict privacy-first approach.",
      badge: "Privacy"
    }
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Drongo Features
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Elevate Your Business with
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Drongo's Powerful Tools
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Drongo's comprehensive suite of features is designed to streamline your invoicing, 
            accounting, and financial management, empowering you to focus on growing your business.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card 
                key={index} 
                className="group relative overflow-hidden border-border/50 hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-4 mb-2">
                    <div className="size-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="size-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {feature.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                
                <CardContent className="relative">
                  <CardDescription className="text-base leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>

                {/* Hover Effect Border */}
                <div className="absolute inset-0 rounded-lg border border-transparent group-hover:border-primary/20 transition-colors duration-300" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-4">
            Ready to transform your business with Drongo?
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
              Start Your Free Trial
            </button>
            <button className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-accent transition-colors">
              Explore All Features
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}