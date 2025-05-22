"use client";

import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Code, Layout, Zap } from "lucide-react";
import dynamic from "next/dynamic";


const FloatingBlobs = dynamic(() => import("@/components/floating-blob"), {
  ssr: false,
});
const DecorativeElements = dynamic(() => import("@/components/floating-blob"), {
  ssr: false,
});

export default function Home() {
  const featuresRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Features animation
    if (featuresRef.current) {
      const features = featuresRef.current.querySelectorAll(".feature-item");

      gsap.fromTo(
        features,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: featuresRef.current,
            start: "top 80%",
          },
        }
      );
    }

    // Testimonials animation
    if (testimonialsRef.current) {
      const testimonials =
        testimonialsRef.current.querySelectorAll(".testimonial-item");

      gsap.fromTo(
        testimonials,
        { x: 100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.3,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: testimonialsRef.current,
            start: "top 80%",
          },
        }
      );
    }
  }, []);

  const features = [
    {
      icon: <Layout className="h-10 w-10" />,
      title: "Responsive Layouts",
      description:
        "Create websites that look great on any device with our responsive templates.",
    },
    {
      icon: <Zap className="h-10 w-10" />,
      title: "Lightning Fast",
      description:
        "Optimized for speed with Next.js and modern web technologies.",
    },
    {
      icon: <Code className="h-10 w-10" />,
      title: "No-Code Builder",
      description:
        "Build professional websites without writing a single line of code.",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Freelance Designer",
      content:
        "WebCraft has completely transformed how I build websites for my clients. The interface is intuitive and the results are stunning.",
      avatar: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Michael Chen",
      role: "Startup Founder",
      content:
        "We launched our company website in just two days using WebCraft. The templates are modern and customization is a breeze.",
      avatar: "/placeholder.svg?height=80&width=80",
    },
    {
      name: "Jessica Williams",
      role: "Marketing Director",
      content:
        "The analytics integration and SEO features have helped us increase our conversion rates by 40%. Highly recommended!",
      avatar: "/placeholder.svg?height=80&width=80",
    },
  ];


  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 px-4 relative overflow-hidden">
        {/* Animated background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-purple-500/10 animate-gradient-xy"></div>

        {/* Animated particles */}
        <div className="absolute inset-0" suppressHydrationWarning>
          <FloatingBlobs />
        </div>

        <div className="container mx-auto max-w-6xl relative">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div
              className="text-left space-y-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Build Beautiful Websites{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">
                  Without Code
                </span>
              </motion.h1>
              <motion.p
                className="text-xl text-muted-foreground max-w-3xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Create stunning, responsive websites in minutes with our
                intuitive drag-and-drop builder. No coding required.
              </motion.p>
              <motion.div
                className="flex flex-col sm:flex-row gap-4 pt-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90"
                  asChild
                >
                  <Link href="/dashboard">Start Building</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/pricing">View Pricing</Link>
                </Button>
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative mt-8 md:mt-0"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-2xl blur-xl"></div>
              <Image
                src="https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
                width={600}
                height={400}
                alt="Website builder interface"
                className="rounded-2xl shadow-2xl relative z-10 object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        className="w-full py-20 bg-muted/50 px-4 relative"
        ref={featuresRef}
      >
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDYwIDYwIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiIGZpbGwtb3BhY2l0eT0iLjAyIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00bTAtMThjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00bTE4IDBjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00bTAgMThjMC0yLjIxLTEuNzktNC00LTRzLTQgMS43OS00IDQgMS43OSA0IDQgNCA0LTEuNzkgNC00TTE4IDM0YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNG0wLTE4YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNCIvPjwvZz48L2c+PC9zdmc+')] bg-repeat"></div>

        <div className="container mx-auto max-w-6xl relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Powerful Features
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to create professional websites quickly and
              easily.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <div className="feature-item bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-border/50 relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="mb-4 text-primary relative z-10">
                {features[0].icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 relative z-10">
                {features[0].title}
              </h3>
              <p className="text-muted-foreground relative z-10">
                {features[0].description}
              </p>
              <Image
                src="https://images.unsplash.com/photo-1508921340878-ba53e1f016ec?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
                width={300}
                height={200}
                alt="Responsive layouts"
                className="mt-4 rounded-lg object-cover w-full h-40 relative z-10"
              />
            </div>
            <div className="feature-item bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-border/50 relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="mb-4 text-primary relative z-10">
                {features[1].icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 relative z-10">
                {features[1].title}
              </h3>
              <p className="text-muted-foreground relative z-10">
                {features[1].description}
              </p>
              <Image
                src="https://images.unsplash.com/photo-1558655146-d09347e92766?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
                width={300}
                height={200}
                alt="Lightning fast"
                className="mt-4 rounded-lg object-cover w-full h-40 relative z-10"
              />
            </div>
            <div className="feature-item bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-border/50 relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="mb-4 text-primary relative z-10">
                {features[2].icon}
              </div>
              <h3 className="text-xl font-semibold mb-2 relative z-10">
                {features[2].title}
              </h3>
              <p className="text-muted-foreground relative z-10">
                {features[2].description}
              </p>
              <Image
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
                width={300}
                height={200}
                alt="No-code builder"
                className="mt-4 rounded-lg object-cover w-full h-40 relative z-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="w-full py-20 px-4 relative" ref={testimonialsRef}>
        {/* Colorful background elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

        <div className="container mx-auto max-w-6xl relative">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our Users Say
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Join thousands of satisfied customers building with WebCraft.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="testimonial-item bg-card rounded-2xl p-8 shadow-lg border border-border/50 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="flex items-center mb-6 relative z-10">
                  <Image
                    src={
                      index === 0
                        ? "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80"
                        : index === 1
                        ? "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80"
                        : "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80"
                    }
                    alt={testimonial.name}
                    width={50}
                    height={50}
                    className="rounded-full mr-4 border-2 border-primary/20"
                  />
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <div className="relative z-10">
                  <svg
                    className="h-8 w-8 text-primary/20 mb-2"
                    fill="currentColor"
                    viewBox="0 0 32 32"
                  >
                    <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                  </svg>
                  <p className="text-muted-foreground relative z-10">
                    {testimonial.content}
                  </p>
                </div>
                <div className="absolute bottom-0 right-0 h-16 w-16 bg-gradient-to-tl from-primary/10 to-transparent rounded-tl-3xl"></div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button
              asChild
              className="bg-gradient-to-r from-primary to-purple-500 hover:from-primary/90 hover:to-purple-500/90"
            >
              <Link href="/about">
                Learn More About Us <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        className="w-full py-20 px-4 relative overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-purple-500"></div>

        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden">
         <DecorativeElements />
        </div>

        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Ready to Build Your Dream Website?
            </h2>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Join thousands of users creating stunning websites with our
              platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                variant="secondary"
                className="backdrop-blur-sm bg-white/20 text-white border-white/20 hover:bg-white/30"
                asChild
              >
                <Link href="/dashboard">Get Started for Free</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white/40 hover:bg-white/10"
                asChild
              >
                <Link href="/pricing">View Pricing</Link>
              </Button>
            </div>
          </motion.div>

          {/* Floating browser mockup */}
          <motion.div
            className="mt-12 relative mx-auto max-w-2xl px-4 sm:px-6"
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="bg-background rounded-lg shadow-2xl overflow-hidden">
              <div className="h-6 bg-muted/80 flex items-center px-4">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 rounded-full bg-red-500"></div>
                  <div className="w-2 h-2 rounded-full bg-yellow-500"></div>
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                </div>
              </div>
              <Image
                src="https://images.unsplash.com/photo-1517292987719-0369a794ec0f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
                width={800}
                height={450}
                alt="Website builder preview"
                className="w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  );
}
