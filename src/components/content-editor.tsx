"use client";

import {
  useState,
  useEffect,
  memo,
  useCallback,
  type ChangeEvent,
  JSX,
} from "react";
import { Hash, Plus, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ColorPicker } from "./color-picker";
import type { Component } from "@/lib/store";
import Image from "next/image";
import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

interface ContentEditorProps {
  component: Component;
  onUpdateComponent: (component: Component) => void;
}

const ContentEditor = memo(function ContentEditor({
  component,
  onUpdateComponent,
}: ContentEditorProps): JSX.Element {

  const trpc = useTRPC();
  const params = useParams();
  const { data } = useQuery(trpc.page.getAll.queryOptions({ websiteId : params.websiteId as string }))

  const [localComponent, setLocalComponent] = useState<Component>(component);

  // Update local component when selected component changes
  useEffect(() => {
    setLocalComponent(component);
  }, [component]);

  // Update component props
  const updateProps = useCallback(
    (key: string, value: any) => {
      const updatedProps = {
        ...localComponent.props,
        [key]: value,
      };

      const updatedComponent = {
        ...localComponent,
        props: updatedProps,
      };

      setLocalComponent(updatedComponent);
      onUpdateComponent(updatedComponent);
    },
    [localComponent, onUpdateComponent]
  );

  // Render different editors based on component type
  const renderEditor = () => {
    switch (component.type) {
      case "image":
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Image Source URL</Label>
              <Input
                value={localComponent.props.src || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("src", e.target.value)
                }
                placeholder="Enter image URL or path"
              />
            </div>

            <div className="space-y-2">
              <Label>Alt Text</Label>
              <Input
                value={localComponent.props.alt || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("alt", e.target.value)
                }
                placeholder="Describe the image for accessibility"
              />
            </div>

            <div className="p-4 border rounded-md">
              <h4 className="text-sm font-medium mb-2">Preview</h4>
              <div className="bg-muted/30 rounded-md overflow-hidden">
                <img
                  src={
                    localComponent.props.src ||
                    "/placeholder.svg?height=200&width=400"
                  }
                  alt={localComponent.props.alt || "Image preview"}
                  className="w-full h-auto object-cover"
                  style={{ maxHeight: "200px" }}
                />
              </div>
            </div>
          </div>
        );

      case "video":
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Video Type</Label>
              <Select
                value={localComponent.props.type || "youtube"}
                onValueChange={(value) => updateProps("type", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select video type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="youtube">YouTube</SelectItem>
                  <SelectItem value="vimeo">Vimeo</SelectItem>
                  <SelectItem value="direct">Direct URL</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Video Source URL</Label>
              <Input
                value={localComponent.props.src || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("src", e.target.value)
                }
                placeholder={
                  localComponent.props.type === "youtube"
                    ? "Enter YouTube URL or embed code"
                    : localComponent.props.type === "vimeo"
                    ? "Enter Vimeo URL or embed code"
                    : "Enter direct video URL"
                }
              />
              <p className="text-xs text-muted-foreground mt-1">
                {localComponent.props.type === "youtube"
                  ? "Example: https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                  : localComponent.props.type === "vimeo"
                  ? "Example: https://vimeo.com/123456789"
                  : "Example: https://example.com/video.mp4"}
              </p>
            </div>

            <div className="space-y-2">
              <Label>Title</Label>
              <Input
                value={localComponent.props.title || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("title", e.target.value)
                }
                placeholder="Video title for accessibility"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="autoplay">Autoplay</Label>
                  <Switch
                    id="autoplay"
                    checked={localComponent.props.autoplay || false}
                    onCheckedChange={(checked) =>
                      updateProps("autoplay", checked)
                    }
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Note: Autoplay may be blocked by browsers unless video is
                  muted
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="controls">Show Controls</Label>
                  <Switch
                    id="controls"
                    checked={localComponent.props.controls !== false}
                    onCheckedChange={(checked) =>
                      updateProps("controls", checked)
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="muted">Muted</Label>
                  <Switch
                    id="muted"
                    checked={localComponent.props.muted || false}
                    onCheckedChange={(checked) => updateProps("muted", checked)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="loop">Loop</Label>
                  <Switch
                    id="loop"
                    checked={localComponent.props.loop || false}
                    onCheckedChange={(checked) => updateProps("loop", checked)}
                  />
                </div>
              </div>
            </div>

            <div className="p-4 border rounded-md">
              <h4 className="text-sm font-medium mb-2">Preview</h4>
              <div className="bg-muted/30 rounded-md overflow-hidden">
                {localComponent.props.type === "direct" ? (
                  <video
                    src={localComponent.props.src}
                    controls={localComponent.props.controls !== false}
                    muted
                    className="w-full h-auto"
                    style={{ aspectRatio: "16/9" }}
                  />
                ) : (
                  <div className="w-full" style={{ aspectRatio: "16/9" }}>
                    <div className="flex items-center justify-center h-full bg-muted/50">
                      <p className="text-muted-foreground">Video preview</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case "map":
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Address or Location</Label>
              <Input
                value={localComponent.props.address || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("address", e.target.value)
                }
                placeholder="Enter address or location"
              />
            </div>

            <div className="space-y-2">
              <Label>Zoom Level (1-20)</Label>
              <div className="flex items-center space-x-2">
                <Input
                  type="number"
                  min="1"
                  max="20"
                  value={localComponent.props.zoom || 14}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    updateProps("zoom", Number.parseInt(e.target.value))
                  }
                />
                <span className="text-sm text-muted-foreground w-24">
                  1 = World, 20 = Building
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Height (pixels)</Label>
              <Input
                type="number"
                value={localComponent.props.height || 400}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("height", Number.parseInt(e.target.value))
                }
              />
            </div>

            <div className="p-4 border rounded-md">
              <h4 className="text-sm font-medium mb-2">Preview</h4>
              <div className="bg-muted/30 rounded-md overflow-hidden">
                <div className="w-full h-[200px] flex items-center justify-center bg-muted/50">
                  <p className="text-muted-foreground">
                    Map of {localComponent.props.address || "location"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case "navbar":
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Logo Type</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className={
                    localComponent.props.logoType === "text"
                      ? "border-primary"
                      : ""
                  }
                  onClick={() => updateProps("logoType", "text")}
                >
                  Text Logo
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className={
                    localComponent.props.logoType === "image"
                      ? "border-primary"
                      : ""
                  }
                  onClick={() => updateProps("logoType", "image")}
                >
                  Image Logo
                </Button>
              </div>
            </div>

            {localComponent.props.logoType === "text" ? (
              <div className="space-y-2">
                <Label>Logo Text</Label>
                <Input
                  value={localComponent.props.logo || ""}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    updateProps("logo", e.target.value)
                  }
                />
              </div>
            ) : (
              <div className="space-y-2">
                <Label>Logo Image URL</Label>
                <Input
                  value={localComponent.props.logoImage || ""}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    updateProps("logoImage", e.target.value)
                  }
                  placeholder="Enter logo image URL"
                />
                <div className="p-2 border rounded-md mt-2">
                  <Image
                    src={
                      localComponent.props.logoImage ||
                      "/placeholder.svg?height=40&width=120"
                    }
                    alt="Logo preview"
                    className="h-10 w-auto"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Navigation Links</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const links = [
                      ...(localComponent.props.links || []),
                      { text: "New Link", url: "#" },
                    ];
                    updateProps("links", links);
                  }}
                >
                  <Plus className="h-4 w-4 mr-1" /> Add Link
                </Button>
              </div>

              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                {(localComponent.props.links || []).map(
                  (link: any, index: number) => (
                    <div
                      key={index}
                      className="flex items-end gap-2 border border-border rounded-md p-2"
                    >
                      <div className="flex-1 space-y-1">
                        <Label className="text-xs">Text</Label>
                        <Input
                          value={link.text}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            const links = [...localComponent.props.links];
                            links[index].text = e.target.value;
                            updateProps("links", links);
                          }}
                        />
                      </div>
                      <div className="flex-1 space-y-1">
                        <Label className="text-xs">URL</Label>
                        <Select
                          value={link.url}
                          onValueChange={(value) => {
                            const links = [...localComponent.props.links];
                            links[
                              index
                            ].url = `/dashboard/website/${params.websiteId}/page/${value}/editor`;
                            updateProps("links", links);
                          }}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select a link label" />
                          </SelectTrigger>
                          <SelectContent>
                            {data?.map((option) => (
                              <div key={option.id}>
                                <SelectItem value="#">
                                  <Hash className="size-4" />{" "}
                                </SelectItem>
                                <SelectItem value={option.id}>
                                  {option.name}
                                </SelectItem>
                              </div>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive"
                        onClick={() => {
                          const links = [...localComponent.props.links];
                          links.splice(index, 1);
                          updateProps("links", links);
                        }}
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        );

      case "hero-section":
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Heading</Label>
              <Input
                value={localComponent.props.heading || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("heading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Subheading</Label>
              <Textarea
                value={localComponent.props.subheading || ""}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                  updateProps("subheading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Button Text</Label>
              <Input
                value={localComponent.props.buttonText || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("buttonText", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Button URL</Label>
              <Input
                value={localComponent.props.buttonUrl || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("buttonUrl", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Image URL</Label>
              <Input
                value={localComponent.props.imageUrl || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("imageUrl", e.target.value)
                }
              />
            </div>
          </div>
        );

      case "footer-section":
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Company Name</Label>
              <Input
                value={localComponent.props.companyName || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("companyName", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Footer Links</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const links = [
                      ...(localComponent.props.links || []),
                      { text: "New Link", url: "#" },
                    ];
                    updateProps("links", links);
                  }}
                >
                  <Plus className="h-4 w-4 mr-1" /> Add Link
                </Button>
              </div>

              <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2">
                {(localComponent.props.links || []).map((link : any, index : number) => (
                  <div
                    key={index}
                    className="flex items-end gap-2 border border-border rounded-md p-2"
                  >
                    <div className="flex-1 space-y-1">
                      <Label className="text-xs">Text</Label>
                      <Input
                        value={link.text}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          const links = [...localComponent.props.links];
                          links[index].text = e.target.value;
                          updateProps("links", links);
                        }}
                      />
                    </div>
                    <div className="flex-1 space-y-1">
                      <Label className="text-xs">URL</Label>
                      <Input
                        value={link.url}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          const links = [...localComponent.props.links];
                          links[index].url = e.target.value;
                          updateProps("links", links);
                        }}
                      />
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive"
                      onClick={() => {
                        const links = [...localComponent.props.links];
                        links.splice(index, 1);
                        updateProps("links", links);
                      }}
                    >
                      <Trash className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Social Links</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const socialLinks = [
                      ...(localComponent.props.socialLinks || []),
                      { platform: "twitter", url: "#" },
                    ];
                    updateProps("socialLinks", socialLinks);
                  }}
                >
                  <Plus className="h-4 w-4 mr-1" /> Add Social
                </Button>
              </div>

              <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2">
                {(localComponent.props.socialLinks || []).map((link : any, index : number) => (
                  <div
                    key={index}
                    className="flex items-end gap-2 border border-border rounded-md p-2"
                  >
                    <div className="flex-1 space-y-1">
                      <Label className="text-xs">Platform</Label>
                      <select
                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                        value={link.platform}
                        onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                          const socialLinks = [
                            ...localComponent.props.socialLinks,
                          ];
                          socialLinks[index].platform = e.target.value;
                          updateProps("socialLinks", socialLinks);
                        }}
                      >
                        <option value="twitter">Twitter</option>
                        <option value="facebook">Facebook</option>
                        <option value="instagram">Instagram</option>
                        <option value="linkedin">LinkedIn</option>
                        <option value="youtube">YouTube</option>
                      </select>
                    </div>
                    <div className="flex-1 space-y-1">
                      <Label className="text-xs">URL</Label>
                      <Input
                        value={link.url}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          const socialLinks = [
                            ...localComponent.props.socialLinks,
                          ];
                          socialLinks[index].url = e.target.value;
                          updateProps("socialLinks", socialLinks);
                        }}
                      />
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive"
                      onClick={() => {
                        const socialLinks = [
                          ...localComponent.props.socialLinks,
                        ];
                        socialLinks.splice(index, 1);
                        updateProps("socialLinks", socialLinks);
                      }}
                    >
                      <Trash className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "contact-form":
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Heading</Label>
              <Input
                value={localComponent.props.heading || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("heading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Subheading</Label>
              <Textarea
                value={localComponent.props.subheading || ""}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                  updateProps("subheading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Form Fields</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const fields = [
                      ...(localComponent.props.fields || []),
                      {
                        type: "text",
                        label: "New Field",
                        placeholder: "Enter value",
                        required: false,
                      },
                    ];
                    updateProps("fields", fields);
                  }}
                >
                  <Plus className="h-4 w-4 mr-1" /> Add Field
                </Button>
              </div>

              <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                {(localComponent.props.fields || []).map((field : any, index : number) => (
                  <div
                    key={index}
                    className="border border-border rounded-md p-3 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium">Field {index + 1}</h4>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-destructive"
                        onClick={() => {
                          const fields = [...localComponent.props.fields];
                          fields.splice(index, 1);
                          updateProps("fields", fields);
                        }}
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <Label className="text-xs">Type</Label>
                        <select
                          className="flex h-8 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                          value={field.type}
                          onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                            const fields = [...localComponent.props.fields];
                            fields[index].type = e.target.value;
                            updateProps("fields", fields);
                          }}
                        >
                          <option value="text">Text</option>
                          <option value="email">Email</option>
                          <option value="tel">Phone</option>
                          <option value="textarea">Textarea</option>
                        </select>
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Required</Label>
                        <select
                          className="flex h-8 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                          value={field.required ? "true" : "false"}
                          onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                            const fields = [...localComponent.props.fields];
                            fields[index].required = e.target.value === "true";
                            updateProps("fields", fields);
                          }}
                        >
                          <option value="true">Yes</option>
                          <option value="false">No</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Label</Label>
                      <Input
                        className="h-8"
                        value={field.label}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          const fields = [...localComponent.props.fields];
                          fields[index].label = e.target.value;
                          updateProps("fields", fields);
                        }}
                      />
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Placeholder</Label>
                      <Input
                        className="h-8"
                        value={field.placeholder}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          const fields = [...localComponent.props.fields];
                          fields[index].placeholder = e.target.value;
                          updateProps("fields", fields);
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Button Text</Label>
              <Input
                value={localComponent.props.buttonText || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("buttonText", e.target.value)
                }
              />
            </div>
          </div>
        );

      case "chart-section":
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Heading</Label>
              <Input
                value={localComponent.props.heading || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("heading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Subheading</Label>
              <Textarea
                value={localComponent.props.subheading || ""}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                  updateProps("subheading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Chart Type</Label>
              <select
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                value={localComponent.props.chartType || "bar"}
                onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                  updateProps("chartType", e.target.value)
                }
              >
                <option value="bar">Bar Chart</option>
                <option value="line">Line Chart</option>
                <option value="pie">Pie Chart</option>
              </select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Labels</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const data = { ...(localComponent.props.data || {}) };
                    data.labels = [
                      ...(data.labels || []),
                      `Label ${(data.labels || []).length + 1}`,
                    ];
                    updateProps("data", data);
                  }}
                >
                  <Plus className="h-4 w-4 mr-1" /> Add Label
                </Button>
              </div>

              <div className="space-y-2 max-h-[200px] overflow-y-auto pr-2">
                {(localComponent.props.data?.labels || []).map(
                  (label : any, index : number) => (
                    <div key={index} className="flex items-center gap-2">
                      <Input
                        value={label}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          const data = { ...localComponent.props.data };
                          data.labels[index] = e.target.value;
                          updateProps("data", data);
                        }}
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive flex-shrink-0"
                        onClick={() => {
                          const data = { ...localComponent.props.data };
                          data.labels.splice(index, 1);
                          // Also remove this data point from all datasets
                          if (data.datasets) {
                            data.datasets.forEach((dataset : any) => {
                              dataset.data.splice(index, 1);
                            });
                          }
                          updateProps("data", data);
                        }}
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Datasets</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const data = { ...(localComponent.props.data || {}) };
                    const labelCount = (data.labels || []).length || 6;
                    const randomData = Array(labelCount)
                      .fill(0)
                      .map(() => Math.floor(Math.random() * 100));

                    data.datasets = [
                      ...(data.datasets || []),
                      {
                        label: `Dataset ${(data.datasets || []).length + 1}`,
                        data: randomData,
                        backgroundColor: `#${Math.floor(
                          Math.random() * 16777215
                        ).toString(16)}`,
                      },
                    ];
                    updateProps("data", data);
                  }}
                >
                  <Plus className="h-4 w-4 mr-1" /> Add Dataset
                </Button>
              </div>

              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                {(localComponent.props.data?.datasets || []).map(
                  (dataset : any, datasetIndex : number) => (
                    <div
                      key={datasetIndex}
                      className="border border-border rounded-md p-3 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-4 h-4 rounded-full"
                            style={{ backgroundColor: dataset.backgroundColor }}
                          ></div>
                          <h4 className="text-sm font-medium">
                            {dataset.label}
                          </h4>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 text-destructive"
                          onClick={() => {
                            const data = { ...localComponent.props.data };
                            data.datasets.splice(datasetIndex, 1);
                            updateProps("data", data);
                          }}
                        >
                          <Trash className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Label</Label>
                        <Input
                          className="h-8"
                          value={dataset.label}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            const data = { ...localComponent.props.data };
                            data.datasets[datasetIndex].label = e.target.value;
                            updateProps("data", data);
                          }}
                        />
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Color</Label>
                        <div className="flex items-center gap-2">
                          <Input
                            className="h-8"
                            type="color"
                            value={dataset.backgroundColor}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              const data = { ...localComponent.props.data };
                              data.datasets[datasetIndex].backgroundColor =
                                e.target.value;
                              updateProps("data", data);
                            }}
                          />
                          <Input
                            className="h-8"
                            value={dataset.backgroundColor}
                            onChange={(e: ChangeEvent<HTMLInputElement>) => {
                              const data = { ...localComponent.props.data };
                              data.datasets[datasetIndex].backgroundColor =
                                e.target.value;
                              updateProps("data", data);
                            }}
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Data Values</Label>
                        <div className="grid grid-cols-2 gap-2">
                          {dataset.data.map((value : any, valueIndex : number) => (
                            <div
                              key={valueIndex}
                              className="flex items-center gap-1"
                            >
                              <span className="text-xs text-muted-foreground w-16 truncate">
                                {localComponent.props.data?.labels?.[
                                  valueIndex
                                ] || `Item ${valueIndex + 1}`}
                                :
                              </span>
                              <Input
                                className="h-8"
                                type="number"
                                value={value}
                                onChange={(
                                  e: ChangeEvent<HTMLInputElement>
                                ) => {
                                  const data = { ...localComponent.props.data };
                                  data.datasets[datasetIndex].data[valueIndex] =
                                    Number(e.target.value);
                                  updateProps("data", data);
                                }}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        );

      case "testimonial-section":
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Heading</Label>
              <Input
                value={localComponent.props.heading || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("heading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Subheading</Label>
              <Textarea
                value={localComponent.props.subheading || ""}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                  updateProps("subheading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Testimonials</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const testimonials = [
                      ...(localComponent.props.testimonials || []),
                      {
                        quote: "This product is amazing!",
                        author: "New Customer",
                        role: "Position, Company",
                        avatar: "/placeholder.svg?height=100&width=100",
                      },
                    ];
                    updateProps("testimonials", testimonials);
                  }}
                >
                  <Plus className="h-4 w-4 mr-1" /> Add Testimonial
                </Button>
              </div>

              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                {(localComponent.props.testimonials || []).map(
                  (testimonial : any, index : number) => (
                    <div
                      key={index}
                      className="border border-border rounded-md p-3 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium">
                          Testimonial {index + 1}
                        </h4>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 text-destructive"
                          onClick={() => {
                            const testimonials = [
                              ...localComponent.props.testimonials,
                            ];
                            testimonials.splice(index, 1);
                            updateProps("testimonials", testimonials);
                          }}
                        >
                          <Trash className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Quote</Label>
                        <Textarea
                          value={testimonial.quote}
                          onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
                            const testimonials = [
                              ...localComponent.props.testimonials,
                            ];
                            testimonials[index].quote = e.target.value;
                            updateProps("testimonials", testimonials);
                          }}
                        />
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Author</Label>
                        <Input
                          value={testimonial.author}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            const testimonials = [
                              ...localComponent.props.testimonials,
                            ];
                            testimonials[index].author = e.target.value;
                            updateProps("testimonials", testimonials);
                          }}
                        />
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Role</Label>
                        <Input
                          value={testimonial.role}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            const testimonials = [
                              ...localComponent.props.testimonials,
                            ];
                            testimonials[index].role = e.target.value;
                            updateProps("testimonials", testimonials);
                          }}
                        />
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Avatar URL</Label>
                        <Input
                          value={testimonial.avatar}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            const testimonials = [
                              ...localComponent.props.testimonials,
                            ];
                            testimonials[index].avatar = e.target.value;
                            updateProps("testimonials", testimonials);
                          }}
                        />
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
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Heading</Label>
              <Input
                value={localComponent.props.heading || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("heading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Subheading</Label>
              <Textarea
                value={localComponent.props.subheading || ""}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                  updateProps("subheading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Pricing Plans</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const plans = [
                      ...(localComponent.props.plans || []),
                      {
                        name: "New Plan",
                        price: "$49",
                        period: "per month",
                        description: "Description of the plan",
                        features: ["Feature 1", "Feature 2", "Feature 3"],
                        buttonText: "Get Started",
                        buttonUrl: "#",
                        highlighted: false,
                      },
                    ];
                    updateProps("plans", plans);
                  }}
                >
                  <Plus className="h-4 w-4 mr-1" /> Add Plan
                </Button>
              </div>

              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                {(localComponent.props.plans || []).map((plan : any, index : number) => (
                  <div
                    key={index}
                    className="border border-border rounded-md p-3 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium">
                        {plan.name || `Plan ${index + 1}`}
                      </h4>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-destructive"
                        onClick={() => {
                          const plans = [...localComponent.props.plans];
                          plans.splice(index, 1);
                          updateProps("plans", plans);
                        }}
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <Label className="text-xs">Name</Label>
                        <Input
                          value={plan.name}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            const plans = [...localComponent.props.plans];
                            plans[index].name = e.target.value;
                            updateProps("plans", plans);
                          }}
                        />
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Price</Label>
                        <Input
                          value={plan.price}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            const plans = [...localComponent.props.plans];
                            plans[index].price = e.target.value;
                            updateProps("plans", plans);
                          }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <Label className="text-xs">Period</Label>
                        <Input
                          value={plan.period}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            const plans = [...localComponent.props.plans];
                            plans[index].period = e.target.value;
                            updateProps("plans", plans);
                          }}
                        />
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Highlighted</Label>
                        <select
                          className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                          value={plan.highlighted ? "true" : "false"}
                          onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                            const plans = [...localComponent.props.plans];
                            plans[index].highlighted =
                              e.target.value === "true";
                            updateProps("plans", plans);
                          }}
                        >
                          <option value="true">Yes</option>
                          <option value="false">No</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Description</Label>
                      <Textarea
                        value={plan.description}
                        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
                          const plans = [...localComponent.props.plans];
                          plans[index].description = e.target.value;
                          updateProps("plans", plans);
                        }}
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <Label className="text-xs">Features</Label>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            const plans = [...localComponent.props.plans];
                            plans[index].features = [
                              ...plans[index].features,
                              "New Feature",
                            ];
                            updateProps("plans", plans);
                          }}
                        >
                          <Plus className="h-3 w-3 mr-1" /> Add
                        </Button>
                      </div>
                      <div className="space-y-2">
                        {plan.features.map((feature : any, featureIndex : number) => (
                          <div
                            key={featureIndex}
                            className="flex items-center gap-2"
                          >
                            <Input
                              className="h-8"
                              value={feature}
                              onChange={(e: ChangeEvent<HTMLInputElement>) => {
                                const plans = [...localComponent.props.plans];
                                plans[index].features[featureIndex] =
                                  e.target.value;
                                updateProps("plans", plans);
                              }}
                            />
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-destructive"
                              onClick={() => {
                                const plans = [...localComponent.props.plans];
                                plans[index].features.splice(featureIndex, 1);
                                updateProps("plans", plans);
                              }}
                            >
                              <Trash className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <Label className="text-xs">Button Text</Label>
                        <Input
                          value={plan.buttonText}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            const plans = [...localComponent.props.plans];
                            plans[index].buttonText = e.target.value;
                            updateProps("plans", plans);
                          }}
                        />
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Button URL</Label>
                        <Input
                          value={plan.buttonUrl}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            const plans = [...localComponent.props.plans];
                            plans[index].buttonUrl = e.target.value;
                            updateProps("plans", plans);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "feature-section":
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Heading</Label>
              <Input
                value={localComponent.props.heading || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("heading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Subheading</Label>
              <Textarea
                value={localComponent.props.subheading || ""}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                  updateProps("subheading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Layout</Label>
              <select
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                value={localComponent.props.layout || "grid"}
                onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                  updateProps("layout", e.target.value)
                }
              >
                <option value="grid">Grid</option>
                <option value="list">List</option>
              </select>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Features</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const features = [
                      ...(localComponent.props.features || []),
                      {
                        title: "New Feature",
                        description: "Description of the feature",
                        icon: "zap",
                      },
                    ];
                    updateProps("features", features);
                  }}
                >
                  <Plus className="h-4 w-4 mr-1" /> Add Feature
                </Button>
              </div>

              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                {(localComponent.props.features || []).map((feature : any, index : number) => (
                  <div
                    key={index}
                    className="border border-border rounded-md p-3 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium">
                        {feature.title || `Feature ${index + 1}`}
                      </h4>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-destructive"
                        onClick={() => {
                          const features = [...localComponent.props.features];
                          features.splice(index, 1);
                          updateProps("features", features);
                        }}
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Title</Label>
                      <Input
                        value={feature.title}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          const features = [...localComponent.props.features];
                          features[index].title = e.target.value;
                          updateProps("features", features);
                        }}
                      />
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Description</Label>
                      <Textarea
                        value={feature.description}
                        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
                          const features = [...localComponent.props.features];
                          features[index].description = e.target.value;
                          updateProps("features", features);
                        }}
                      />
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Icon</Label>
                      <select
                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                        value={feature.icon}
                        onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                          const features = [...localComponent.props.features];
                          features[index].icon = e.target.value;
                          updateProps("features", features);
                        }}
                      >
                        <option value="zap">Zap</option>
                        <option value="bar-chart">Bar Chart</option>
                        <option value="shield">Shield</option>
                        <option value="headphones">Headphones</option>
                        <option value="cloud">Cloud</option>
                        <option value="settings">Settings</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "service-section":
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Heading</Label>
              <Input
                value={localComponent.props.heading || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("heading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Subheading</Label>
              <Textarea
                value={localComponent.props.subheading || ""}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                  updateProps("subheading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Services</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const services = [
                      ...(localComponent.props.services || []),
                      {
                        title: "New Service",
                        description: "Description of the service",
                        icon: "code",
                        buttonText: "Learn More",
                        buttonUrl: "#",
                      },
                    ];
                    updateProps("services", services);
                  }}
                >
                  <Plus className="h-4 w-4 mr-1" /> Add Service
                </Button>
              </div>

              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                {(localComponent.props.services || []).map((service : any, index : number) => (
                  <div
                    key={index}
                    className="border border-border rounded-md p-3 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium">
                        {service.title || `Service ${index + 1}`}
                      </h4>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-destructive"
                        onClick={() => {
                          const services = [...localComponent.props.services];
                          services.splice(index, 1);
                          updateProps("services", services);
                        }}
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Title</Label>
                      <Input
                        value={service.title}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          const services = [...localComponent.props.services];
                          services[index].title = e.target.value;
                          updateProps("services", services);
                        }}
                      />
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Description</Label>
                      <Textarea
                        value={service.description}
                        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
                          const services = [...localComponent.props.services];
                          services[index].description = e.target.value;
                          updateProps("services", services);
                        }}
                      />
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Icon</Label>
                      <select
                        className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                        value={service.icon}
                        onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                          const services = [...localComponent.props.services];
                          services[index].icon = e.target.value;
                          updateProps("services", services);
                        }}
                      >
                        <option value="code">Code</option>
                        <option value="smartphone">Smartphone</option>
                        <option value="layout">Layout</option>
                        <option value="trending-up">Trending Up</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <Label className="text-xs">Button Text</Label>
                        <Input
                          value={service.buttonText}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            const services = [...localComponent.props.services];
                            services[index].buttonText = e.target.value;
                            updateProps("services", services);
                          }}
                        />
                      </div>

                      <div className="space-y-1">
                        <Label className="text-xs">Button URL</Label>
                        <Input
                          value={service.buttonUrl}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => {
                            const services = [...localComponent.props.services];
                            services[index].buttonUrl = e.target.value;
                            updateProps("services", services);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "faq-section":
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Heading</Label>
              <Input
                value={localComponent.props.heading || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("heading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Subheading</Label>
              <Textarea
                value={localComponent.props.subheading || ""}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                  updateProps("subheading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>FAQs</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const faqs = [
                      ...(localComponent.props.faqs || []),
                      {
                        question: "New Question?",
                        answer: "Answer to the question.",
                      },
                    ];
                    updateProps("faqs", faqs);
                  }}
                >
                  <Plus className="h-4 w-4 mr-1" /> Add FAQ
                </Button>
              </div>

              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                {(localComponent.props.faqs || []).map((faq : any, index : number) => (
                  <div
                    key={index}
                    className="border border-border rounded-md p-3 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium">FAQ {index + 1}</h4>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 text-destructive"
                        onClick={() => {
                          const faqs = [...localComponent.props.faqs];
                          faqs.splice(index, 1);
                          updateProps("faqs", faqs);
                        }}
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Question</Label>
                      <Input
                        value={faq.question}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          const faqs = [...localComponent.props.faqs];
                          faqs[index].question = e.target.value;
                          updateProps("faqs", faqs);
                        }}
                      />
                    </div>

                    <div className="space-y-1">
                      <Label className="text-xs">Answer</Label>
                      <Textarea
                        value={faq.answer}
                        onChange={(e: ChangeEvent<HTMLTextAreaElement>) => {
                          const faqs = [...localComponent.props.faqs];
                          faqs[index].answer = e.target.value;
                          updateProps("faqs", faqs);
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "cta-section":
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>Heading</Label>
              <Input
                value={localComponent.props.heading || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("heading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Subheading</Label>
              <Textarea
                value={localComponent.props.subheading || ""}
                onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
                  updateProps("subheading", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Primary Button Text</Label>
              <Input
                value={localComponent.props.buttonText || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("buttonText", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Primary Button URL</Label>
              <Input
                value={localComponent.props.buttonUrl || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("buttonUrl", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Secondary Button Text</Label>
              <Input
                value={localComponent.props.secondaryButtonText || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("secondaryButtonText", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Secondary Button URL</Label>
              <Input
                value={localComponent.props.secondaryButtonUrl || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("secondaryButtonUrl", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Background Image URL</Label>
              <Input
                value={localComponent.props.backgroundImage || ""}
                onChange={(e: ChangeEvent<HTMLInputElement>) =>
                  updateProps("backgroundImage", e.target.value)
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Background Color</Label>
              <ColorPicker
                color={localComponent.props.style?.backgroundColor || "#f8fafc"}
                onChange={(color : any) => {
                  const style = {
                    ...localComponent.props.style,
                    backgroundColor: color,
                  };
                  updateProps("style", style);
                }}
              />
            </div>
          </div>
        );

      default:
        return (
          <div className="flex items-center justify-center h-40 text-muted-foreground">
            No content editor available for this component type
          </div>
        );
    }
  };

  return <div className="p-4">{renderEditor()}</div>;
});

export { ContentEditor };
