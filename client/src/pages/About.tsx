import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Award, Heart, Target } from "lucide-react";

export default function About() {
  const teamMembers = [
    // {
    //   name: "Sarah Johnson",
    //   role: "CEO & Founder",
    //   image: "https://images.unsplash.com/photo-1573496130141-209d200cebd8"
    // },
    {
      name: "Bhavana",
      role: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952",
    },
    // {
    //   name: "Emma Davis",
    //   role: "Lead Campaign Manager",
    //   image: "https://images.unsplash.com/flagged/photo-1576485436509-a7d286952b65"
    // }
  ];

  const values = [
    {
      icon: Target,
      title: "Results-Driven",
      description:
        "We focus on delivering measurable outcomes for our clients.",
    },
    {
      icon: Heart,
      title: "Client-Centric",
      description: "Your success is our top priority in everything we do.",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We maintain the highest standards in digital marketing.",
    },
  ];

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground pt-20 pb-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg
            className="w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <pattern
              id="grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </pattern>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>

        {/* Abstract Shapes */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20">
          <svg
            className="w-full h-full"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Business chart illustration */}
            <circle
              cx="100"
              cy="100"
              r="50"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M50,150 Q100,50 150,150"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <circle cx="75" cy="125" r="4" fill="currentColor" />
            <circle cx="100" cy="75" r="4" fill="currentColor" />
            <circle cx="125" cy="125" r="4" fill="currentColor" />

            {/* Abstract shapes */}
            <rect
              x="160"
              y="40"
              width="20"
              height="20"
              transform="rotate(45 160 40)"
              stroke="currentColor"
            />
            <circle
              cx="40"
              cy="160"
              r="15"
              stroke="currentColor"
              strokeDasharray="4 4"
            />
          </svg>
        </div>

        <motion.div
          className="container mx-auto px-4 relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              About BRGlobal
            </h1>
            <p className="text-lg opacity-90">
              We're a team of digital marketing experts passionate about helping
              businesses succeed in the digital landscape.
            </p>
          </div>
        </motion.div>
      </section>

      {/* Mission Section */}
      <section className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <AnimatedSection>
            <img
              src="https://images.unsplash.com/photo-1542744173-05336fcc7ad4"
              alt="Team meeting"
              className="rounded-lg shadow-lg"
            />
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-muted-foreground mb-6">
              At BRGlobal, we're committed to transforming businesses through
              strategic digital marketing. Our mission is to deliver exceptional
              results through innovative Google Ads management and data-driven
              strategies.
            </p>
            <Link href="/contact">
              <Button>
                Work With Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Values Section */}
      <section className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Our Values</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            These core values guide everything we do at BRGlobal.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <AnimatedSection key={index} delay={index * 0.2}>
              <div className="flex flex-col items-center text-center p-6">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The experts behind BRGlobal's success stories.
          </p>
        </AnimatedSection>

        {/* <div className="grid md:grid-cols-3 gap-8"> */}
        <div className="flex justify-center items-center">
          {teamMembers.map((member, index) => (
            <AnimatedSection key={index} delay={index * 0.2}>
              <div className="text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-48 h-48 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-muted-foreground">{member.role}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </div>
  );
}
