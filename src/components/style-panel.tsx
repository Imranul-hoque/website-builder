"use client";

import type React from "react";

import {
  useState,
  useEffect,
  memo,
  useCallback,
  type ChangeEvent,
  JSX,
} from "react";
import { motion } from "framer-motion";
import { X, ChevronDown, ImageIcon, VideoIcon, MapIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ColorPicker } from "./color-picker";
import { ContentEditor } from "./content-editor";
import { useBuilderStore, type Component } from "@/lib/store";
import Image from "next/image";

interface StylePanelProps {
  component: Component;
  onUpdateComponent: (component: Component) => void;
}

interface StyleSectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const StylePanel = memo(function StylePanel({
  component,
  onUpdateComponent,
}: StylePanelProps): JSX.Element {
  const [localComponent, setLocalComponent] = useState<Component>(component);
  const [activeTab, setActiveTab] = useState<string>("style");
  const isPrebuiltComponent = [
    "navbar",
    "hero-section",
    "footer-section",
    "contact-form",
    "chart-section",
    "testimonial-section",
    "pricing-table",
    "feature-section",
    "service-section",
    "faq-section",
    "cta-section",
  ].includes(component.type);

  const isMediaComponent = ["image", "video", "map"].includes(component.type);

  const setSelectedComponent = useBuilderStore(
    (state) => state.setSelectedComponent
  );

  // Update local component when selected component changes
  useEffect(() => {
    setLocalComponent(component);
    // Set default tab based on component type
    if (isPrebuiltComponent) {
      setActiveTab("content");
    } else if (isMediaComponent) {
      setActiveTab("content");
    } else {
      setActiveTab("layout");
    }
  }, [component, isPrebuiltComponent, isMediaComponent]);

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

  // Update style
  const updateStyle = useCallback(
    (key: string, value: any) => {
      const updatedStyle = {
        ...(localComponent.props.style || {}),
        [key]: value,
      };

      updateProps("style", updatedStyle);
    },
    [localComponent.props.style, updateProps]
  );

  // Close panel
  const handleClose = () => {
    setSelectedComponent(null);
  };

  return (
    <motion.div
      className="w-80 h-full border-l border-border bg-background overflow-y-auto"
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 300, opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h3 className="font-medium">Editor</h3>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={handleClose}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full grid grid-cols-2">
          <TabsTrigger value="style">Style</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
        </TabsList>

        <TabsContent value="style">
          <Tabs defaultValue="layout" className="w-full">
            <TabsList className="w-full grid grid-cols-4">
              <TabsTrigger value="layout">Layout</TabsTrigger>
              <TabsTrigger value="size">Size</TabsTrigger>
              <TabsTrigger value="typography">Text</TabsTrigger>
              <TabsTrigger value="decoration">Style</TabsTrigger>
            </TabsList>

            {/* Layout Tab */}
            <TabsContent value="layout" className="p-4 space-y-4">
              <StyleSection title="Display">
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className={
                      localComponent.props.style?.display === "block"
                        ? "border-primary"
                        : ""
                    }
                    onClick={() => updateStyle("display", "block")}
                  >
                    Block
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className={
                      localComponent.props.style?.display === "flex"
                        ? "border-primary"
                        : ""
                    }
                    onClick={() => updateStyle("display", "flex")}
                  >
                    Flex
                  </Button>
                </div>
              </StyleSection>

              <StyleSection
                title="Flex Layout"
                className={
                  localComponent.props.style?.display === "flex"
                    ? ""
                    : "opacity-50 pointer-events-none"
                }
              >
                <div className="space-y-2">
                  <Label>Direction</Label>
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className={
                        localComponent.props.style?.flexDirection === "row"
                          ? "border-primary"
                          : ""
                      }
                      onClick={() => updateStyle("flexDirection", "row")}
                    >
                      Row
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className={
                        localComponent.props.style?.flexDirection === "column"
                          ? "border-primary"
                          : ""
                      }
                      onClick={() => updateStyle("flexDirection", "column")}
                    >
                      Column
                    </Button>
                  </div>

                  <Label>Justify Content</Label>
                  <div className="grid grid-cols-3 gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className={
                        localComponent.props.style?.justifyContent ===
                        "flex-start"
                          ? "border-primary"
                          : ""
                      }
                      onClick={() =>
                        updateStyle("justifyContent", "flex-start")
                      }
                    >
                      Start
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className={
                        localComponent.props.style?.justifyContent === "center"
                          ? "border-primary"
                          : ""
                      }
                      onClick={() => updateStyle("justifyContent", "center")}
                    >
                      Center
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className={
                        localComponent.props.style?.justifyContent ===
                        "flex-end"
                          ? "border-primary"
                          : ""
                      }
                      onClick={() => updateStyle("justifyContent", "flex-end")}
                    >
                      End
                    </Button>
                  </div>

                  <Label>Align Items</Label>
                  <div className="grid grid-cols-3 gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className={
                        localComponent.props.style?.alignItems === "flex-start"
                          ? "border-primary"
                          : ""
                      }
                      onClick={() => updateStyle("alignItems", "flex-start")}
                    >
                      Start
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className={
                        localComponent.props.style?.alignItems === "center"
                          ? "border-primary"
                          : ""
                      }
                      onClick={() => updateStyle("alignItems", "center")}
                    >
                      Center
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className={
                        localComponent.props.style?.alignItems === "flex-end"
                          ? "border-primary"
                          : ""
                      }
                      onClick={() => updateStyle("alignItems", "flex-end")}
                    >
                      End
                    </Button>
                  </div>

                  <Label>Gap</Label>
                  <div className="flex items-center space-x-2">
                    <Slider
                      defaultValue={[
                        Number.parseInt(localComponent.props.style?.gap) || 0,
                      ]}
                      max={40}
                      step={1}
                      onValueChange={(value) =>
                        updateStyle("gap", `${value[0]}px`)
                      }
                    />
                    <span className="w-12 text-center text-sm">
                      {Number.parseInt(localComponent.props.style?.gap) || 0}px
                    </span>
                  </div>
                </div>
              </StyleSection>

              <StyleSection title="Margin">
                <div className="grid grid-cols-4 gap-2">
                  <div className="space-y-1">
                    <Label className="text-xs">Top</Label>
                    <Input
                      type="number"
                      className="h-8"
                      value={
                        Number.parseInt(
                          localComponent.props.style?.marginTop
                        ) || 0
                      }
                      onChange={(e) =>
                        updateStyle("marginTop", `${e.target.value}px`)
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Right</Label>
                    <Input
                      type="number"
                      className="h-8"
                      value={
                        Number.parseInt(
                          localComponent.props.style?.marginRight
                        ) || 0
                      }
                      onChange={(e) =>
                        updateStyle("marginRight", `${e.target.value}px`)
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Bottom</Label>
                    <Input
                      type="number"
                      className="h-8"
                      value={
                        Number.parseInt(
                          localComponent.props.style?.marginBottom
                        ) || 0
                      }
                      onChange={(e) =>
                        updateStyle("marginBottom", `${e.target.value}px`)
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Left</Label>
                    <Input
                      type="number"
                      className="h-8"
                      value={
                        Number.parseInt(
                          localComponent.props.style?.marginLeft
                        ) || 0
                      }
                      onChange={(e) =>
                        updateStyle("marginLeft", `${e.target.value}px`)
                      }
                    />
                  </div>
                </div>
              </StyleSection>

              <StyleSection title="Padding">
                <div className="grid grid-cols-4 gap-2">
                  <div className="space-y-1">
                    <Label className="text-xs">Top</Label>
                    <Input
                      type="number"
                      className="h-8"
                      value={
                        Number.parseInt(
                          localComponent.props.style?.paddingTop
                        ) || 0
                      }
                      onChange={(e) =>
                        updateStyle("paddingTop", `${e.target.value}px`)
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Right</Label>
                    <Input
                      type="number"
                      className="h-8"
                      value={
                        Number.parseInt(
                          localComponent.props.style?.paddingRight
                        ) || 0
                      }
                      onChange={(e) =>
                        updateStyle("paddingRight", `${e.target.value}px`)
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Bottom</Label>
                    <Input
                      type="number"
                      className="h-8"
                      value={
                        Number.parseInt(
                          localComponent.props.style?.paddingBottom
                        ) || 0
                      }
                      onChange={(e) =>
                        updateStyle("paddingBottom", `${e.target.value}px`)
                      }
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Left</Label>
                    <Input
                      type="number"
                      className="h-8"
                      value={
                        Number.parseInt(
                          localComponent.props.style?.paddingLeft
                        ) || 0
                      }
                      onChange={(e) =>
                        updateStyle("paddingLeft", `${e.target.value}px`)
                      }
                    />
                  </div>
                </div>
              </StyleSection>

              <StyleSection title="Background">
                <div className="space-y-2">
                  <Label>Background Color</Label>
                  <ColorPicker
                    color={
                      localComponent.props.style?.backgroundColor ||
                      "transparent"
                    }
                    onChange={(color : any) => updateStyle("backgroundColor", color)}
                  />
                </div>
              </StyleSection>
            </TabsContent>

            {/* Size Tab */}
            <TabsContent value="size" className="p-4 space-y-4">
              <StyleSection title="Dimensions">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Width</Label>
                    <div className="flex items-center space-x-2">
                      <Input
                        type="number"
                        className="h-8"
                        value={
                          Number.parseInt(localComponent.props.style?.width) ||
                          0
                        }
                        onChange={(e) =>
                          updateStyle("width", `${e.target.value}px`)
                        }
                      />
                      <span className="text-sm">px</span>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Height</Label>
                    <div className="flex items-center space-x-2">
                      <Input
                        type="number"
                        className="h-8"
                        value={
                          Number.parseInt(localComponent.props.style?.height) ||
                          0
                        }
                        onChange={(e) =>
                          updateStyle("height", `${e.target.value}px`)
                        }
                      />
                      <span className="text-sm">px</span>
                    </div>
                  </div>
                </div>

                <div className="mt-2 grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      updateStyle("width", "100%");
                      updateStyle("height", "auto");
                    }}
                  >
                    Full Width
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      updateStyle("width", "auto");
                      updateStyle("height", "auto");
                    }}
                  >
                    Auto Size
                  </Button>
                </div>
              </StyleSection>

              <StyleSection title="Position">
                <div className="space-y-2">
                  <Label>Position Type</Label>
                  <div className="grid grid-cols-3 gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className={
                        localComponent.props.style?.position === "static"
                          ? "border-primary"
                          : ""
                      }
                      onClick={() => updateStyle("position", "static")}
                    >
                      Static
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className={
                        localComponent.props.style?.position === "relative"
                          ? "border-primary"
                          : ""
                      }
                      onClick={() => updateStyle("position", "relative")}
                    >
                      Relative
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className={
                        localComponent.props.style?.position === "absolute"
                          ? "border-primary"
                          : ""
                      }
                      onClick={() => updateStyle("position", "absolute")}
                    >
                      Absolute
                    </Button>
                  </div>
                </div>
              </StyleSection>
            </TabsContent>

            {/* Typography Tab */}
            <TabsContent value="typography" className="p-4 space-y-4">
              <StyleSection title="Text">
                {["heading", "paragraph", "button", "link"].includes(
                  component.type
                ) && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Text Content</Label>
                      <Input
                        value={localComponent.props.text || ""}
                        onChange={(e) => updateProps("text", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Font Size</Label>
                      <div className="flex items-center space-x-2">
                        <Slider
                          defaultValue={[
                            Number.parseInt(
                              localComponent.props.style?.fontSize
                            ) || 16,
                          ]}
                          min={8}
                          max={72}
                          step={1}
                          onValueChange={(value) =>
                            updateStyle("fontSize", `${value[0]}px`)
                          }
                        />
                        <span className="w-12 text-center text-sm">
                          {Number.parseInt(
                            localComponent.props.style?.fontSize
                          ) || 16}
                          px
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Font Weight</Label>
                      <div className="grid grid-cols-3 gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className={
                            localComponent.props.style?.fontWeight === "normal"
                              ? "border-primary"
                              : ""
                          }
                          onClick={() => updateStyle("fontWeight", "normal")}
                        >
                          Normal
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className={
                            localComponent.props.style?.fontWeight === "500"
                              ? "border-primary"
                              : ""
                          }
                          onClick={() => updateStyle("fontWeight", "500")}
                        >
                          Medium
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className={
                            localComponent.props.style?.fontWeight === "bold"
                              ? "border-primary"
                              : ""
                          }
                          onClick={() => updateStyle("fontWeight", "bold")}
                        >
                          Bold
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Text Align</Label>
                      <div className="grid grid-cols-3 gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className={
                            localComponent.props.style?.textAlign === "left"
                              ? "border-primary"
                              : ""
                          }
                          onClick={() => updateStyle("textAlign", "left")}
                        >
                          Left
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className={
                            localComponent.props.style?.textAlign === "center"
                              ? "border-primary"
                              : ""
                          }
                          onClick={() => updateStyle("textAlign", "center")}
                        >
                          Center
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className={
                            localComponent.props.style?.textAlign === "right"
                              ? "border-primary"
                              : ""
                          }
                          onClick={() => updateStyle("textAlign", "right")}
                        >
                          Right
                        </Button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Text Color</Label>
                      <ColorPicker
                        color={localComponent.props.style?.color || "#000000"}
                        onChange={(color:any) => updateStyle("color", color)}
                      />
                    </div>
                  </div>
                )}

                {!["heading", "paragraph", "button", "link"].includes(
                  component.type
                ) && (
                  <div className="flex items-center justify-center h-20 text-muted-foreground">
                    No text options available for this component type
                  </div>
                )}
              </StyleSection>
            </TabsContent>

            {/* Decoration Tab */}
            <TabsContent value="decoration" className="p-4 space-y-4">
              <StyleSection title="Border">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Border Width</Label>
                    <div className="flex items-center space-x-2">
                      <Slider
                        defaultValue={[
                          Number.parseInt(
                            localComponent.props.style?.borderWidth
                          ) || 0,
                        ]}
                        max={10}
                        step={1}
                        onValueChange={(value) =>
                          updateStyle("borderWidth", `${value[0]}px`)
                        }
                      />
                      <span className="w-12 text-center text-sm">
                        {Number.parseInt(
                          localComponent.props.style?.borderWidth
                        ) || 0}
                        px
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Border Radius</Label>
                    <div className="flex items-center space-x-2">
                      <Slider
                        defaultValue={[
                          Number.parseInt(
                            localComponent.props.style?.borderRadius
                          ) || 0,
                        ]}
                        max={50}
                        step={1}
                        onValueChange={(value) =>
                          updateStyle("borderRadius", `${value[0]}px`)
                        }
                      />
                      <span className="w-12 text-center text-sm">
                        {Number.parseInt(
                          localComponent.props.style?.borderRadius
                        ) || 0}
                        px
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Border Style</Label>
                    <div className="grid grid-cols-3 gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className={
                          localComponent.props.style?.borderStyle === "solid"
                            ? "border-primary"
                            : ""
                        }
                        onClick={() => updateStyle("borderStyle", "solid")}
                      >
                        Solid
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className={
                          localComponent.props.style?.borderStyle === "dashed"
                            ? "border-primary"
                            : ""
                        }
                        onClick={() => updateStyle("borderStyle", "dashed")}
                      >
                        Dashed
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className={
                          localComponent.props.style?.borderStyle === "dotted"
                            ? "border-primary"
                            : ""
                        }
                        onClick={() => updateStyle("borderStyle", "dotted")}
                      >
                        Dotted
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Border Color</Label>
                    <ColorPicker
                      color={
                        localComponent.props.style?.borderColor || "#000000"
                      }
                      onChange={(color : any) => updateStyle("borderColor", color)}
                    />
                  </div>
                </div>
              </StyleSection>

              <StyleSection title="Effects">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Opacity</Label>
                    <div className="flex items-center space-x-2">
                      <Slider
                        defaultValue={[
                          Number.parseFloat(
                            localComponent.props.style?.opacity
                          ) || 1,
                        ]}
                        min={0}
                        max={1}
                        step={0.1}
                        onValueChange={(value) =>
                          updateStyle("opacity", value[0])
                        }
                      />
                      <span className="w-12 text-center text-sm">
                        {Number.parseFloat(
                          localComponent.props.style?.opacity
                        ) || 1}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Box Shadow</Label>
                    <Button
                      variant="outline"
                      size="sm"
                      className={
                        localComponent.props.style?.boxShadow
                          ? "border-primary"
                          : ""
                      }
                      onClick={() => {
                        if (localComponent.props.style?.boxShadow) {
                          updateStyle("boxShadow", "");
                        } else {
                          updateStyle(
                            "boxShadow",
                            "0 4px 6px rgba(0, 0, 0, 0.1)"
                          );
                        }
                      }}
                    >
                      {localComponent.props.style?.boxShadow
                        ? "Remove Shadow"
                        : "Add Shadow"}
                    </Button>
                  </div>
                </div>
              </StyleSection>
            </TabsContent>
          </Tabs>
        </TabsContent>

        {/* Content Tab */}
        <TabsContent value="content">
          {component.type === "image" && (
            <div className="p-4 space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <ImageIcon className="h-5 w-5" />
                <h3 className="font-medium">Image Settings</h3>
              </div>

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
                  onChange={(e) => updateProps("alt", e.target.value)}
                  placeholder="Describe the image for accessibility"
                />
              </div>

              <div className="p-4 border rounded-md">
                <h4 className="text-sm font-medium mb-2">Preview</h4>
                <div className="bg-muted/30 rounded-md overflow-hidden">
                  <Image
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
          )}

          {component.type === "video" && (
            <div className="p-4 space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <VideoIcon className="h-5 w-5" />
                <h3 className="font-medium">Video Settings</h3>
              </div>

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
                  onChange={(e) => updateProps("src", e.target.value)}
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
                  onChange={(e) => updateProps("title", e.target.value)}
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
                      onCheckedChange={(checked) =>
                        updateProps("muted", checked)
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="loop">Loop</Label>
                    <Switch
                      id="loop"
                      checked={localComponent.props.loop || false}
                      onCheckedChange={(checked) =>
                        updateProps("loop", checked)
                      }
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
          )}

          {component.type === "map" && (
            <div className="p-4 space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <MapIcon className="h-5 w-5" />
                <h3 className="font-medium">Map Settings</h3>
              </div>

              <div className="space-y-2">
                <Label>Address or Location</Label>
                <Input
                  value={localComponent.props.address || ""}
                  onChange={(e) => updateProps("address", e.target.value)}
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
                    onChange={(e) =>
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
                  onChange={(e) =>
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
          )}

          {isPrebuiltComponent && (
            <ContentEditor
              component={localComponent}
              onUpdateComponent={onUpdateComponent}
            />
          )}

          {!isPrebuiltComponent && !isMediaComponent && (
            <div className="flex items-center justify-center h-40 text-muted-foreground p-4">
              No content options available for this component type
            </div>
          )}
        </TabsContent>
      </Tabs>
    </motion.div>
  );
});

const StyleSection = memo(function StyleSection({
  title,
  children,
  className,
}: StyleSectionProps): JSX.Element {
  return (
    <Collapsible defaultOpen className={className}>
      <div className="border rounded-md">
        <CollapsibleTrigger className="flex w-full items-center justify-between px-4 py-2 hover:bg-accent">
          <h4 className="text-sm font-medium">{title}</h4>
          <ChevronDown className="h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <div className="p-4 pt-2 border-t">{children}</div>
        </CollapsibleContent>
      </div>
    </Collapsible>
  );
});

export { StylePanel };
