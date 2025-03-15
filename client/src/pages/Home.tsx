import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";
import { Link } from "wouter";
import { ArrowRight, BarChart, Target, Users } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: Target,
      title: "Strategic Campaign Management",
      description: "Data-driven approach to maximize your ROI through targeted Google Ads campaigns."
    },
    {
      icon: BarChart,
      title: "Performance Analytics",
      description: "Detailed reporting and insights to track and optimize your campaign performance."
    },
    {
      icon: Users,
      title: "Dedicated Support",
      description: "Expert team available to guide and support your digital marketing success."
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground min-h-[80vh] flex items-center py-16">
        <div className="absolute inset-0 opacity-10">
          <svg 
            className="w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>

        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              Transform Your Digital Marketing with Expert Google Ads Management
            </h1>
            <p className="text-lg mb-6 opacity-90 leading-relaxed">
              Drive measurable results and maximize ROI with BRGlobal's professional Google Ads management services.
            </p>
            <div className="flex gap-4">
              <Link href="/contact">
                <Button 
                  size="lg" 
                  variant="secondary"
                  className="transition-transform hover:scale-105"
                >
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/about">
                <Button 
                  size="lg" 
                  variant="outline"
                  className="transition-transform hover:scale-105 bg-background text-foreground hover:bg-background/90"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="relative w-full aspect-square">
              {/* Analytics Dashboard Illustration */}
              <svg
                viewBox="0 0 240 240"
                className="w-full h-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Dashboard Frame */}
                <rect x="20" y="20" width="200" height="160" rx="8" stroke="currentColor" strokeWidth="2" />

                {/* Header Bar */}
                <rect x="20" y="20" width="200" height="40" rx="8" fill="currentColor" fillOpacity="0.1" />

                {/* Chart Area */}
                <path d="M40 140L80 90L120 160L160 60L200 100" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round"
                      className="animate-dash" />

                {/* Data Points */}
                <circle cx="80" cy="90" r="4" fill="currentColor" />
                <circle cx="120" cy="160" r="4" fill="currentColor" />
                <circle cx="160" cy="60" r="4" fill="currentColor" />
                <circle cx="200" cy="100" r="4" fill="currentColor" />

                {/* Metrics Boxes */}
                <rect x="40" y="190" width="40" height="30" rx="4" fill="currentColor" fillOpacity="0.1" />
                <rect x="100" y="190" width="40" height="30" rx="4" fill="currentColor" fillOpacity="0.1" />
                <rect x="160" y="190" width="40" height="30" rx="4" fill="currentColor" fillOpacity="0.1" />
              </svg>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16" direction="up">
            <h2 className="text-2xl font-bold mb-3">Why Choose BRGlobal?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-base">
              We combine expertise, innovation, and dedication to deliver exceptional results for your business.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <AnimatedSection 
                key={index} 
                delay={index * 0.2}
                direction={index % 2 === 0 ? "left" : "right"}
                className="group"
              >
                <div className="flex flex-col items-center text-center p-6 rounded-lg transition-colors hover:bg-primary/5">
                  <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <feature.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary/5">
        <div className="container mx-auto px-4">
          <AnimatedSection direction="up">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">Ready to Grow Your Business?</h2>
              <p className="text-muted-foreground mb-6 text-base">
                Join hundreds of successful businesses that trust BRGlobal with their Google Ads management.
              </p>
              <Link href="/contact">
                <Button 
                  size="lg"
                  className="transition-transform hover:scale-105"
                >
                  Contact Us Today
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}