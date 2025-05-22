"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Edit,
  Download,
  Share2,
  Smartphone,
  Tablet,
  Monitor,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function TemplatePreview() {
  const params = useParams();
  const templateId = params.id as string;
  const [viewMode, setViewMode] = useState<"desktop" | "tablet" | "mobile">(
    "desktop"
  );
  const [template, setTemplate] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock data for template
  useEffect(() => {
    // Simulate API call to fetch template data
    setTimeout(() => {
      setTemplate({
        id: templateId,
        name: "Modern Blog",
        description:
          "A clean, modern blog template with featured posts and categories.",
        category: "blog",
        thumbnail:
          "https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
        createdAt: "2023-05-15",
        isCustom: true,
      });
      setIsLoading(false);
    }, 1000);
  }, [templateId]);

  if (isLoading) {
    return (
      <div className="container mx-auto py-10 px-4 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
          <p className="text-muted-foreground">Loading preview...</p>
        </div>
      </div>
    );
  }

  if (!template) {
    return (
      <div className="container mx-auto py-10 px-4">
        <div className="text-center py-12">
          <h3 className="text-lg font-medium mb-2">Template not found</h3>
          <p className="text-muted-foreground mb-6">
            The template you&apos;re looking for doesn&apos;t exist or has been removed.
          </p>
          <Button asChild>
            <Link href="/dashboard/templates">Back to Templates</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-6 px-4 overflow-x-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div className="flex items-center">
          <Button variant="ghost" size="sm" asChild className="mr-4">
            <Link href={`/dashboard/templates/${templateId}`}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Editor
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Preview: {template.name}
            </h1>
            <p className="text-muted-foreground text-sm">
              Viewing how your template will look to users
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <div className="bg-muted rounded-md p-1 flex">
            <Button
              variant={viewMode === "mobile" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("mobile")}
              className="h-8 px-2"
            >
              <Smartphone className="h-4 w-4" />
              <span className="sr-only">Mobile view</span>
            </Button>
            <Button
              variant={viewMode === "tablet" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("tablet")}
              className="h-8 px-2"
            >
              <Tablet className="h-4 w-4" />
              <span className="sr-only">Tablet view</span>
            </Button>
            <Button
              variant={viewMode === "desktop" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("desktop")}
              className="h-8 px-2"
            >
              <Monitor className="h-4 w-4" />
              <span className="sr-only">Desktop view</span>
            </Button>
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href={`/dashboard/templates/${templateId}`}>
              <Edit className="h-4 w-4 mr-2" />
              Edit Template
            </Link>
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button
            size="sm"
            className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600"
          >
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      {/* Preview frame */}
      <div className="bg-muted rounded-lg p-4 flex justify-center">
        <div
          className={`bg-white rounded-md shadow-lg overflow-hidden transition-all duration-300 ${
            viewMode === "mobile"
              ? "w-[375px]"
              : viewMode === "tablet"
              ? "w-[768px]"
              : "w-full max-w-6xl"
          }`}
        >
          <div className="bg-gray-100 h-8 flex items-center px-4 border-b">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="mx-auto text-xs text-gray-500">
              {template.name} -{" "}
              {viewMode.charAt(0).toUpperCase() + viewMode.slice(1)} Preview
            </div>
          </div>
          <div className="h-[calc(80vh-8rem)] overflow-auto">
            {/* Header Section */}
            <header className="bg-white shadow-sm sticky top-0 z-10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                  <div className="flex-shrink-0 flex items-center">
                    <span className="text-xl font-bold text-blue-600">
                      WebCraft
                    </span>
                  </div>
                  <nav
                    className={`${
                      viewMode === "mobile" ? "hidden" : "flex"
                    } space-x-8`}
                  >
                    <a
                      href="#"
                      className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                    >
                      Home
                    </a>
                    <a
                      href="#"
                      className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                    >
                      Blog
                    </a>
                    <a
                      href="#"
                      className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                    >
                      About
                    </a>
                    <a
                      href="#"
                      className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium"
                    >
                      Contact
                    </a>
                  </nav>
                  {viewMode === "mobile" && (
                    <button className="text-gray-500">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 6h16M4 12h16M4 18h16"
                        />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            </header>

            {/* Hero Section */}
            <div className="relative">
              <div className="absolute inset-0">
                <Image
                  src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
                  alt="Hero background"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-blue-700 mix-blend-multiply opacity-60"></div>
              </div>
              <div className="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Welcome to My Blog
                </h1>
                <p className="mt-6 max-w-3xl text-xl text-white">
                  A place for thoughts and ideas
                </p>
                <div className="mt-10">
                  <a
                    href="#"
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-white hover:bg-gray-50"
                  >
                    Read More
                  </a>
                </div>
              </div>
            </div>

            {/* Featured Posts Section */}
            <div className="bg-white py-16 px-4 sm:px-6 lg:py-24 lg:px-8">
              <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                  Featured Posts
                </h2>
                <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {/* Post 1 */}
                  <div className="flex flex-col rounded-lg shadow-lg overflow-hidden">
                    <div className="flex-shrink-0">
                      <Image
                        src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
                        alt="Post thumbnail"
                        width={600}
                        height={300}
                        className="h-48 w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 bg-white p-6 flex flex-col justify-between">
                      <div className="flex-1">
                        <a href="#" className="block">
                          <h3 className="mt-2 text-xl font-semibold text-gray-900">
                            Getting Started with Web Development
                          </h3>
                          <p className="mt-3 text-base text-gray-500">
                            Learn the basics of HTML, CSS, and JavaScript to
                            start your journey.
                          </p>
                        </a>
                      </div>
                      <div className="mt-6">
                        <a
                          href="#"
                          className="text-blue-600 hover:text-blue-500"
                        >
                          Read more →
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Post 2 */}
                  <div className="flex flex-col rounded-lg shadow-lg overflow-hidden">
                    <div className="flex-shrink-0">
                      <Image
                        src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
                        alt="Post thumbnail"
                        width={600}
                        height={300}
                        className="h-48 w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 bg-white p-6 flex flex-col justify-between">
                      <div className="flex-1">
                        <a href="#" className="block">
                          <h3 className="mt-2 text-xl font-semibold text-gray-900">
                            Design Principles Every Developer Should Know
                          </h3>
                          <p className="mt-3 text-base text-gray-500">
                            Understanding basic design principles can make your
                            websites stand out.
                          </p>
                        </a>
                      </div>
                      <div className="mt-6">
                        <a
                          href="#"
                          className="text-blue-600 hover:text-blue-500"
                        >
                          Read more →
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Post 3 */}
                  <div className="flex flex-col rounded-lg shadow-lg overflow-hidden">
                    <div className="flex-shrink-0">
                      <Image
                        src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
                        alt="Post thumbnail"
                        width={600}
                        height={300}
                        className="h-48 w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 bg-white p-6 flex flex-col justify-between">
                      <div className="flex-1">
                        <a href="#" className="block">
                          <h3 className="mt-2 text-xl font-semibold text-gray-900">
                            The Future of Web Development
                          </h3>
                          <p className="mt-3 text-base text-gray-500">
                            Exploring upcoming trends and technologies in web
                            development.
                          </p>
                        </a>
                      </div>
                      <div className="mt-6">
                        <a
                          href="#"
                          className="text-blue-600 hover:text-blue-500"
                        >
                          Read more →
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <footer className="bg-gray-800 text-white">
              <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">WebCraft</h3>
                    <p className="text-gray-300">
                      A place for thoughts and ideas about web development,
                      design, and technology.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                      <li>
                        <a href="#" className="text-gray-300 hover:text-white">
                          Home
                        </a>
                      </li>
                      <li>
                        <a href="#" className="text-gray-300 hover:text-white">
                          Blog
                        </a>
                      </li>
                      <li>
                        <a href="#" className="text-gray-300 hover:text-white">
                          About
                        </a>
                      </li>
                      <li>
                        <a href="#" className="text-gray-300 hover:text-white">
                          Contact
                        </a>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Connect</h3>
                    <div className="flex space-x-4">
                      <a href="#" className="text-gray-300 hover:text-white">
                        <span className="sr-only">Twitter</span>
                        <svg
                          className="h-6 w-6"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                        </svg>
                      </a>
                      <a href="#" className="text-gray-300 hover:text-white">
                        <span className="sr-only">Facebook</span>
                        <svg
                          className="h-6 w-6"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </a>
                      <a href="#" className="text-gray-300 hover:text-white">
                        <span className="sr-only">Instagram</span>
                        <svg
                          className="h-6 w-6"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-700 text-center">
                  <p className="text-gray-300">
                    © 2023 My Blog. All rights reserved.
                  </p>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
}
