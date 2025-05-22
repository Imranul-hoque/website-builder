"use client";

import type React from "react";

import { memo, useCallback, useRef, useState, type MouseEvent } from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  Zap,
  BarChart,
  Shield,
  Headphones,
  Cloud,
  Settings,
  Code,
  Smartphone,
  Layout,
  TrendingUp,
  Users,
  CheckCircle,
  User,
  Globe,
  Menu,
  X,
  type LucideIcon,
} from "lucide-react";
import { DragState, type Component, type ComponentData } from "@/lib/store";
import { useBuilderStore } from "@/lib/store";
import type { DragEvent, JSX } from "react";

interface ComponentRendererProps {
  component: Component;
  isSelected: boolean;
  onSelect: () => void;
  onContextMenu: (e: MouseEvent) => void;
  onAddComponent: (
    component: ComponentData,
    parentId?: string | null
  ) => Component;
  children?: React.ReactNode;
  isDraggable?: boolean;
}

const ComponentRenderer = memo(function ComponentRenderer({
  component,
  isSelected,
  onSelect,
  onContextMenu,
  onAddComponent,
  children,
  isDraggable = false,
}: ComponentRendererProps): JSX.Element {
  const previewMode = useBuilderStore((state) => state.previewMode);
  const viewport = useBuilderStore((state) => state.viewport);
  const [isDragging, setIsDragging] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const componentRef = useRef<HTMLDivElement>(null);

  // Handle drag over for layout components
  const handleDragOver = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      if (isLayoutComponent(component.type)) {
        e.preventDefault();
      }
    },
    [component.type]
  );

  // Handle drop for layout components
  const handleDrop = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      if (isLayoutComponent(component.type)) {
        e.preventDefault();

        // Only process if we have a component being dragged
        if (DragState.isDragging && DragState.currentComponent) {
          onAddComponent(DragState.currentComponent, component.id);
          DragState.reset();
        }
      }
    },
    [component.id, component.type, onAddComponent]
  );

  // Handle drag start
  const handleDragStart = useCallback(
    (e: DragEvent<HTMLDivElement>) => {
      if (!isDraggable || previewMode) return;

      setIsDragging(true);
      DragState.isDragging = true;
      DragState.draggedComponentId = component.id;
      DragState.currentComponent = null;

      // Set drag image
      if (componentRef.current) {
        const rect = componentRef.current.getBoundingClientRect();
        const ghostElement = document.createElement("div");
        ghostElement.style.width = `${rect.width}px`;
        ghostElement.style.height = `${rect.height}px`;
        ghostElement.style.opacity = "0.5";
        ghostElement.style.position = "absolute";
        ghostElement.style.top = "-1000px";
        document.body.appendChild(ghostElement);

        e.dataTransfer.setDragImage(ghostElement, 0, 0);

        setTimeout(() => {
          document.body.removeChild(ghostElement);
        }, 0);
      }

      e.dataTransfer.effectAllowed = "move";
    },
    [component.id, isDraggable, previewMode]
  );

  // Handle drag end
  const handleDragEnd = useCallback(() => {
    setIsDragging(false);
    DragState.reset();
  }, []);

  // Toggle mobile menu
  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  // Check if component is a layout component
  const isLayoutComponent = (type: string): boolean => {
    return [
      "section",
      "container",
      "div",
      "stack",
      "grid",
      "column",
      "card",
    ].includes(type);
  };

  // Get icon component by name
  const getIconByName = (name: string): JSX.Element => {
    const iconMap: Record<string, LucideIcon> = {
      zap: Zap,
      "bar-chart": BarChart,
      shield: Shield,
      headphones: Headphones,
      cloud: Cloud,
      settings: Settings,
      code: Code,
      smartphone: Smartphone,
      layout: Layout,
      "trending-up": TrendingUp,
      users: Users,
      "check-circle": CheckCircle,
      user: User,
      globe: Globe,
    };

    const IconComponent = iconMap[name] || Zap;
    return <IconComponent className="h-6 w-6" />;
  };

  const getSocialIcon = (
    platform: string
  ): React.FC<React.SVGProps<SVGSVGElement>> => {
    switch (platform) {
      case "facebook":
        return Facebook;
      case "twitter":
        return Twitter;
      case "instagram":
        return Instagram;
      default:
        return Twitter; // Default icon if platform is not recognized
    }
  };

  // Render different components based on type
  const renderComponent = (): JSX.Element => {
    switch (component.type) {
      // Layout Components
      case "section":
        return (
          <div
            className={`w-full min-h-[100px] p-4 ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            {children ? (
              children
            ) : (
              <div className="flex items-center justify-center h-full border-2 border-dashed border-border rounded-md">
                <p className="text-sm text-muted-foreground">
                  Drop components here
                </p>
              </div>
            )}
          </div>
        );

      case "container":
        return (
          <div
            className={`max-w-screen-lg mx-auto p-4 ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            {children ? (
              children
            ) : (
              <div className="flex items-center justify-center h-full border-2 border-dashed border-border rounded-md">
                <p className="text-sm text-muted-foreground">
                  Drop components here
                </p>
              </div>
            )}
          </div>
        );

      case "div":
        return (
          <div
            className={`p-4 ${component.props.className || ""}`}
            style={component.props.style || {}}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            {children ? (
              children
            ) : (
              <div className="flex items-center justify-center h-full border-2 border-dashed border-border rounded-md">
                <p className="text-sm text-muted-foreground">
                  Drop components here
                </p>
              </div>
            )}
          </div>
        );

      case "stack":
        return (
          <div
            className={`flex flex-col gap-4 p-4 ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            {children ? (
              children
            ) : (
              <div className="flex items-center justify-center h-full border-2 border-dashed border-border rounded-md">
                <p className="text-sm text-muted-foreground">
                  Drop components here
                </p>
              </div>
            )}
          </div>
        );

      case "grid":
        return (
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            {children ? (
              children
            ) : (
              <>
                <div className="flex items-center justify-center h-24 border-2 border-dashed border-border rounded-md">
                  <p className="text-sm text-muted-foreground">
                    Drop components here
                  </p>
                </div>
                <div className="flex items-center justify-center h-24 border-2 border-dashed border-border rounded-md">
                  <p className="text-sm text-muted-foreground">
                    Drop components here
                  </p>
                </div>
              </>
            )}
          </div>
        );

      case "column":
        return (
          <div
            className={`flex-1 p-4 ${component.props.className || ""}`}
            style={component.props.style || {}}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            {children ? (
              children
            ) : (
              <div className="flex items-center justify-center h-full border-2 border-dashed border-border rounded-md">
                <p className="text-sm text-muted-foreground">
                  Drop components here
                </p>
              </div>
            )}
          </div>
        );

      case "card":
        return (
          <div
            className={`p-4 border rounded-lg shadow ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            {children ? (
              children
            ) : (
              <div className="flex items-center justify-center h-full">
                <p className="text-sm text-muted-foreground">
                  Drop components here
                </p>
              </div>
            )}
          </div>
        );

      // Common Components
      case "heading":
        return (
          <h2
            className={`text-2xl font-bold ${component.props.className || ""}`}
            style={component.props.style || {}}
          >
            {component.props.text || "Heading"}
          </h2>
        );

      case "paragraph":
        return (
          <p
            className={`${component.props.className || ""}`}
            style={component.props.style || {}}
          >
            {component.props.text ||
              "This is a paragraph of text. Edit this text to add your own content."}
          </p>
        );

      case "button":
        return (
          <button
            className={`px-4 py-2 bg-primary text-primary-foreground rounded ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            {component.props.text || "Button"}
          </button>
        );

      case "image":
        return (
          <div className="relative">
            <img
              src={
                component.props.src || "/placeholder.svg?height=200&width=400"
              }
              alt={component.props.alt || "Image"}
              className={`object-cover responsive-image ${
                component.props.className || ""
              }`}
              style={component.props.style || {}}
            />
            {!previewMode && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition-opacity">
                <p className="text-white text-sm">Click to edit image</p>
              </div>
            )}
          </div>
        );

      case "search-bar":
        return (
          <div
            className={`flex w-full max-w-md ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            <input
              type="text"
              placeholder={component.props.placeholder || "Search..."}
              className="flex-1 px-4 py-2 border border-r-0 rounded-l focus:outline-none"
            />
            {component.props.showButton !== false && (
              <button className="px-4 py-2 bg-primary text-primary-foreground rounded-r">
                {component.props.buttonText || "Search"}
              </button>
            )}
          </div>
        );

      case "video":
        const videoUrl =
          component.props.src || "https://www.youtube.com/embed/dQw4w9WgXcQ";
        return (
          <div
            className={`relative ${component.props.className || ""}`}
            style={component.props.style || {}}
          >
            <iframe
              src={videoUrl}
              title={component.props.title || "Video"}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full rounded-md"
              style={{ aspectRatio: "16/9" }}
            />
            {!previewMode && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition-opacity">
                <p className="text-white text-sm">Click to edit video</p>
              </div>
            )}
          </div>
        );

      case "map":
        const mapUrl = `https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(
          component.props.address ||
            "1600 Amphitheatre Parkway, Mountain View, CA"
        )}`;
        return (
          <div className={`relative ${component.props.className || ""}`}>
            <iframe
              src={mapUrl}
              width="100%"
              height={component.props.height || 400}
              style={component.props.style || {}}
              frameBorder="0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`Map of ${component.props.address}`}
              className="rounded-md"
            />
            {!previewMode && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 hover:opacity-100 transition-opacity">
                <p className="text-white text-sm">Click to edit map</p>
              </div>
            )}
          </div>
        );

      case "link":
        return (
          <a
            href={component.props.href || "#"}
            className={`text-primary hover:underline ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            {component.props.text || "Link"}
          </a>
        );

      case "input":
        return (
          <input
            type="text"
            placeholder={component.props.placeholder || "Input"}
            className={`px-3 py-2 border rounded w-full ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          />
        );

      case "textarea":
        return (
          <textarea
            placeholder={component.props.placeholder || "Textarea"}
            className={`px-3 py-2 border rounded w-full ${
              component.props.className || ""
            }`}
            style={{ minHeight: "100px", ...(component.props.style || {}) }}
          />
        );

      case "checkbox":
        return (
          <div className="flex items-center space-x-2">
            <input type="checkbox" id={`checkbox-${component.id}`} />
            <label
              htmlFor={`checkbox-${component.id}`}
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              {component.props.label || "Checkbox"}
            </label>
          </div>
        );

      case "select":
        return (
          <select
            className={`px-3 py-2 border rounded w-full ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            <option value="" disabled selected>
              {component.props.placeholder || "Select an option"}
            </option>
            <option value="option1">Option 1</option>
            <option value="option2">Option 2</option>
            <option value="option3">Option 3</option>
          </select>
        );

      // Prebuilt Components
      case "navbar":
        return (
          <nav
            className={`w-full ${component.props.className || ""}`}
            style={{ padding: "16px 24px", ...(component.props.style || {}) }}
          >
            <div className="container mx-auto">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  {component.props.logoType === "image" ? (
                    <img
                      src={
                        component.props.logoImage ||
                        "/placeholder.svg?height=40&width=120"
                      }
                      alt="Logo"
                      className="h-8 md:h-10 w-auto"
                    />
                  ) : (
                    <div className="text-xl font-bold">
                      {component.props.logo || "Your Logo"}
                    </div>
                  )}
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center space-x-6">
                  {(component.props.links || []).map(
                    (link: any, index: number) => (
                      <a
                        key={index}
                        href={link.url || "#"}
                        className="text-foreground hover:text-primary transition-colors"
                      >
                        {link.text}
                      </a>
                    )
                  )}
                </div>

                {/* Mobile Navigation Toggle */}
                <div className="md:hidden">
                  <button
                    onClick={toggleMobileMenu}
                    className="p-2 focus:outline-none"
                    aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                  >
                    {mobileMenuOpen ? (
                      <X className="h-6 w-6" />
                    ) : (
                      <Menu className="h-6 w-6" />
                    )}
                  </button>
                </div>
              </div>

              {/* Mobile Navigation Menu */}
              {mobileMenuOpen && (
                <div className="md:hidden mt-4 py-4 border-t">
                  <div className="flex flex-col space-y-4">
                    {(component.props.links || []).map(
                      (link: any, index: number) => (
                        <a
                          key={index}
                          href={link.url || "#"}
                          className="text-foreground hover:text-primary transition-colors"
                        >
                          {link.text}
                        </a>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </nav>
        );

      case "hero-section":
        return (
          <div
            className={`w-full py-responsive px-responsive ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            <div className="container mx-auto">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="flex-1 space-y-4 text-center md:text-left">
                  <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                    {component.props.heading || "Welcome to Our Website"}
                  </h1>
                  <p className="text-lg md:text-xl text-muted-foreground">
                    {component.props.subheading ||
                      "The best platform for your needs"}
                  </p>
                  <div className="flex justify-center md:justify-start">
                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded">
                      {component.props.buttonText || "Get Started"}
                    </button>
                  </div>
                </div>
                <div className="flex-1 w-full mt-8 md:mt-0">
                  <img
                    src={
                      component.props.imageUrl ||
                      "/placeholder.svg?height=400&width=600"
                    }
                    alt="Hero"
                    className="rounded-lg object-cover w-full h-auto shadow-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case "footer-section":
        return (
          <footer
            className={`w-full ${component.props.className || ""}`}
            style={{
              padding: "40px 24px",
              backgroundColor: "#1a1a1a",
              color: "#ffffff",
              ...(component.props.style || {}),
            }}
          >
            <div className="container mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center sm:text-left">
                  <h3 className="text-lg font-semibold mb-4">
                    {component.props.companyName || "Your Company"}
                  </h3>
                  <p className="text-muted-foreground">
                    Providing reliable tech solutions since 2023.
                  </p>
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-lg font-semibold mb-4">Links</h3>
                  <ul className="space-y-2">
                    {(component.props.links || []).map(
                      (link: any, index: number) => (
                        <li key={index}>
                          <a
                            href={link.url || "#"}
                            className="text-muted-foreground hover:text-foreground"
                          >
                            {link.text}
                          </a>
                        </li>
                      )
                    )}
                  </ul>
                </div>
                <div className="text-center sm:text-left">
                  <h3 className="text-lg font-semibold mb-4">Social</h3>
                  <div className="flex space-x-4 justify-center sm:justify-start">
                    {(component.props.socialLinks || []).map(
                      (link: any, index: number) => {
                        const SocialIcon = getSocialIcon(link.platform);
                        return (
                          <a
                            key={index}
                            href={link.url || "#"}
                            className="text-muted-foreground hover:text-foreground"
                          >
                            <SocialIcon className="h-5 w-5" />
                            <span className="sr-only">{link.platform}</span>
                          </a>
                        );
                      }
                    )}
                  </div>
                </div>
              </div>
              <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
                <p>
                  © {new Date().getFullYear()}{" "}
                  {component.props.companyName || "Your Company"}. All rights
                  reserved.
                </p>
              </div>
            </div>
          </footer>
        );

      case "contact-form":
        return (
          <div
            className={`w-full py-responsive px-responsive ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            <div className="container mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl md:text-3xl font-bold">
                  {component.props.heading || "Contact Us"}
                </h2>
                <p className="text-muted-foreground mt-2">
                  {component.props.subheading || "We'd love to hear from you"}
                </p>
              </div>
              <div className="space-y-6 max-w-md mx-auto">
                {(component.props.fields || []).map(
                  (field: any, index: number) => (
                    <div key={index} className="space-y-2">
                      <label
                        htmlFor={`field-${index}`}
                        className="text-sm font-medium"
                      >
                        {field.label}
                      </label>
                      {field.type === "textarea" ? (
                        <textarea
                          id={`field-${index}`}
                          placeholder={field.placeholder}
                          required={field.required}
                          className="px-3 py-2 border rounded w-full"
                        />
                      ) : (
                        <input
                          id={`field-${index}`}
                          type={field.type}
                          placeholder={field.placeholder}
                          required={field.required}
                          className="px-3 py-2 border rounded w-full"
                        />
                      )}
                    </div>
                  )
                )}
                <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded">
                  {component.props.buttonText || "Send Message"}
                </button>
              </div>
            </div>
          </div>
        );

      case "chart-section":
        return (
          <div
            className={`w-full py-responsive px-responsive ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            <div className="container mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold">
                  {component.props.heading || "Data Visualization"}
                </h2>
                <p className="text-muted-foreground mt-2">
                  {component.props.subheading || "Key metrics and statistics"}
                </p>
              </div>
              <div className="bg-card p-6 rounded-lg border border-border max-w-screen-lg mx-auto">
                <div className="h-[300px] flex items-center justify-center">
                  {/* Chart placeholder */}
                  <div className="w-full h-full flex flex-col">
                    <div className="flex justify-between mb-2 overflow-x-auto">
                      {(component.props.data?.labels || []).map(
                        (label: string, index: number) => (
                          <div
                            key={index}
                            className="text-xs text-muted-foreground whitespace-nowrap px-1"
                          >
                            {label}
                          </div>
                        )
                      )}
                    </div>
                    <div className="flex-1 relative">
                      {(component.props.data?.datasets || []).map(
                        (dataset: any, datasetIndex: number) => (
                          <div
                            key={datasetIndex}
                            className="absolute bottom-0 left-0 right-0 flex justify-between h-full"
                          >
                            {dataset.data.map(
                              (value: number, index: number) => {
                                const height = `${(value / 100) * 100}%`;
                                return (
                                  <div
                                    key={index}
                                    className="flex-1 flex flex-col justify-end px-1"
                                  >
                                    <div
                                      style={{
                                        height,
                                        backgroundColor:
                                          dataset.backgroundColor || "#3b82f6",
                                      }}
                                      className="rounded-t-sm"
                                    ></div>
                                  </div>
                                );
                              }
                            )}
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case "testimonial-section":
        return (
          <div
            className={`w-full py-responsive px-responsive ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            <div className="container mx-auto">
              <div className="text-center mb-8 md:mb-12">
                <h2 className="text-2xl md:text-3xl font-bold">
                  {component.props.heading || "What Our Customers Say"}
                </h2>
                <p className="text-muted-foreground mt-2">
                  {component.props.subheading ||
                    "Don't just take our word for it"}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(component.props.testimonials || []).map(
                  (testimonial: any, index: number) => (
                    <div
                      key={index}
                      className="bg-card p-6 rounded-lg border border-border transition-all duration-300 hover:shadow-md"
                    >
                      <blockquote className="text-lg mb-6">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="flex items-center">
                        <div className="h-12 w-12 rounded-full overflow-hidden mr-4">
                          <img
                            src={
                              testimonial.avatar ||
                              "/placeholder.svg?height=100&width=100"
                            }
                            alt={testimonial.author}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <div>
                          <div className="font-semibold">
                            {testimonial.author}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {testimonial.role}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        );

      case "pricing-table":
        return (
          <div
            className={`w-full py-responsive px-responsive ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            <div className="container mx-auto">
              <div className="text-center mb-8 md:mb-12">
                <h2 className="text-2xl md:text-3xl font-bold">
                  {component.props.heading || "Simple, Transparent Pricing"}
                </h2>
                <p className="text-muted-foreground mt-2">
                  {component.props.subheading ||
                    "No contracts. No surprise fees."}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {(component.props.plans || []).map(
                  (plan: any, index: number) => (
                    <div
                      key={index}
                      className={`bg-card rounded-lg border ${
                        plan.highlighted
                          ? "border-primary shadow-lg md:scale-105 relative z-10"
                          : "border-border"
                      } overflow-hidden transition-all duration-300 hover:shadow-md flex flex-col mb-6 md:mb-0`}
                    >
                      <div className="p-6">
                        <h3 className="text-xl font-bold">{plan.name}</h3>
                        <div className="mt-4 flex items-baseline">
                          <span className="text-3xl font-extrabold">
                            {plan.price}
                          </span>
                          <span className="ml-1 text-sm text-muted-foreground">
                            {plan.period}
                          </span>
                        </div>
                        <p className="mt-2 text-muted-foreground">
                          {plan.description}
                        </p>
                      </div>
                      <div className="px-6 pb-6 flex-1">
                        <ul className="mt-6 space-y-4">
                          {plan.features.map(
                            (feature: string, featureIndex: number) => (
                              <li key={featureIndex} className="flex">
                                <svg
                                  className="h-5 w-5 text-green-500 mr-2 flex-shrink-0"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M5 13l4 4L19 7"
                                  />
                                </svg>
                                <span>{feature}</span>
                              </li>
                            )
                          )}
                        </ul>
                        <button
                          className={`mt-8 w-full px-4 py-2 rounded ${
                            plan.highlighted
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-secondary-foreground"
                          }`}
                        >
                          {plan.buttonText || "Get Started"}
                        </button>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        );

      case "feature-section":
        return (
          <div
            className={`w-full py-responsive px-responsive ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            <div className="container mx-auto">
              <div className="text-center mb-8 md:mb-12">
                <h2 className="text-2xl md:text-3xl font-bold">
                  {component.props.heading || "Key Features"}
                </h2>
                <p className="text-muted-foreground mt-2">
                  {component.props.subheading ||
                    "Everything you need to succeed"}
                </p>
              </div>
              <div
                className={`grid grid-cols-1 ${
                  component.props.layout === "grid"
                    ? "sm:grid-cols-2 md:grid-cols-3"
                    : "md:grid-cols-2"
                } gap-6 md:gap-8`}
              >
                {(component.props.features || []).map(
                  (feature: any, index: number) => (
                    <div
                      key={index}
                      className={`${
                        component.props.layout === "grid"
                          ? "flex flex-col items-center text-center"
                          : "flex flex-row items-start text-left"
                      } p-4 md:p-6 bg-card rounded-lg border border-border transition-all duration-300 hover:shadow-md`}
                    >
                      <div
                        className={`${
                          component.props.layout === "grid"
                            ? "h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4"
                            : "h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mr-4 flex-shrink-0"
                        }`}
                      >
                        {getIconByName(feature.icon)}
                      </div>
                      <div
                        className={
                          component.props.layout === "grid" ? "" : "flex-1"
                        }
                      >
                        <h3 className="text-lg md:text-xl font-bold mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        );

      case "service-section":
        return (
          <div
            className={`w-full py-responsive px-responsive ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            <div className="container mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-2xl md:text-3xl font-bold">
                  {component.props.heading || "Our Services"}
                </h2>
                <p className="text-muted-foreground mt-2">
                  {component.props.subheading ||
                    "Comprehensive solutions for your business"}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                {(component.props.services || []).map(
                  (service: any, index: number) => (
                    <div
                      key={index}
                      className="bg-card p-6 rounded-lg border border-border transition-all duration-300 hover:shadow-md"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 sm:mb-0 sm:mr-4 mx-auto sm:mx-0">
                          {getIconByName(service.icon)}
                        </div>
                        <div className="flex-1 text-center sm:text-left">
                          <h3 className="text-xl font-bold mb-2">
                            {service.title}
                          </h3>
                          <p className="text-muted-foreground mb-4">
                            {service.description}
                          </p>
                          <button className="px-4 py-2 bg-secondary text-secondary-foreground rounded">
                            {service.buttonText || "Learn More"}
                          </button>
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        );

      case "faq-section":
        return (
          <div
            className={`w-full py-responsive px-responsive ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            <div className="container mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-2xl md:text-3xl font-bold">
                  {component.props.heading || "Frequently Asked Questions"}
                </h2>
                <p className="text-muted-foreground mt-2">
                  {component.props.subheading ||
                    "Find answers to common questions about our product"}
                </p>
              </div>
              <div className="max-w-screen-md mx-auto">
                <div className="space-y-4">
                  {(component.props.faqs || []).map(
                    (faq: any, index: number) => (
                      <div
                        key={index}
                        className="border border-border rounded-lg overflow-hidden"
                      >
                        <details className="group">
                          <summary className="flex justify-between items-center font-medium cursor-pointer p-4">
                            <span>{faq.question}</span>
                            <span className="transition group-open:rotate-180">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.5}
                                stroke="currentColor"
                                className="w-6 h-6"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                                />
                              </svg>
                            </span>
                          </summary>
                          <div className="p-4 pt-0 text-muted-foreground">
                            {faq.answer}
                          </div>
                        </details>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      case "cta-section":
        return (
          <div
            className={`w-full py-responsive px-responsive ${
              component.props.className || ""
            }`}
            style={{
              ...component.props.style,
              backgroundImage: component.props.backgroundImage
                ? `url(${component.props.backgroundImage})`
                : "none",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="container mx-auto">
              <div className="max-w-screen-md mx-auto text-center">
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
                  {component.props.heading || "Ready to Get Started?"}
                </h2>
                <p className="text-lg md:text-xl text-muted-foreground mb-8">
                  {component.props.subheading ||
                    "Join thousands of satisfied customers today"}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium">
                    {component.props.buttonText || "Sign Up Now"}
                  </button>
                  {component.props.secondaryButtonText && (
                    <button className="px-6 py-3 bg-secondary text-secondary-foreground rounded-md font-medium">
                      {component.props.secondaryButtonText}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      case "about-us-section":
        return (
          <div
            className={`w-full py-responsive px-responsive ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            <div className="container mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold">
                  {component.props.heading || "About Our Company"}
                </h2>
                <p className="text-muted-foreground mt-2">
                  {component.props.subheading || "Our story and mission"}
                </p>
              </div>

              <div
                className="prose prose-lg max-w-none mb-12"
                dangerouslySetInnerHTML={{
                  __html:
                    component.props.content ||
                    `
                <p>Founded in 2023, our company has been at the forefront of innovation in our industry. We believe in creating products that make a difference in people's lives.</p>
                <p>Our mission is to provide cutting-edge solutions that help businesses grow and succeed in the digital age. With a team of dedicated professionals, we're committed to excellence in everything we do.</p>
              `,
                }}
              />

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                {(component.props.stats || []).map(
                  (stat: any, index: number) => (
                    <div
                      key={index}
                      className="text-center p-4 bg-card rounded-lg border border-border"
                    >
                      <div className="text-3xl font-bold text-primary">
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  )
                )}
              </div>

              <div className="mt-16">
                <h3 className="text-2xl font-bold text-center mb-8">
                  {component.props.teamHeading || "Meet Our Team"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {(component.props.teamMembers || []).map(
                    (member: any, index: number) => (
                      <div key={index} className="text-center">
                        <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4">
                          <img
                            src={
                              member.avatar ||
                              "/placeholder.svg?height=150&width=150"
                            }
                            alt={member.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <h4 className="text-xl font-semibold">{member.name}</h4>
                        <p className="text-primary">{member.role}</p>
                        <p className="mt-2 text-muted-foreground">
                          {member.bio}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        );

      case "contact-us-section":
        return (
          <div
            className={`w-full py-responsive px-responsive ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            <div className="container mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold">
                  {component.props.heading || "Get in Touch"}
                </h2>
                <p className="text-muted-foreground mt-2">
                  {component.props.subheading || "We'd love to hear from you"}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <div className="bg-card p-6 rounded-lg border border-border">
                    <h3 className="text-xl font-semibold mb-4">
                      Contact Information
                    </h3>
                    <div className="space-y-4">
                      <div className="flex items-start">
                        <svg
                          className="h-6 w-6 text-primary mr-3 mt-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                        <div>
                          <p className="font-medium">Address</p>
                          <p className="text-muted-foreground">
                            {component.props.contactInfo?.address ||
                              "123 Business Street, Suite 100, City, Country"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <svg
                          className="h-6 w-6 text-primary mr-3 mt-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                        <div>
                          <p className="font-medium">Email</p>
                          <p className="text-muted-foreground">
                            {component.props.contactInfo?.email ||
                              "contact@example.com"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <svg
                          className="h-6 w-6 text-primary mr-3 mt-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                        <div>
                          <p className="font-medium">Phone</p>
                          <p className="text-muted-foreground">
                            {component.props.contactInfo?.phone ||
                              "+1 (555) 123-4567"}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start">
                        <svg
                          className="h-6 w-6 text-primary mr-3 mt-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <div>
                          <p className="font-medium">Business Hours</p>
                          <p className="text-muted-foreground">
                            {component.props.contactInfo?.hours ||
                              "Monday - Friday: 9AM - 5PM"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {component.props.includeMap && (
                    <div className="mt-6 h-64 rounded-lg overflow-hidden border border-border">
                      <iframe
                        src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(
                          component.props.mapAddress ||
                            "1600 Amphitheatre Parkway, Mountain View, CA"
                        )}`}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Map"
                      />
                    </div>
                  )}
                </div>

                {component.props.includeForm && (
                  <div className="bg-card p-6 rounded-lg border border-border">
                    <h3 className="text-xl font-semibold mb-4">
                      Send us a message
                    </h3>
                    <div className="space-y-4">
                      {(component.props.formFields || []).map(
                        (field: any, index: number) => (
                          <div key={index}>
                            <label
                              htmlFor={`field-${index}`}
                              className="block text-sm font-medium mb-1"
                            >
                              {field.label}{" "}
                              {field.required && (
                                <span className="text-red-500">*</span>
                              )}
                            </label>
                            {field.type === "textarea" ? (
                              <textarea
                                id={`field-${index}`}
                                placeholder={field.placeholder}
                                required={field.required}
                                rows={4}
                                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                              />
                            ) : (
                              <input
                                id={`field-${index}`}
                                type={field.type}
                                placeholder={field.placeholder}
                                required={field.required}
                                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                              />
                            )}
                          </div>
                        )
                      )}
                      <button className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 transition-colors">
                        {component.props.buttonText || "Send Message"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case "team-section":
        return (
          <div
            className={`w-full py-responsive px-responsive ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            <div className="container mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold">
                  {component.props.heading || "Our Team"}
                </h2>
                <p className="text-muted-foreground mt-2">
                  {component.props.subheading ||
                    "Meet the people behind our success"}
                </p>
              </div>

              <div
                className={`grid grid-cols-1 ${
                  component.props.layout === "grid"
                    ? "sm:grid-cols-2 lg:grid-cols-4"
                    : "md:grid-cols-2"
                } gap-8`}
              >
                {(component.props.teamMembers || []).map(
                  (member: any, index: number) => (
                    <div
                      key={index}
                      className={`${
                        component.props.layout === "grid" ? "text-center" : ""
                      }`}
                    >
                      <div
                        className={`${
                          component.props.layout === "grid"
                            ? "mx-auto"
                            : "float-left mr-4"
                        } mb-4 overflow-hidden ${
                          component.props.layout === "grid"
                            ? "w-40 h-40 rounded-full"
                            : "w-24 h-24 rounded-lg"
                        }`}
                      >
                        <img
                          src={
                            member.avatar ||
                            "/placeholder.svg?height=300&width=300"
                          }
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold">{member.name}</h3>
                        <p className="text-primary">{member.role}</p>
                        <p className="mt-2 text-muted-foreground">
                          {member.bio}
                        </p>

                        {member.socialLinks &&
                          member.socialLinks.length > 0 && (
                            <div
                              className={`mt-3 flex ${
                                component.props.layout === "grid"
                                  ? "justify-center"
                                  : ""
                              } space-x-3`}
                            >
                              {member.socialLinks.map(
                                (link: any, linkIndex: number) => {
                                  const SocialIcon = getSocialIcon(
                                    link.platform
                                  );
                                  return (
                                    <a
                                      key={linkIndex}
                                      href={link.url || "#"}
                                      className="text-muted-foreground hover:text-primary transition-colors"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      <SocialIcon className="h-5 w-5" />
                                    </a>
                                  );
                                }
                              )}
                            </div>
                          )}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        );

      case "stats-section":
        return (
          <div
            className={`w-full py-responsive px-responsive ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            <div className="container mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold">
                  {component.props.heading || "Our Impact"}
                </h2>
                <p className="text-muted-foreground mt-2">
                  {component.props.subheading ||
                    "Numbers that speak for themselves"}
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {(component.props.stats || []).map(
                  (stat: any, index: number) => (
                    <div
                      key={index}
                      className="text-center p-6 bg-card rounded-lg border border-border"
                    >
                      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary mb-4">
                        {getIconByName(stat.icon || "users")}
                      </div>
                      <div className="text-3xl font-bold">{stat.value}</div>
                      <div className="text-sm text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        );

      case "blog-section":
        return (
          <div
            className={`w-full py-responsive px-responsive ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            <div className="container mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold">
                  {component.props.heading || "Latest Articles"}
                </h2>
                <p className="text-muted-foreground mt-2">
                  {component.props.subheading ||
                    "Stay updated with our latest news and insights"}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {(component.props.posts || []).map(
                  (post: any, index: number) => (
                    <div
                      key={index}
                      className="bg-card rounded-lg border border-border overflow-hidden"
                    >
                      <img
                        src={
                          post.image || "/placeholder.svg?height=200&width=400"
                        }
                        alt={post.title}
                        className="w-full h-48 object-cover"
                      />
                      <div className="p-6">
                        <div className="flex items-center text-sm text-muted-foreground mb-2">
                          <span>{post.date}</span>
                          <span className="mx-2">•</span>
                          <span>{post.author}</span>
                        </div>
                        <h3 className="text-xl font-semibold mb-2">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground mb-4">
                          {post.excerpt}
                        </p>
                        <a
                          href={post.url || "#"}
                          className="text-primary hover:underline font-medium inline-flex items-center"
                        >
                          Read More
                          <svg
                            className="ml-1 w-4 h-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  )
                )}
              </div>

              {component.props.buttonText && (
                <div className="text-center mt-10">
                  <a
                    href={component.props.buttonUrl || "#"}
                    className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                  >
                    {component.props.buttonText}
                  </a>
                </div>
              )}
            </div>
          </div>
        );

      case "gallery-section":
        return (
          <div
            className={`w-full py-responsive px-responsive ${
              component.props.className || ""
            }`}
            style={component.props.style || {}}
          >
            <div className="container mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold">
                  {component.props.heading || "Our Portfolio"}
                </h2>
                <p className="text-muted-foreground mt-2">
                  {component.props.subheading || "Showcasing our best work"}
                </p>
              </div>

              {component.props.showFilters && (
                <div className="flex flex-wrap justify-center gap-2 mb-8">
                  {(
                    component.props.filters || [
                      "All",
                      "Web Design",
                      "Mobile App",
                      "Branding",
                    ]
                  ).map((filter: string, index: number) => (
                    <button
                      key={index}
                      className={`px-4 py-2 rounded-full ${
                        index === 0
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              )}

              <div
                className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 ${
                  component.props.layout === "masonry" ? "auto-rows-auto" : ""
                }`}
              >
                {(component.props.images || []).map(
                  (image: any, index: number) => (
                    <div
                      key={index}
                      className={`group relative overflow-hidden rounded-lg border border-border ${
                        component.props.layout === "masonry" && index % 3 === 1
                          ? "row-span-2"
                          : ""
                      }`}
                    >
                      <img
                        src={
                          image.src || "/placeholder.svg?height=400&width=600"
                        }
                        alt={image.alt || `Project ${index + 1}`}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                        <p className="text-white text-sm">{image.category}</p>
                        <h3 className="text-white text-xl font-semibold">
                          {image.caption}
                        </h3>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        );

      default:
        return <div>Unknown component type: {component.type}</div>;
    }
  };

  const handleClick = useCallback(
    (e: MouseEvent) => {
      if (previewMode) return;
      e.stopPropagation();
      onSelect();
    },
    [onSelect, previewMode]
  );

  const handleContextMenuEvent = useCallback(
    (e: MouseEvent) => {
      if (previewMode) return;
      e.preventDefault();
      onContextMenu(e);
    },
    [onContextMenu, previewMode]
  );

  return (
    <div
      ref={componentRef}
      id={component.id}
      className={`relative group ${
        isSelected && !previewMode ? "outline outline-2 outline-primary" : ""
      } ${isDragging ? "opacity-50" : ""}`}
      onClick={handleClick}
      onContextMenu={handleContextMenuEvent}
      draggable={isDraggable && !previewMode}
      onDragStart={(e: DragEvent<HTMLDivElement>) => handleDragStart(e)}
      onDragEnd={handleDragEnd}
    >
      {renderComponent()}
      {!previewMode && (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-1 rounded z-10 opacity-0 group-hover:opacity-100 transition-opacity">
            {component.type}
          </div>
          {isDraggable && (
            <div className="absolute top-2 right-2 bg-primary text-white text-xs p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-move pointer-events-auto">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="5" r="1" />
                <circle cx="9" cy="12" r="1" />
                <circle cx="9" cy="19" r="1" />
                <circle cx="15" cy="5" r="1" />
                <circle cx="15" cy="12" r="1" />
                <circle cx="15" cy="19" r="1" />
              </svg>
            </div>
          )}
        </div>
      )}
    </div>
  );
});

ComponentRenderer.displayName = "ComponentRenderer";

export { ComponentRenderer };
