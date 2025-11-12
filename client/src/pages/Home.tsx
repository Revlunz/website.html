import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, CheckCircle, Home as HomeIcon, Wrench, Ruler, Sparkles } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  const services = [
    {
      icon: HomeIcon,
      title: "New Home Builds",
      description: "Custom-designed homes built to your exact specifications with quality craftsmanship.",
    },
    {
      icon: Wrench,
      title: "Renovations",
      description: "Transform your existing space with our expert renovation services.",
    },
    {
      icon: Ruler,
      title: "Home Extensions",
      description: "Expand your living space with seamless extensions that blend with your home.",
    },
    {
      icon: Sparkles,
      title: "Kitchen & Bathroom Remodels",
      description: "Modern, functional designs that add value and beauty to your home.",
    },
  ];

  const featuredProjects = [
    { image: "/images/project1.jpg", title: "Modern Family Home", category: "New Build" },
    { image: "/images/project2.jpg", title: "Contemporary Residence", category: "New Build" },
    { image: "/images/project3.jpg", title: "Luxury Estate", category: "New Build" },
  ];

  const testimonials = [
    {
      quote: "Tony Su Construction delivered exceptional quality on our new home. Their attention to detail and professionalism exceeded our expectations.",
      author: "Sarah & Mike Johnson",
      project: "New Home Build, Levin",
    },
    {
      quote: "From design to completion, the team was outstanding. They listened to our needs and brought our vision to life.",
      author: "David Chen",
      project: "Home Renovation, Palmerston North",
    },
  ];

  const whyChooseUs = [
    "Quality craftsmanship guaranteed",
    "Experienced and trusted team",
    "Transparent pricing and timelines",
    "Local knowledge and expertise",
    "Personalized service from start to finish",
    "Licensed and fully insured",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[600px] md:h-[700px] flex items-center">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/hero-home.jpg')",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
          </div>
          <div className="container relative z-10 text-white">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Building Dreams into Reality
              </h1>
              <p className="text-lg md:text-xl mb-8 text-gray-200">
                Trusted in Levin for quality craftsmanship. Specializing in new builds and residential projects that stand the test of time.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="text-lg">
                  <Link href="/contact">Get a Free Quote</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="text-lg bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-foreground">
                  <Link href="/portfolio">View Our Work</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Welcome to Tony Su Construction Limited
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                With years of experience in the construction industry, we pride ourselves on delivering exceptional quality and service to homeowners throughout the Levin and Palmerston North regions.
              </p>
              <p className="text-lg text-muted-foreground">
                Whether you're building your dream home from the ground up, renovating an existing property, or adding an extension, our team of skilled professionals is dedicated to bringing your vision to life with precision and care.
              </p>
            </div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Comprehensive construction solutions tailored to your needs
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                      <p className="text-muted-foreground">{service.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
            <div className="text-center mt-8">
              <Button asChild variant="outline" size="lg">
                <Link href="/services">
                  Learn About Our Process <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Explore some of our recent work and see the quality we deliver
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredProjects.map((project, index) => (
                <Card key={index} className="overflow-hidden group cursor-pointer hover:shadow-xl transition-shadow">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <p className="text-sm font-medium text-primary-foreground/80">{project.category}</p>
                      <h3 className="text-xl font-semibold">{project.title}</h3>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button asChild size="lg">
                <Link href="/portfolio">
                  View Full Portfolio <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose Tony Su Construction?</h2>
                <p className="text-lg mb-8 text-primary-foreground/90">
                  We're committed to excellence in every project we undertake. Our reputation is built on trust, quality, and customer satisfaction.
                </p>
                <ul className="space-y-4">
                  {whyChooseUs.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-6 w-6 flex-shrink-0 mt-0.5" />
                      <span className="text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative h-[400px] rounded-lg overflow-hidden shadow-2xl">
                <img
                  src="/images/project4.jpg"
                  alt="Quality construction"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Don't just take our word for it - hear from our satisfied customers
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {testimonials.map((testimonial, index) => (
                <Card key={index}>
                  <CardContent className="p-8">
                    <p className="text-lg mb-6 italic">"{testimonial.quote}"</p>
                    <div>
                      <p className="font-semibold">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.project}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button asChild variant="outline" size="lg">
                <Link href="/testimonials">
                  Read More Testimonials <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container">
            <Card className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground border-0">
              <CardContent className="p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to Start Your Project?
                </h2>
                <p className="text-lg mb-8 max-w-2xl mx-auto text-primary-foreground/90">
                  Get in touch with us today for a free consultation and quote. Let's bring your construction dreams to life.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Button asChild size="lg" variant="secondary" className="text-lg">
                    <Link href="/contact">Contact Us Today</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="text-lg border-white text-white hover:bg-white hover:text-foreground">
                    <a href="tel:+6421027569991">Call +64 210 275 6991</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
