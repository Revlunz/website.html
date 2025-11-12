import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Star, ArrowRight, Quote } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Testimonials() {
  const testimonials = [
    {
      quote:
        "Tony Su Construction delivered exceptional quality on our new home. From the initial design consultation to the final walkthrough, their professionalism and attention to detail were outstanding. They listened to our needs and brought our vision to life perfectly. We couldn't be happier!",
      author: "Sarah & Mike Johnson",
      project: "New Home Build",
      location: "Levin",
      rating: 5,
    },
    {
      quote:
        "We hired Tony Su Construction for a complete renovation of our 1970s home. The transformation is incredible! They managed the project efficiently, kept us informed throughout, and the quality of workmanship is superb. Highly recommended!",
      author: "David Chen",
      project: "Full Home Renovation",
      location: "Palmerston North",
      rating: 5,
    },
    {
      quote:
        "Building our dream home was a big decision, and we're so glad we chose Tony Su Construction. Their team was professional, reliable, and delivered exactly what they promised. The attention to detail and quality of finishes is exceptional.",
      author: "Emma & James Wilson",
      project: "Custom New Build",
      location: "Levin",
      rating: 5,
    },
    {
      quote:
        "Our kitchen and bathroom remodel exceeded all expectations. Tony Su Construction worked within our budget and timeline, and the results are stunning. The craftsmanship is top-notch, and they were respectful of our home throughout the process.",
      author: "Linda Thompson",
      project: "Kitchen & Bathroom Remodel",
      location: "Palmerston North",
      rating: 5,
    },
    {
      quote:
        "We needed to add an extension to accommodate our growing family. Tony Su Construction made the process seamless. The new space blends perfectly with our existing home, and the quality is outstanding. Great communication throughout!",
      author: "Robert & Maria Garcia",
      project: "Home Extension",
      location: "Levin",
      rating: 5,
    },
    {
      quote:
        "Professional, reliable, and skilled - that's Tony Su Construction in three words. They built our new home with such care and precision. Every detail was considered, and they were always available to answer our questions. We love our new home!",
      author: "Peter & Anna Mitchell",
      project: "New Home Build",
      location: "Palmerston North",
      rating: 5,
    },
    {
      quote:
        "The team at Tony Su Construction transformed our outdated house into a modern, beautiful home. Their expertise and commitment to quality are evident in every aspect of the renovation. We're thrilled with the results!",
      author: "Jennifer Lee",
      project: "Home Renovation",
      location: "Levin",
      rating: 5,
    },
    {
      quote:
        "From start to finish, Tony Su Construction was fantastic to work with. They were transparent with pricing, kept to the schedule, and the quality of their work is exceptional. Our new home is everything we hoped for and more.",
      author: "Mark & Sophie Brown",
      project: "New Home Build",
      location: "Palmerston North",
      rating: 5,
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
              backgroundImage: "url('/images/project4.jpg')",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40" />
          </div>
          <div className="container relative z-10 text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">Client Testimonials</h1>
            <p className="text-xl max-w-2xl">
              Hear what our satisfied clients have to say about working with us
            </p>
          </div>
        </section>

        {/* Introduction */}
        <section className="py-16 bg-background">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our Clients' Success Stories
              </h2>
              <p className="text-lg text-muted-foreground">
                We measure our success by the satisfaction of our clients. Here's what they have to say about their experience working with Tony Su Construction Limited.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 bg-primary text-primary-foreground">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">100%</div>
                <div className="text-lg text-primary-foreground/90">Client Satisfaction</div>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-8 w-8 fill-current" />
                  ))}
                </div>
                <div className="text-lg text-primary-foreground/90">Average Rating</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-bold mb-2">200+</div>
                <div className="text-lg text-primary-foreground/90">Happy Clients</div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="py-16 md:py-24 bg-muted">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                      ))}
                    </div>
                    <Quote className="h-10 w-10 text-primary/20 mb-4" />
                    <p className="text-lg mb-6 italic">"{testimonial.quote}"</p>
                    <div className="border-t border-border pt-4">
                      <p className="font-semibold text-lg">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.project} · {testimonial.location}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Trust Indicators */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
                Why Clients Choose Us
              </h2>
              <Card>
                <CardContent className="p-8 md:p-12">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-xl font-semibold mb-3">Quality Guarantee</h3>
                      <p className="text-muted-foreground">
                        We stand behind our work with a comprehensive quality guarantee. Your satisfaction is our priority.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3">Licensed & Insured</h3>
                      <p className="text-muted-foreground">
                        Fully licensed and insured for your peace of mind and protection.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3">Transparent Pricing</h3>
                      <p className="text-muted-foreground">
                        No hidden costs or surprises. We provide clear, detailed quotes upfront.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3">Local Expertise</h3>
                      <p className="text-muted-foreground">
                        Deep knowledge of local regulations and building requirements in the region.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3">Timely Completion</h3>
                      <p className="text-muted-foreground">
                        We respect your time and work diligently to complete projects on schedule.
                      </p>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-3">Excellent Communication</h3>
                      <p className="text-muted-foreground">
                        Regular updates and open communication throughout your project.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Join Our Happy Clients
              </h2>
              <p className="text-lg mb-8 text-primary-foreground/90">
                Experience the same quality and service that our clients rave about. Contact us today to discuss your project and receive a free, no-obligation quote.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button asChild size="lg" variant="secondary">
                  <Link href="/contact">
                    Get Your Free Quote <ArrowRight className="ml-2 h-5 w-5" />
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
