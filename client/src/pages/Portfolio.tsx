import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "new-builds", label: "New Builds" },
    { id: "renovations", label: "Renovations" },
    { id: "extensions", label: "Extensions" },
  ];

  const projects = [
    {
      id: 1,
      title: "Modern Family Home",
      category: "new-builds",
      location: "Levin",
      description: "A stunning contemporary home featuring open-plan living, high ceilings, and premium finishes throughout.",
      image: "/images/project1.jpg",
      specs: "4 bed | 2 bath | 220m²",
    },
    {
      id: 2,
      title: "Contemporary Residence",
      category: "new-builds",
      location: "Palmerston North",
      description: "Elegant modern design with seamless indoor-outdoor flow and sustainable building practices.",
      image: "/images/project2.jpg",
      specs: "3 bed | 2 bath | 180m²",
    },
    {
      id: 3,
      title: "Luxury Estate",
      category: "new-builds",
      location: "Levin",
      description: "Expansive luxury home with custom features, designer kitchen, and landscaped grounds.",
      image: "/images/project3.jpg",
      specs: "5 bed | 3 bath | 350m²",
    },
    {
      id: 4,
      title: "Classic Home Renovation",
      category: "renovations",
      location: "Palmerston North",
      description: "Complete transformation of a 1970s home into a modern, energy-efficient family residence.",
      image: "/images/project4.jpg",
      specs: "Full renovation | 200m²",
    },
    {
      id: 5,
      title: "Architectural New Build",
      category: "new-builds",
      location: "Levin",
      description: "Award-worthy architectural design with striking exterior and thoughtfully designed interiors.",
      image: "/images/project5.jpg",
      specs: "4 bed | 2.5 bath | 240m²",
    },
    {
      id: 6,
      title: "Modern Extension",
      category: "extensions",
      location: "Palmerston North",
      description: "Seamless two-story extension adding bedroom suite and expanded living areas.",
      image: "/images/hero-home.jpg",
      specs: "Extension | 80m²",
    },
  ];

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[400px] flex items-center">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('/images/project3.jpg')",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
          </div>
          <div className="container relative z-10 text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Our Portfolio</h1>
            <p className="text-xl max-w-2xl">
              Explore our completed projects and see the quality we deliver
            </p>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Building Excellence, One Project at a Time
              </h2>
              <p className="text-lg text-muted-foreground">
                Each project in our portfolio represents our commitment to quality craftsmanship, attention to detail, and customer satisfaction. From custom new builds to complete renovations, we take pride in every home we create.
              </p>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 bg-muted sticky top-[140px] z-40 border-b border-border">
          <div className="container">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={activeCategory === category.id ? "default" : "outline"}
                  onClick={() => setActiveCategory(category.id)}
                  size="lg"
                >
                  {category.label}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project) => (
                <Card key={project.id} className="overflow-hidden group hover:shadow-xl transition-shadow">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <CardContent className="p-6">
                    <div className="text-sm text-primary font-medium mb-2">{project.location}</div>
                    <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{project.specs}</p>
                    <p className="text-muted-foreground">{project.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">
                  No projects found in this category.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Project Stats */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">200+</div>
                <div className="text-lg text-primary-foreground/90">Projects Completed</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">15+</div>
                <div className="text-lg text-primary-foreground/90">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">100%</div>
                <div className="text-lg text-primary-foreground/90">Quality Guarantee</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">5★</div>
                <div className="text-lg text-primary-foreground/90">Client Rating</div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonial Highlight */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container">
            <Card className="max-w-4xl mx-auto">
              <CardContent className="p-8 md:p-12 text-center">
                <p className="text-xl md:text-2xl italic mb-6">
                  "Tony Su Construction transformed our vision into reality. The attention to detail and quality of workmanship exceeded our expectations. We couldn't be happier with our new home!"
                </p>
                <div>
                  <p className="font-semibold text-lg">Sarah & Mike Johnson</p>
                  <p className="text-muted-foreground">New Home Build, Levin</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Start Your Project?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Let's discuss how we can bring your construction dreams to life. Contact us today for a free consultation and quote.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button asChild size="lg">
                  <Link href="/contact">
                    Get a Free Quote <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/services">View Our Services</Link>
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
