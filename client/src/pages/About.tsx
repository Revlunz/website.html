import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Award, Users, Target, Heart, ArrowRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function About() {
  const values = [
    {
      icon: Award,
      title: "Quality Excellence",
      description: "We never compromise on quality. Every project is executed with meticulous attention to detail and the highest standards of craftsmanship.",
    },
    {
      icon: Users,
      title: "Customer Focus",
      description: "Your satisfaction is our priority. We work closely with you throughout the entire process to ensure your vision becomes reality.",
    },
    {
      icon: Target,
      title: "Reliability",
      description: "We deliver on our promises. Our commitment to timelines, budgets, and quality has earned us the trust of our community.",
    },
    {
      icon: Heart,
      title: "Integrity",
      description: "Honest communication and transparent practices are at the core of everything we do. We build relationships, not just buildings.",
    },
  ];

  const stats = [
    { number: "15+", label: "Years Experience" },
    { number: "200+", label: "Projects Completed" },
    { number: "100%", label: "Client Satisfaction" },
    { number: "5★", label: "Quality Rating" },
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
              backgroundImage: "url('/images/project5.jpg')",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
          </div>
          <div className="container relative z-10 text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">About Us</h1>
            <p className="text-xl max-w-2xl">
              Building trust and quality homes in the Levin and Palmerston North communities
            </p>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-lg text-muted-foreground">
                  <p>
                    Tony Su Construction Limited was founded with a simple mission: to provide exceptional construction services that exceed client expectations. What started as a small operation has grown into one of the most trusted names in residential construction in the Levin and Palmerston North regions.
                  </p>
                  <p>
                    Led by Tony Su, our team brings together decades of combined experience in the construction industry. We've built our reputation on delivering quality craftsmanship, honest communication, and personalized service to every client we work with.
                  </p>
                  <p>
                    From new home builds to complex renovations, we approach every project with the same level of dedication and attention to detail. Our commitment to excellence has earned us not just satisfied customers, but lasting relationships with families throughout the region.
                  </p>
                </div>
              </div>
              <div className="relative h-[500px] rounded-lg overflow-hidden shadow-xl">
                <img
                  src="/images/project1.jpg"
                  alt="Tony Su Construction team"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                  <div className="text-lg text-primary-foreground/90">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Values */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Mission & Values</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                We're driven by a commitment to excellence and a passion for creating spaces where families can thrive. Our values guide every decision we make and every project we undertake.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card key={index}>
                    <CardContent className="p-8">
                      <div className="h-14 w-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                        <Icon className="h-7 w-7 text-primary" />
                      </div>
                      <h3 className="text-2xl font-semibold mb-3">{value.title}</h3>
                      <p className="text-muted-foreground text-lg">{value.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Commitment */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">Our Commitment to You</h2>
              <Card>
                <CardContent className="p-8 md:p-12">
                  <div className="space-y-6 text-lg">
                    <p>
                      At Tony Su Construction Limited, we understand that building or renovating a home is one of the most significant investments you'll make. That's why we're committed to making the process as smooth, transparent, and stress-free as possible.
                    </p>
                    <p>
                      <strong>Quality Craftsmanship:</strong> We use only the finest materials and employ skilled tradespeople who take pride in their work. Every detail matters, and we ensure that your project meets the highest standards.
                    </p>
                    <p>
                      <strong>Transparent Communication:</strong> From the initial consultation to project completion, we keep you informed every step of the way. No surprises, no hidden costs—just honest, open communication.
                    </p>
                    <p>
                      <strong>Local Expertise:</strong> As a locally-owned and operated business, we understand the unique requirements of building in the Levin and Palmerston North areas. Our knowledge of local regulations, suppliers, and conditions ensures your project runs smoothly.
                    </p>
                    <p>
                      <strong>Customer Satisfaction:</strong> Your happiness is our success. We don't consider a project complete until you're absolutely satisfied with the results. Our growing list of referrals and repeat clients is a testament to our dedication.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Let's Build Something Great Together
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Ready to start your construction project? Get in touch with us today to discuss your vision and receive a free, no-obligation quote.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button asChild size="lg">
                  <Link href="/contact">
                    Contact Us <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/portfolio">View Our Work</Link>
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
