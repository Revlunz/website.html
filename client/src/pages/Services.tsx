import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import {
  Home,
  Wrench,
  Ruler,
  Sparkles,
  ClipboardList,
  Pencil,
  HardHat,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Services() {
  const services = [
    {
      icon: Home,
      title: "New Home Builds",
      description:
        "From concept to completion, we build custom homes tailored to your lifestyle and budget. Our team works with you to design and construct a home that reflects your vision and meets your needs.",
      features: [
        "Custom design and planning",
        "Quality materials and craftsmanship",
        "Energy-efficient construction",
        "Project management from start to finish",
      ],
    },
    {
      icon: Wrench,
      title: "Renovations",
      description:
        "Transform your existing home with our comprehensive renovation services. Whether it's a single room or a whole-house makeover, we bring new life to your space.",
      features: [
        "Complete home renovations",
        "Structural modifications",
        "Modern updates and upgrades",
        "Minimal disruption to your daily life",
      ],
    },
    {
      icon: Ruler,
      title: "Home Extensions",
      description:
        "Need more space? Our extension services seamlessly integrate new areas into your existing home, maintaining architectural harmony and maximizing functionality.",
      features: [
        "Additional rooms and living spaces",
        "Second-story additions",
        "Garage conversions",
        "Seamless integration with existing structure",
      ],
    },
    {
      icon: Sparkles,
      title: "Kitchen & Bathroom Remodels",
      description:
        "Upgrade your most important rooms with modern, functional designs. We specialize in creating beautiful kitchens and bathrooms that add value and enjoyment to your home.",
      features: [
        "Custom cabinetry and fixtures",
        "Modern plumbing and electrical",
        "High-quality finishes",
        "Efficient use of space",
      ],
    },
  ];

  const processSteps = [
    {
      icon: ClipboardList,
      title: "Initial Consultation",
      description:
        "We start by understanding your vision, requirements, and budget. During this meeting, we'll discuss your project goals, timeline expectations, and answer any questions you may have.",
    },
    {
      icon: Pencil,
      title: "Design & Planning",
      description:
        "Our team works with you to develop detailed plans and designs. We'll help you make informed decisions about materials, layouts, and finishes while ensuring compliance with all regulations.",
    },
    {
      icon: HardHat,
      title: "Construction",
      description:
        "With plans approved, our skilled team begins construction. We maintain clear communication throughout, keeping you updated on progress and addressing any concerns promptly.",
    },
    {
      icon: CheckCircle2,
      title: "Completion & Handover",
      description:
        "We conduct a thorough final inspection to ensure everything meets our high standards and your expectations. Only when you're completely satisfied do we consider the project complete.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[400px] flex items-center">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/project2.jpg')",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
          </div>
          <div className="container relative z-10 text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Our Services</h1>
            <p className="text-xl max-w-2xl">
              Comprehensive construction solutions for your home
            </p>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What We Do</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                We offer a full range of construction services to meet all your residential building needs. Every project is approached with the same commitment to quality and customer satisfaction.
              </p>
            </div>
            <div className="space-y-12">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Card key={index} className="overflow-hidden">
                    <CardContent className="p-0">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                        <div className={`p-8 md:p-12 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                          <div className="h-14 w-14 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                            <Icon className="h-7 w-7 text-primary" />
                          </div>
                          <h3 className="text-2xl md:text-3xl font-bold mb-4">{service.title}</h3>
                          <p className="text-lg text-muted-foreground mb-6">{service.description}</p>
                          <ul className="space-y-3">
                            {service.features.map((feature, fIndex) => (
                              <li key={fIndex} className="flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className={`relative h-64 lg:h-auto ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                          <img
                            src={`/images/project${(index % 5) + 1}.jpg`}
                            alt={service.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Design & Build Process */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Design & Build Process</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                We guide you through every step of your construction journey, ensuring a smooth and transparent experience from start to finish.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {processSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Card key={index} className="relative">
                    <CardContent className="p-6">
                      <div className="absolute -top-4 left-6 h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold shadow-lg">
                        {index + 1}
                      </div>
                      <div className="h-14 w-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 mt-8">
                        <Icon className="h-7 w-7 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Choose Our Process */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden shadow-xl">
                <img
                  src="/images/project3.jpg"
                  alt="Construction process"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Why Our Process Works
                </h2>
                <div className="space-y-4 text-lg text-muted-foreground">
                  <p>
                    Our proven design and build process has been refined over years of experience to deliver exceptional results while minimizing stress for our clients.
                  </p>
                  <p>
                    <strong className="text-foreground">Transparent Communication:</strong> We keep you informed at every stage, ensuring there are no surprises and you always know what to expect next.
                  </p>
                  <p>
                    <strong className="text-foreground">Quality Control:</strong> Regular inspections and quality checks throughout the construction process ensure that every aspect of your project meets our high standards.
                  </p>
                  <p>
                    <strong className="text-foreground">On-Time, On-Budget:</strong> We provide realistic timelines and accurate cost estimates, then work diligently to deliver your project as promised.
                  </p>
                  <p>
                    <strong className="text-foreground">Personalized Service:</strong> Your project manager is your single point of contact, making communication simple and ensuring your needs are always prioritized.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Get Started?
              </h2>
              <p className="text-lg mb-8 text-primary-foreground/90">
                Let's discuss your project and show you how our process can bring your vision to life. Contact us today for a free consultation.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/contact">
                    Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-foreground">
                  <Link href="/portfolio">View Our Portfolio</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
