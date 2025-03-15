import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import TestimonialCard from "@/components/TestimonialCard";

export default function Testimonials() {
  const testimonials = [
    {
      name: "John Smith",
      role: "Marketing Director",
      company: "Tech Solutions Inc.",
      testimonial: "BRGlobal transformed our Google Ads performance. Our ROI increased by 150% within the first three months.",
      image: "https://images.unsplash.com/photo-1552345387-b54624b477d7"
    },
    {
      name: "Alice Chen",
      role: "CEO",
      company: "Retail Plus",
      testimonial: "The team at BRGlobal is exceptional. They truly understand our business goals and consistently deliver results.",
      image: "https://images.unsplash.com/photo-1643902917449-98c7ef8c9685"
    },
    {
      name: "David Wilson",
      role: "E-commerce Manager",
      company: "Fashion Forward",
      testimonial: "Working with BRGlobal has been a game-changer for our online presence. Their expertise in Google Ads is unmatched.",
      image: "https://images.unsplash.com/photo-1676222490204-d1221b992320"
    },
    {
      name: "Sarah Johnson",
      role: "Founder",
      company: "Creative Studios",
      testimonial: "The level of dedication and attention to detail from BRGlobal is impressive. They're not just a service provider, but a true partner.",
      image: "https://images.unsplash.com/photo-1673865641132-d4302e15f8d4"
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground min-h-[50vh] flex items-center py-20">
        {/* Abstract grid background */}
        <div className="absolute inset-0 overflow-hidden">
          <svg 
            className="absolute w-full h-full opacity-10"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <defs>
              <pattern id="testimonials-grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#testimonials-grid)" />
          </svg>
        </div>

        {/* Success metrics illustration */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-10">
          <svg 
            className="w-full h-full"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="2" strokeDasharray="8 8"/>
            <path d="M60,140 Q100,60 140,140" stroke="currentColor" strokeWidth="4" fill="none"/>
            <circle cx="60" cy="140" r="4" fill="currentColor"/>
            <circle cx="100" cy="60" r="4" fill="currentColor"/>
            <circle cx="140" cy="140" r="4" fill="currentColor"/>
          </svg>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1 
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Client Success Stories
          </motion.h1>
          <motion.p 
            className="text-lg opacity-90 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Discover how BRGlobal has helped businesses achieve their digital marketing goals.
          </motion.p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { value: "200+", label: "Active Clients" },
              { value: "95%", label: "Client Satisfaction" },
              { value: "₹10000+", label: "Ad Spend Managed" }
            ].map((stat, index) => (
              <AnimatedSection key={index} delay={index * 0.2}>
                <div className="p-6 bg-primary/5 rounded-lg">
                  <div className="text-3xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-3">What Our Clients Say</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base">
              Read testimonials from businesses that have transformed their digital presence with BRGlobal.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection 
                key={index} 
                delay={index * 0.1}
                direction={index % 2 === 0 ? "left" : "right"}
              >
                <TestimonialCard {...testimonial} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Results */}
      <section className="py-16 bg-primary/5">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-2xl font-bold mb-3">Real Results</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base">
              Take a look at some of our client success metrics.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                metric: "3x",
                label: "Average ROI Increase",
                description: "Our clients typically see their return on investment triple within 6 months."
              },
              {
                metric: "45%",
                label: "Cost per Conversion",
                description: "Average reduction in cost per conversion across all industries."
              },
              {
                metric: "85%",
                label: "Client Retention",
                description: "Our clients stay with us because we consistently deliver results."
              }
            ].map((result, index) => (
              <AnimatedSection key={index} delay={index * 0.2}>
                <div className="bg-background rounded-lg p-6 text-center">
                  <div className="text-2xl font-bold text-primary mb-2">{result.metric}</div>
                  <div className="font-medium mb-2">{result.label}</div>
                  <p className="text-sm text-muted-foreground">{result.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}