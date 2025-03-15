import { motion } from "framer-motion";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import AnimatedSection from "@/components/AnimatedSection";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { insertContactSchema, type InsertContact } from "@shared/schema";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const formAnimation = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      staggerChildren: 0.1,
    },
  },
};

const formItemAnimation = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5 },
  },
};

const availableServices = [
  "SEO Services",
  "Google Ads",
  "YouTube Ads",
  "Amazon Ads",
  "Website Development",
  "Meta Ads",
  "Google Ads Audit",
  "Report Generation",
  "Custom Solution"
];

export default function Contact() {
  const { toast } = useToast();

  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      service: "", // Add this line
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: data.name.trim(),
          email: data.email.trim(),
          service: data.service.trim(), // Make sure this is included
          message: data.message.trim(),
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(
          result.details || result.error || "Failed to send message"
        );
      }

      return result;
    },
    onError: (error: any) => {
      console.error("Form error:", error);
      toast({
        title: "Error sending message",
        description: error.message || "Please check all fields and try again.",
        variant: "destructive",
      });
    },
  });

  function onSubmit(data: InsertContact) {
    mutation.mutate(data);
  }

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-primary text-primary-foreground min-h-[50vh] flex items-center py-20">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg
            className="w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <pattern
              id="contact-grid"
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
            <rect width="100" height="100" fill="url(#contact-grid)" />
          </svg>
        </div>

        {/* Communication Network Illustration */}
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-20">
          <svg
            className="w-full h-full"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Network nodes */}
            <circle
              cx="100"
              cy="100"
              r="40"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              cx="160"
              cy="60"
              r="20"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              cx="40"
              cy="140"
              r="20"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              cx="160"
              cy="140"
              r="20"
              stroke="currentColor"
              strokeWidth="2"
            />

            {/* Connection lines */}
            <line
              x1="100"
              y1="100"
              x2="160"
              y2="60"
              stroke="currentColor"
              strokeWidth="1"
            />
            <line
              x1="100"
              y1="100"
              x2="40"
              y2="140"
              stroke="currentColor"
              strokeWidth="1"
            />
            <line
              x1="100"
              y1="100"
              x2="160"
              y2="140"
              stroke="currentColor"
              strokeWidth="1"
            />

            {/* Animated pulse rings */}
            <circle
              cx="100"
              cy="100"
              r="50"
              stroke="currentColor"
              strokeWidth="1"
              className="animate-ping opacity-30"
            />
          </svg>
        </div>

        <motion.div
          className="container mx-auto px-4 text-center relative z-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-3xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Get In Touch
          </motion.h1>
          <motion.p
            className="text-lg opacity-90 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Ready to transform your digital marketing? We're here to help.
          </motion.p>
        </motion.div>
      </section>

      {/* Contact Form Section */}
      <section className="py-32">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <AnimatedSection direction="left">
              <div className="bg-background rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold mb-8">Send Us a Message</h2>
                <Form {...form}>
                  <motion.form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-8"
                    variants={formAnimation}
                    initial="hidden"
                    animate="visible"
                  >
                    <motion.div variants={formItemAnimation}>
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>

                    <motion.div variants={formItemAnimation}>
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input placeholder="your@email.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>

                    <motion.div variants={formItemAnimation}>
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Message</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="How can we help you?"
                                className="min-h-[150px] resize-none"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>

                    <motion.div variants={formItemAnimation}>
                      <FormField
                        control={form.control}
                        name="service"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Service</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a service" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {availableServices.map((service) => (
                                  <SelectItem key={service} value={service}>
                                    {service}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </motion.div>

                    <motion.div variants={formItemAnimation}>
                      <Button
                        type="submit"
                        className="w-full transition-transform hover:scale-105"
                        disabled={mutation.isPending}
                      >
                        {mutation.isPending ? "Sending..." : "Send Message"}
                      </Button>
                    </motion.div>
                  </motion.form>
                </Form>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.2}>
              <div className="bg-background rounded-xl shadow-lg p-8">
                <h2 className="text-2xl font-bold mb-8">Contact Information</h2>
                <div className="space-y-8">
                  {[
                    {
                      icon: Mail,
                      label: "Email",
                      value: "brmarketing837@gmail.com",
                    },
                    {
                      icon: MapPin,
                      label: "Address",
                      value: "Hyderabad, India",
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-6 group">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110">
                        <item.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium text-lg mb-1">
                          {item.label}
                        </div>
                        <div className="text-muted-foreground">
                          {item.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 pt-8 border-t">
                  <h3 className="font-semibold text-lg mb-4">Business Hours</h3>
                  <div className="text-muted-foreground space-y-2">
                    <p>Monday to Sunday</p>
                    <p>The best time to reach us is:</p>
                    <p>9:00 A.M to 6:00 P.M (EST)</p>
                   
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
