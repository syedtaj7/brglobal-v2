import AnimatedSection from "@/components/AnimatedSection";
import PricingCard from "@/components/PricingCard";
import TestimonialCard from "@/components/TestimonialCard";

export default function Pricing() {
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
    }
  ];
  const plans = [
    {
      title: "SEO Services",
      price: "Search Engine Optimization",
      features: [
        "Keyword research & analysis",
        "On-page SEO optimization",
        "Content strategy & optimization",
        "Technical SEO improvements",
        "Monthly performance reports",
        "Link building strategies"
      ]
    },
    {
      title: "Google Ads",
      price: "PPC Management",
      features: [
        "Campaign setup & optimization",
        "Advanced keyword research",
        "A/B testing for ad variations",
        "Conversion tracking setup",
        "Advanced bidding strategies",
        "Performance optimization"
      ],
      popular: true
    },
    {
      title: "YouTube Ads",
      price: "Video Advertising",
      features: [
        "Video campaign setup",
        "Audience targeting",
        "Ad format optimization",
        "Performance tracking",
        "Creative consultation",
        "Engagement analytics"
      ]
    },
    {
      title: "Amazon Ads",
      price: "Marketplace Advertising",
      features: [
        "Sponsored Products setup",
        "Brand optimization",
        "Product targeting",
        "Keyword optimization",
        "Performance tracking",
        "Competitive analysis"
      ]
    },
    {
      title: "Website Development",
      price: "Web Solutions",
      features: [
        "Custom website design",
        "Responsive development",
        "SEO-friendly structure",
        "Performance optimization",
        "Security implementation",
        "Maintenance support"
      ]
    },
    {
      title: "Meta Ads",
      price: "Social Media Advertising",
      features: [
        "Facebook & Instagram ads",
        "Audience targeting",
        "Creative optimization",
        "Pixel implementation",
        "A/B testing",
        "ROI tracking"
      ]
    },
    {
      title: "Google Ads Audit",
      price: "Account Analysis",
      features: [
        "Complete account review",
        "Performance analysis",
        "Waste identification",
        "Structure assessment",
        "Optimization recommendations",
        "Strategy consultation"
      ]
    },
    {
      title: "Report Generation",
      price: "Analytics & Insights",
      features: [
        "Custom report creation",
        "Data visualization",
        "Performance metrics",
        "Trend analysis",
        "ROI calculations",
        "Strategic recommendations"
      ]
    },
    {
      title: "Custom",
      price: "Tailored Solutions",
      features: [
        "Customized strategy",
        "Multiple platform integration",
        "Dedicated account manager",
        "Priority support",
        "Regular strategy reviews",
        "Flexible optimization"
      ]
    }
  ];

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground pt-20 pb-32">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg
            className="w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <pattern id="pricing-grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
            <rect width="100" height="100" fill="url(#pricing-grid)" />
          </svg>
        </div>

        {/* Value Proposition Illustration */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20">
          <svg
            className="w-full h-full"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Dollar sign */}
            <path
              d="M100,40 L100,160 M85,50 C85,50 115,50 115,70 C115,90 85,90 85,110 C85,130 115,130 115,130"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />

            {/* Growth arrow */}
            <path
              d="M60,140 C80,140 90,120 100,100 C110,80 120,60 140,60"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="4 4"
            />

            {/* Value indicators */}
            <circle cx="60" cy="140" r="5" fill="currentColor" />
            <circle cx="100" cy="100" r="5" fill="currentColor" />
            <circle cx="140" cy="60" r="5" fill="currentColor" />
          </svg>
        </div>
        

        <AnimatedSection>
          <div className="container mx-auto px-4 text-center relative z-10">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Our Services
            </h1>
            <p className="text-lg opacity-90 max-w-2xl mx-auto">
              Choose the perfect service package for your business needs. All packages include our core features and expert support.
            </p>
          </div>
        </AnimatedSection>
      </section>

      {/* Pricing Cards */}
      <section className="container mx-auto px-4 -mt-32">
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <PricingCard
              key={index}
              title={plan.title}
              price={plan.price}
              features={plan.features}
              popular={plan.popular}
              delay={index * 0.1}
            />
          ))}
        </div>
      </section>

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

      {/* FAQ Section */}
      <section className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our pricing and services.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            {
              q: "What's included in the campaign setup?",
              a: "Our campaign setup includes keyword research, ad group structure, ad copy creation, and initial optimization settings based on your goals."
            },
            {
              q: "Can I upgrade or downgrade my plan?",
              a: "Yes, you can change your plan at any time. Changes will be reflected in your next billing cycle."
            },
            {
              q: "Do you require a minimum contract period?",
              a: "We offer month-to-month services with no long-term contracts required, although we recommend at least 3 months for optimal results."
            },
            {
              q: "What payment methods do you accept?",
              a: "We don't accept credit cards,but we are all in for bank transfers, and PayPal for your convenience."
            }
          ].map((faq, index) => (
            <AnimatedSection key={index} delay={index * 0.1}>
              <div className="bg-card rounded-lg p-6">
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            </AnimatedSection>
            
          ))}
        </div>
      </section>
      <section className="py-16 bg-primary/5">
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
    </div>
  );
}