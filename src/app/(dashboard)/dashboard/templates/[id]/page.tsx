"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  Save,
  Eye,
  Trash2,
  Layout,
  Layers,
  ImageIcon,
  Box,
  Plus,
  Palette,
  Settings,
  Code,
  MoveHorizontal,
  ChevronDown,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function TemplateEditor() {
  const params = useParams();
  const router = useRouter();
  const templateId = params.id as string;
  const [activeTab, setActiveTab] = useState("editor");
  const [isSaving, setIsSaving] = useState(false);
  const [template, setTemplate] = useState<{
    id: string;
    name: string;
    description: string;
    category: string;
    thumbnail: string;
    createdAt: string;
    isCustom: boolean;
    sections: any[];
  } | null>(null);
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
        sections: [
          {
            id: "header",
            type: "header",
            title: "Header",
            content: {
              logo: "WebCraft",
              navigation: [
                { label: "Home", url: "/" },
                { label: "Blog", url: "/blog" },
                { label: "About", url: "/about" },
                { label: "Contact", url: "/contact" },
              ],
            },
          },
          {
            id: "hero",
            type: "hero",
            title: "Hero Section",
            content: {
              heading: "Welcome to My Blog",
              subheading: "A place for thoughts and ideas",
              buttonText: "Read More",
              buttonUrl: "/blog",
              backgroundImage:
                "https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
            },
          },
          {
            id: "featured",
            type: "featured-posts",
            title: "Featured Posts",
            content: {
              heading: "Featured Posts",
              posts: [
                {
                  title: "Getting Started with Web Development",
                  excerpt:
                    "Learn the basics of HTML, CSS, and JavaScript to start your journey.",
                  image:
                    "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                  url: "/blog/getting-started",
                },
                {
                  title: "Design Principles Every Developer Should Know",
                  excerpt:
                    "Understanding basic design principles can make your websites stand out.",
                  image:
                    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                  url: "/blog/design-principles",
                },
                {
                  title: "The Future of Web Development",
                  excerpt:
                    "Exploring upcoming trends and technologies in web development.",
                  image:
                    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
                  url: "/blog/future-web-dev",
                },
              ],
            },
          },
          {
            id: "footer",
            type: "footer",
            title: "Footer",
            content: {
              copyright: "© 2023 My Blog. All rights reserved.",
              socialLinks: [
                { platform: "Twitter", url: "https://twitter.com" },
                { platform: "Facebook", url: "https://facebook.com" },
                { platform: "Instagram", url: "https://instagram.com" },
              ],
            },
          },
        ],
      });
      setIsLoading(false);
    }, 1000);
  }, [templateId]);

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call to save template
    setTimeout(() => {
      setIsSaving(false);
      // Show success message or redirect
    }, 1500);
  };

  const handlePreview = () => {
    router.push(`/dashboard/templates/${templateId}/preview`);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto py-10 px-4 flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
          <p className="text-muted-foreground">Loading template...</p>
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
            <Link href="/dashboard/templates">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Templates
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              {template.name}
            </h1>
            <p className="text-muted-foreground text-sm">
              {template.description}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handlePreview}>
            <Eye className="h-4 w-4 mr-2" />
            Preview
          </Button>
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600"
          >
            {isSaving ? (
              <>
                <svg
                  className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save Template
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-card rounded-lg border border-border p-4 sticky top-6">
            <Tabs defaultValue="sections" className="w-full">
              <TabsList className="w-full mb-4">
                <TabsTrigger value="sections" className="flex-1">
                  <Layers className="h-4 w-4 mr-2" />
                  Sections
                </TabsTrigger>
                <TabsTrigger value="styles" className="flex-1">
                  <Palette className="h-4 w-4 mr-2" />
                  Styles
                </TabsTrigger>
              </TabsList>
              <TabsContent value="sections" className="space-y-4">
                <div className="space-y-2">
                  <h3 className="text-sm font-medium">Template Sections</h3>
                  <div className="space-y-2">
                    {template.sections.map((section) => (
                      <div
                        key={section.id}
                        className="flex items-center justify-between p-2 rounded-md bg-muted/50 hover:bg-muted cursor-pointer"
                      >
                        <div className="flex items-center">
                          {section.type === "header" && (
                            <Layout className="h-4 w-4 mr-2 text-blue-500" />
                          )}
                          {section.type === "hero" && (
                            <ImageIcon className="h-4 w-4 mr-2 text-purple-500" />
                          )}
                          {section.type === "featured-posts" && (
                            <Layers className="h-4 w-4 mr-2 text-green-500" />
                          )}
                          {section.type === "footer" && (
                            <Box className="h-4 w-4 mr-2 text-orange-500" />
                          )}
                          <span className="text-sm">{section.title}</span>
                        </div>
                        <MoveHorizontal className="h-4 w-4 text-muted-foreground" />
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Section
                  </Button>
                </div>
              </TabsContent>
              <TabsContent value="styles" className="space-y-4">
                <div className="space-y-3">
                  <h3 className="text-sm font-medium">Colors</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="primary-color" className="text-xs">
                        Primary
                      </Label>
                      <div className="flex">
                        <div className="w-6 h-6 rounded-l-md bg-blue-500"></div>
                        <Input
                          id="primary-color"
                          value="#3B82F6"
                          className="rounded-l-none h-6 text-xs"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="secondary-color" className="text-xs">
                        Secondary
                      </Label>
                      <div className="flex">
                        <div className="w-6 h-6 rounded-l-md bg-indigo-500"></div>
                        <Input
                          id="secondary-color"
                          value="#6366F1"
                          className="rounded-l-none h-6 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-sm font-medium">Typography</h3>
                  <div className="space-y-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="font-family" className="text-xs">
                        Font Family
                      </Label>
                      <Select defaultValue="inter">
                        <SelectTrigger id="font-family" className="h-8 text-xs">
                          <SelectValue placeholder="Select font" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="inter">Inter</SelectItem>
                          <SelectItem value="roboto">Roboto</SelectItem>
                          <SelectItem value="opensans">Open Sans</SelectItem>
                          <SelectItem value="lato">Lato</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="base-size" className="text-xs">
                        Base Size
                      </Label>
                      <Select defaultValue="16px">
                        <SelectTrigger id="base-size" className="h-8 text-xs">
                          <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="14px">14px</SelectItem>
                          <SelectItem value="16px">16px</SelectItem>
                          <SelectItem value="18px">18px</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h3 className="text-sm font-medium">Spacing</h3>
                  <div className="space-y-1.5">
                    <Label htmlFor="spacing-scale" className="text-xs">
                      Spacing Scale
                    </Label>
                    <Select defaultValue="comfortable">
                      <SelectTrigger id="spacing-scale" className="h-8 text-xs">
                        <SelectValue placeholder="Select spacing" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="compact">Compact</SelectItem>
                        <SelectItem value="comfortable">Comfortable</SelectItem>
                        <SelectItem value="spacious">Spacious</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Main editor area */}
        <div className="lg:col-span-3">
          <Tabs
            defaultValue="editor"
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <div className="flex justify-between items-center mb-4">
              <TabsList>
                <TabsTrigger value="editor">
                  <Layout className="h-4 w-4 mr-2" />
                  Visual Editor
                </TabsTrigger>
                <TabsTrigger value="code">
                  <Code className="h-4 w-4 mr-2" />
                  Code Editor
                </TabsTrigger>
                <TabsTrigger value="settings">
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </TabsTrigger>
              </TabsList>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    Actions
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Eye className="mr-2 h-4 w-4" />
                    <span>Preview</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Save className="mr-2 h-4 w-4" />
                    <span>Save as Draft</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive focus:text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    <span>Delete Template</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <TabsContent
              value="editor"
              className="border rounded-lg min-h-[600px] p-4 relative"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center max-w-md px-4">
                  <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                    <Layout className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-medium mb-2">Visual Editor</h3>
                  <p className="text-muted-foreground mb-6">
                    The visual editor allows you to drag and drop sections, edit
                    content, and customize your template in real-time.
                  </p>
                  <Button className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600">
                    Start Editing
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent
              value="code"
              className="border rounded-lg min-h-[600px] p-4"
            >
              <div className="bg-muted rounded-md p-4 h-[600px] overflow-auto font-mono text-sm">
                <pre className="text-muted-foreground">
                  {`// Template structure
{
  "id": "${template.id}",
  "name": "${template.name}",
  "description": "${template.description}",
  "sections": [
    {
      "id": "header",
      "type": "header",
      "content": {
        "logo": "WebCraft",
        "navigation": [
          { "label": "Home", "url": "/" },
          { "label": "Blog", "url": "/blog" },
          { "label": "About", "url": "/about" },
          { "label": "Contact", "url": "/contact" }
        ]
      }
    },
    {
      "id": "hero",
      "type": "hero",
      "content": {
        "heading": "Welcome to My Blog",
        "subheading": "A place for thoughts and ideas",
        "buttonText": "Read More",
        "buttonUrl": "/blog",
        "backgroundImage": "https://images.unsplash.com/photo-1499750310107-5fef28a66643"
      }
    },
    // Additional sections...
  ]
}`}
                </pre>
              </div>
            </TabsContent>

            <TabsContent value="settings" className="border rounded-lg p-6">
              <div className="max-w-2xl mx-auto space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Template Information</h3>
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="template-name">Template Name</Label>
                      <Input id="template-name" defaultValue={template.name} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="template-description">Description</Label>
                      <Textarea
                        id="template-description"
                        defaultValue={template.description}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="template-category">Category</Label>
                      <Select defaultValue={template.category}>
                        <SelectTrigger id="template-category">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="blog">Blog</SelectItem>
                          <SelectItem value="portfolio">Portfolio</SelectItem>
                          <SelectItem value="ecommerce">E-Commerce</SelectItem>
                          <SelectItem value="landing">Landing Page</SelectItem>
                          <SelectItem value="business">Business</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Template Thumbnail</h3>
                  <div className="flex items-start gap-4">
                    <div className="relative w-32 h-32 rounded-md overflow-hidden border border-border">
                      <Image
                        src={template.thumbnail || "/placeholder.svg"}
                        alt={template.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="space-y-2 flex-1">
                      <Label htmlFor="thumbnail-url">Thumbnail URL</Label>
                      <Input
                        id="thumbnail-url"
                        defaultValue={template.thumbnail}
                      />
                      <p className="text-xs text-muted-foreground">
                        Enter a URL for your template thumbnail or upload an
                        image.
                      </p>
                      <Button variant="outline" size="sm">
                        Upload Image
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Publishing Options</h3>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="make-public"
                        className="rounded border-gray-300"
                        defaultChecked
                      />
                      <Label htmlFor="make-public">
                        Make this template available in the template gallery
                      </Label>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      When enabled, other users will be able to use this
                      template for their websites.
                    </p>
                  </div>
                </div>

                <div className="pt-4 flex justify-end space-x-2">
                  <Button variant="outline">Cancel</Button>
                  <Button className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600">
                    Save Settings
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
