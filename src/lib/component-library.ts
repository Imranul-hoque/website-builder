import type { ComponentData } from "./store";

// Layout Components
export const layoutComponents: ComponentData[] = [
  {
    type: "section",
    label: "Section",
    defaultProps: {
      className: "w-full min-h-[100px]",
      style: {
        padding: "20px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "container",
    label: "Container",
    defaultProps: {
      className: "max-w-screen-lg mx-auto",
      style: {
        padding: "20px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "div",
    label: "Div Block",
    defaultProps: {
      className: "",
      style: {
        padding: "10px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "stack",
    label: "Stack",
    defaultProps: {
      className: "",
      style: {
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "grid",
    label: "Grid",
    defaultProps: {
      className: "",
      style: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "10px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "column",
    label: "Column",
    defaultProps: {
      className: "",
      style: {
        flex: "1",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "card",
    label: "Card",
    defaultProps: {
      className: "",
      style: {
        padding: "20px",
        backgroundColor: "transparent",
      },
    },
  },
];

// Common Components
export const commonComponents: ComponentData[] = [
  {
    type: "heading",
    label: "Heading",
    defaultProps: {
      text: "Heading",
      className: "",
      style: {
        fontSize: "24px",
        fontWeight: "bold",
        marginBottom: "10px",
      },
    },
  },
  {
    type: "paragraph",
    label: "Paragraph",
    defaultProps: {
      text: "This is a paragraph of text. Edit this text to add your own content.",
      className: "",
      style: {
        marginBottom: "10px",
      },
    },
  },
  {
    type: "button",
    label: "Button",
    defaultProps: {
      text: "Button",
      variant: "default",
      size: "default",
      className: "",
      style: {},
    },
  },
  {
    type: "image",
    label: "Image",
    defaultProps: {
      src: "/placeholder.svg?height=200&width=400",
      alt: "Image",
      className: "",
      style: {
        width: "100%",
        height: "auto",
      },
    },
  },
  {
    type: "video",
    label: "Video",
    defaultProps: {
      src: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      type: "youtube", // youtube, vimeo, direct
      title: "Video",
      autoplay: false,
      controls: true,
      muted: false,
      loop: false,
      className: "",
      style: {
        width: "100%",
        aspectRatio: "16/9",
      },
    },
  },
  {
    type: "map",
    label: "Map",
    defaultProps: {
      address: "1600 Amphitheatre Parkway, Mountain View, CA",
      zoom: 14,
      height: 400,
      className: "",
      style: {
        width: "100%",
        height: "400px",
        border: "none",
      },
    },
  },
  {
    type: "link",
    label: "Link",
    defaultProps: {
      text: "Link",
      href: "#",
      className: "",
      style: {
        color: "blue",
      },
    },
  },
  {
    type: "input",
    label: "Input",
    defaultProps: {
      placeholder: "Input",
      className: "",
      style: {},
    },
  },
  {
    type: "textarea",
    label: "Textarea",
    defaultProps: {
      placeholder: "Textarea",
      className: "",
      style: {
        minHeight: "100px",
      },
    },
  },
  {
    type: "checkbox",
    label: "Checkbox",
    defaultProps: {
      label: "Checkbox",
      className: "",
      style: {},
    },
  },
  {
    type: "select",
    label: "Select",
    defaultProps: {
      placeholder: "Select an option",
      className: "",
      style: {},
    },
  },
  {
    type: "search-bar",
    label: "Search Bar",
    defaultProps: {
      placeholder: "Search...",
      buttonText: "Search",
      showButton: true,
      className: "",
      style: {},
    },
  },
];

// Prebuilt Components
export const prebuiltComponents: ComponentData[] = [
  {
    type: "navbar",
    label: "Navbar",
    defaultProps: {
      logo: "Your Logo",
      logoType: "text", // "text" or "image"
      logoImage: "/placeholder.svg?height=40&width=120",
      links: [
        { text: "Home", url: "#" },
        { text: "Features", url: "#" },
        { text: "Pricing", url: "#" },
        { text: "About", url: "#" },
        { text: "Contact", url: "#" },
      ],
      className: "",
      style: {
        padding: "16px 24px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "hero-section",
    label: "Hero Section",
    defaultProps: {
      heading: "Welcome to Our Website",
      subheading: "The best platform for your needs",
      buttonText: "Get Started",
      buttonUrl: "#",
      imageUrl: "/placeholder.svg?height=400&width=600",
      className: "",
      style: {
        padding: "80px 24px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "footer-section",
    label: "Footer Section",
    defaultProps: {
      companyName: "Your Company",
      links: [
        { text: "Privacy Policy", url: "#" },
        { text: "Terms of Service", url: "#" },
        { text: "Contact Us", url: "#" },
      ],
      socialLinks: [
        { platform: "twitter", url: "#" },
        { platform: "facebook", url: "#" },
        { platform: "instagram", url: "#" },
      ],
      className: "",
      style: {
        padding: "40px 24px",
        backgroundColor: "#1a1a1a",
        color: "#ffffff",
      },
    },
  },
  {
    type: "contact-form",
    label: "Contact Form",
    defaultProps: {
      heading: "Contact Us",
      subheading: "We'd love to hear from you",
      fields: [
        {
          type: "text",
          label: "Name",
          placeholder: "Your name",
          required: true,
        },
        {
          type: "email",
          label: "Email",
          placeholder: "Your email",
          required: true,
        },
        {
          type: "text",
          label: "Subject",
          placeholder: "Subject",
          required: false,
        },
        {
          type: "textarea",
          label: "Message",
          placeholder: "Your message",
          required: true,
        },
      ],
      buttonText: "Send Message",
      className: "",
      style: {
        padding: "40px 24px",
        maxWidth: "600px",
        margin: "0 auto",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "chart-section",
    label: "Chart Section",
    defaultProps: {
      heading: "Data Visualization",
      subheading: "Key metrics and statistics",
      chartType: "bar", // bar, line, pie
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
        datasets: [
          {
            label: "Sales",
            data: [65, 59, 80, 81, 56, 55],
            backgroundColor: "#3b82f6",
          },
          {
            label: "Revenue",
            data: [28, 48, 40, 19, 86, 27],
            backgroundColor: "#10b981",
          },
        ],
      },
      className: "",
      style: {
        padding: "40px 24px",
        maxWidth: "800px",
        margin: "0 auto",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "testimonial-section",
    label: "Testimonial Section",
    defaultProps: {
      heading: "What Our Customers Say",
      subheading: "Don't just take our word for it",
      testimonials: [
        {
          quote:
            "This product has completely transformed how we work. The efficiency gains are incredible!",
          author: "Jane Smith",
          role: "CEO, TechCorp",
          avatar: "/placeholder.svg?height=100&width=100",
        },
        {
          quote:
            "I've tried many similar solutions, but this one stands out for its ease of use and powerful features.",
          author: "John Doe",
          role: "Marketing Director, StartupX",
          avatar: "/placeholder.svg?height=100&width=100",
        },
        {
          quote:
            "The customer support is exceptional. Any issues we've had were resolved quickly and professionally.",
          author: "Emily Johnson",
          role: "Operations Manager, BigCo",
          avatar: "/placeholder.svg?height=100&width=100",
        },
      ],
      className: "",
      style: {
        padding: "60px 24px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "pricing-table",
    label: "Pricing Table",
    defaultProps: {
      heading: "Simple, Transparent Pricing",
      subheading: "No contracts. No surprise fees.",
      plans: [
        {
          name: "Basic",
          price: "$9",
          period: "per month",
          description: "Perfect for individuals and small projects",
          features: [
            "1 user",
            "10 projects",
            "5GB storage",
            "Basic support",
            "48-hour response time",
          ],
          buttonText: "Get Started",
          buttonUrl: "#",
          highlighted: false,
        },
        {
          name: "Pro",
          price: "$29",
          period: "per month",
          description: "Ideal for growing teams and businesses",
          features: [
            "5 users",
            "50 projects",
            "50GB storage",
            "Priority support",
            "24-hour response time",
            "Advanced analytics",
          ],
          buttonText: "Get Started",
          buttonUrl: "#",
          highlighted: true,
        },
        {
          name: "Enterprise",
          price: "$99",
          period: "per month",
          description: "For large organizations with complex needs",
          features: [
            "Unlimited users",
            "Unlimited projects",
            "500GB storage",
            "24/7 dedicated support",
            "1-hour response time",
            "Advanced analytics",
            "Custom integrations",
          ],
          buttonText: "Contact Sales",
          buttonUrl: "#",
          highlighted: false,
        },
      ],
      className: "",
      style: {
        padding: "60px 24px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "feature-section",
    label: "Feature Section",
    defaultProps: {
      heading: "Key Features",
      subheading: "Everything you need to succeed",
      layout: "grid", // grid or list
      features: [
        {
          title: "Easy Integration",
          description:
            "Seamlessly integrates with your existing tools and workflows.",
          icon: "zap",
        },
        {
          title: "Powerful Analytics",
          description:
            "Gain insights with comprehensive analytics and reporting.",
          icon: "bar-chart",
        },
        {
          title: "Secure & Reliable",
          description: "Enterprise-grade security to keep your data safe.",
          icon: "shield",
        },
        {
          title: "24/7 Support",
          description: "Our dedicated team is always ready to help.",
          icon: "headphones",
        },
        {
          title: "Cloud Storage",
          description: "Access your files from anywhere, anytime.",
          icon: "cloud",
        },
        {
          title: "Automation",
          description: "Save time with intelligent automation features.",
          icon: "settings",
        },
      ],
      className: "",
      style: {
        padding: "60px 24px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "service-section",
    label: "Service Section",
    defaultProps: {
      heading: "Our Services",
      subheading: "Comprehensive solutions for your business",
      services: [
        {
          title: "Web Development",
          description:
            "Custom websites and web applications built with the latest technologies.",
          icon: "code",
          buttonText: "Learn More",
          buttonUrl: "#",
        },
        {
          title: "Mobile Apps",
          description:
            "Native and cross-platform mobile applications for iOS and Android.",
          icon: "smartphone",
          buttonText: "Learn More",
          buttonUrl: "#",
        },
        {
          title: "UI/UX Design",
          description:
            "User-centered design that enhances user experience and engagement.",
          icon: "layout",
          buttonText: "Learn More",
          buttonUrl: "#",
        },
        {
          title: "Digital Marketing",
          description:
            "Strategic marketing to increase your online presence and drive growth.",
          icon: "trending-up",
          buttonText: "Learn More",
          buttonUrl: "#",
        },
      ],
      className: "",
      style: {
        padding: "60px 24px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "faq-section",
    label: "FAQ Section",
    defaultProps: {
      heading: "Frequently Asked Questions",
      subheading: "Find answers to common questions about our product",
      faqs: [
        {
          question: "How do I get started?",
          answer:
            "Getting started is easy! Simply sign up for an account, and our onboarding process will guide you through the initial setup. If you need any assistance, our support team is available 24/7.",
        },
        {
          question: "What payment methods do you accept?",
          answer:
            "We accept all major credit cards, PayPal, and bank transfers. For enterprise customers, we also offer invoicing options. All payments are processed securely through our payment partners.",
        },
        {
          question: "Can I cancel my subscription anytime?",
          answer:
            "Yes, you can cancel your subscription at any time. There are no long-term contracts or cancellation fees. If you cancel, you'll continue to have access until the end of your billing period.",
        },
        {
          question: "Is there a free trial available?",
          answer:
            "Yes, we offer a 14-day free trial for all our plans. No credit card is required to start your trial. You can upgrade to a paid plan at any time during or after your trial period.",
        },
        {
          question: "How secure is my data?",
          answer:
            "Security is our top priority. We use industry-standard encryption, regular security audits, and follow best practices to ensure your data is safe. We are also compliant with GDPR and other privacy regulations.",
        },
      ],
      className: "",
      style: {
        padding: "60px 24px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "cta-section",
    label: "Call to Action",
    defaultProps: {
      heading: "Ready to Get Started?",
      subheading: "Join thousands of satisfied customers today",
      buttonText: "Sign Up Now",
      buttonUrl: "#",
      secondaryButtonText: "Learn More",
      secondaryButtonUrl: "#",
      backgroundImage: "",
      className: "",
      style: {
        padding: "80px 24px",
        textAlign: "center",
        backgroundColor: "#f8fafc",
      },
    },
  },
  {
    type: "about-us-section",
    label: "About Us Section",
    defaultProps: {
      heading: "About Our Company",
      subheading: "Our story and mission",
      content: `
        <p>Founded in 2023, our company has been at the forefront of innovation in our industry. We believe in creating products that make a difference in people's lives.</p>
        <p>Our mission is to provide cutting-edge solutions that help businesses grow and succeed in the digital age. With a team of dedicated professionals, we're committed to excellence in everything we do.</p>
      `,
      teamHeading: "Meet Our Team",
      teamMembers: [
        {
          name: "Alex Johnson",
          role: "CEO & Founder",
          bio: "With over 15 years of industry experience, Alex leads our company with vision and passion.",
          avatar: "/placeholder.svg?height=150&width=150",
        },
        {
          name: "Sarah Williams",
          role: "CTO",
          bio: "Sarah brings technical expertise and innovation to our product development process.",
          avatar: "/placeholder.svg?height=150&width=150",
        },
        {
          name: "Michael Brown",
          role: "Head of Design",
          bio: "Michael ensures our products are not only functional but also beautiful and user-friendly.",
          avatar: "/placeholder.svg?height=150&width=150",
        },
      ],
      stats: [
        { label: "Years in Business", value: "5+" },
        { label: "Team Members", value: "50+" },
        { label: "Clients Served", value: "1000+" },
        { label: "Countries", value: "20+" },
      ],
      className: "",
      style: {
        padding: "60px 24px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "contact-us-section",
    label: "Contact Us Section",
    defaultProps: {
      heading: "Get in Touch",
      subheading: "We'd love to hear from you",
      contactInfo: {
        address: "123 Business Street, Suite 100, City, Country",
        email: "contact@example.com",
        phone: "+1 (555) 123-4567",
        hours: "Monday - Friday: 9AM - 5PM",
      },
      includeForm: true,
      formFields: [
        {
          type: "text",
          label: "Name",
          placeholder: "Your name",
          required: true,
        },
        {
          type: "email",
          label: "Email",
          placeholder: "Your email",
          required: true,
        },
        {
          type: "text",
          label: "Subject",
          placeholder: "Subject",
          required: false,
        },
        {
          type: "textarea",
          label: "Message",
          placeholder: "Your message",
          required: true,
        },
      ],
      buttonText: "Send Message",
      includeMap: true,
      mapAddress: "1600 Amphitheatre Parkway, Mountain View, CA",
      className: "",
      style: {
        padding: "60px 24px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "team-section",
    label: "Team Section",
    defaultProps: {
      heading: "Our Team",
      subheading: "Meet the people behind our success",
      layout: "grid", // grid or list
      teamMembers: [
        {
          name: "John Smith",
          role: "CEO & Founder",
          bio: "John has over 15 years of experience in the industry and leads our company with vision and passion.",
          avatar: "/placeholder.svg?height=300&width=300",
          socialLinks: [
            { platform: "twitter", url: "#" },
            { platform: "linkedin", url: "#" },
          ],
        },
        {
          name: "Emily Johnson",
          role: "CTO",
          bio: "Emily brings technical expertise and innovation to our product development process.",
          avatar: "/placeholder.svg?height=300&width=300",
          socialLinks: [
            { platform: "twitter", url: "#" },
            { platform: "linkedin", url: "#" },
          ],
        },
        {
          name: "Michael Brown",
          role: "Head of Design",
          bio: "Michael ensures our products are not only functional but also beautiful and user-friendly.",
          avatar: "/placeholder.svg?height=300&width=300",
          socialLinks: [
            { platform: "twitter", url: "#" },
            { platform: "linkedin", url: "#" },
          ],
        },
        {
          name: "Sarah Williams",
          role: "Marketing Director",
          bio: "Sarah develops our marketing strategies and helps us connect with our customers.",
          avatar: "/placeholder.svg?height=300&width=300",
          socialLinks: [
            { platform: "twitter", url: "#" },
            { platform: "linkedin", url: "#" },
          ],
        },
      ],
      className: "",
      style: {
        padding: "60px 24px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "stats-section",
    label: "Stats Section",
    defaultProps: {
      heading: "Our Impact",
      subheading: "Numbers that speak for themselves",
      stats: [
        { label: "Happy Clients", value: "1000+", icon: "users" },
        { label: "Projects Completed", value: "500+", icon: "check-circle" },
        { label: "Team Members", value: "50+", icon: "user" },
        { label: "Countries Served", value: "20+", icon: "globe" },
      ],
      className: "",
      style: {
        padding: "60px 24px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "blog-section",
    label: "Blog Section",
    defaultProps: {
      heading: "Latest Articles",
      subheading: "Stay updated with our latest news and insights",
      posts: [
        {
          title: "10 Tips for Improving Your Website's Performance",
          excerpt:
            "Learn how to optimize your website for better speed and user experience.",
          image: "/placeholder.svg?height=200&width=400",
          date: "May 15, 2023",
          author: "John Smith",
          url: "#",
        },
        {
          title: "The Future of Web Development",
          excerpt:
            "Discover the emerging trends that will shape the future of web development.",
          image: "/placeholder.svg?height=200&width=400",
          date: "April 28, 2023",
          author: "Emily Johnson",
          url: "#",
        },
        {
          title: "How to Create an Effective Marketing Strategy",
          excerpt:
            "A step-by-step guide to developing a marketing strategy that drives results.",
          image: "/placeholder.svg?height=200&width=400",
          date: "April 10, 2023",
          author: "Michael Brown",
          url: "#",
        },
      ],
      buttonText: "View All Articles",
      buttonUrl: "#",
      className: "",
      style: {
        padding: "60px 24px",
        backgroundColor: "transparent",
      },
    },
  },
  {
    type: "gallery-section",
    label: "Gallery Section",
    defaultProps: {
      heading: "Our Portfolio",
      subheading: "Showcasing our best work",
      layout: "grid", // grid or masonry
      images: [
        {
          src: "/placeholder.svg?height=400&width=600",
          alt: "Project 1",
          caption: "Project Name 1",
          category: "Web Design",
        },
        {
          src: "/placeholder.svg?height=400&width=600",
          alt: "Project 2",
          caption: "Project Name 2",
          category: "Mobile App",
        },
        {
          src: "/placeholder.svg?height=400&width=600",
          alt: "Project 3",
          caption: "Project Name 3",
          category: "Branding",
        },
        {
          src: "/placeholder.svg?height=400&width=600",
          alt: "Project 4",
          caption: "Project Name 4",
          category: "Web Design",
        },
        {
          src: "/placeholder.svg?height=400&width=600",
          alt: "Project 5",
          caption: "Project Name 5",
          category: "Mobile App",
        },
        {
          src: "/placeholder.svg?height=400&width=600",
          alt: "Project 6",
          caption: "Project Name 6",
          category: "Branding",
        },
      ],
      showFilters: true,
      filters: ["All", "Web Design", "Mobile App", "Branding"],
      className: "",
      style: {
        padding: "60px 24px",
        backgroundColor: "transparent",
      },
    },
  },
];
