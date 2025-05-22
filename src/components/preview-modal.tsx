"use client";

import { memo, useRef, useEffect, JSX } from "react";
import { X, Smartphone, Tablet, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useBuilderStore, type Component } from "@/lib/store";
import { ComponentRenderer } from "./component-renderer";

interface PreviewModalProps {
  onClose: () => void;
}

const PreviewModal = memo(function PreviewModal({
  onClose,
}: PreviewModalProps): JSX.Element {
  const components = useBuilderStore((state) => state.components);
  const pageBackground = useBuilderStore((state) => state.pageBackground);
  const viewport = useBuilderStore((state) => state.viewport);
  const setViewport = useBuilderStore((state) => state.setViewport);
  const modalRef = useRef<HTMLDivElement>(null);

  // Handle escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  // Get viewport width and class
  const getViewportClass = (): string => {
    switch (viewport) {
      case "mobile":
        return "mobile-preview-container";
      case "tablet":
        return "tablet-preview-container";
      case "desktop":
      default:
        return "desktop-preview-container";
    }
  };

  // Render components recursively
  const renderComponents = (comps: Component[]): JSX.Element[] => {
    return comps.map((component) => (
      <ComponentRenderer
        key={component.id}
        component={component}
        isSelected={false}
        onSelect={() => {}}
        onContextMenu={() => {}}
        onAddComponent={() => component}
      >
        {component.children && component.children.length > 0
          ? renderComponents(component.children)
          : null}
      </ComponentRenderer>
    ));
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center">
      <div
        ref={modalRef}
        className="bg-background border border-border rounded-lg shadow-lg flex flex-col w-[95vw] h-[95vh] overflow-hidden"
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center space-x-2">
            <h2 className="text-lg font-semibold">Preview</h2>
            <div className="flex items-center space-x-1 ml-4">
              <Button
                variant={viewport === "mobile" ? "default" : "outline"}
                size="icon"
                className="h-8 w-8"
                onClick={() => setViewport("mobile")}
                title="Mobile view"
              >
                <Smartphone className="h-4 w-4" />
              </Button>
              <Button
                variant={viewport === "tablet" ? "default" : "outline"}
                size="icon"
                className="h-8 w-8"
                onClick={() => setViewport("tablet")}
                title="Tablet view"
              >
                <Tablet className="h-4 w-4" />
              </Button>
              <Button
                variant={viewport === "desktop" ? "default" : "outline"}
                size="icon"
                className="h-8 w-8"
                onClick={() => setViewport("desktop")}
                title="Desktop view"
              >
                <Monitor className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-auto flex justify-center p-4">
          <div
            className={`transition-all duration-300 ${getViewportClass()}`}
            style={{ backgroundColor: pageBackground }}
          >
            {components.length === 0 ? (
              <div className="flex items-center justify-center h-full p-8">
                <p className="text-muted-foreground text-center">
                  No content to preview
                </p>
              </div>
            ) : (
              <div className="w-full">{renderComponents(components)}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
});

export { PreviewModal };
