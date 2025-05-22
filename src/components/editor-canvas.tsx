"use client";

import {
  forwardRef,
  useState,
  useRef,
  useEffect,
  memo,
  useCallback,
  type MouseEvent,
  type DragEvent,
  JSX,
} from "react";
import { ComponentRenderer } from "./component-renderer";
import { ContextMenu } from "./context-menu";
import { DragState, useBuilderStore, type Component } from "@/lib/store";

interface EditorCanvasProps {
  viewport: "mobile" | "tablet" | "desktop";
}

const EditorCanvas = memo(
  forwardRef<HTMLDivElement, EditorCanvasProps>(function EditorCanvas(
    { viewport },
    ref
  ): JSX.Element {
    const [contextMenu, setContextMenu] = useState<{
      visible: boolean;
      x: number;
      y: number;
      componentId: string;
    }>({ visible: false, x: 0, y: 0, componentId: "" });
    const canvasRef = useRef<HTMLDivElement>(null);
    const [dropIndicator, setDropIndicator] = useState<{
      visible: boolean;
      position: "top" | "bottom" | null;
      index: number;
    }>({ visible: false, position: null, index: -1 });

    // Get state from Zustand store
    const components = useBuilderStore((state) => state.components);
    const selectedComponent = useBuilderStore(
      (state) => state.selectedComponent
    );
    const pageBackground = useBuilderStore((state) => state.pageBackground);
    const previewMode = useBuilderStore((state) => state.previewMode);
    const setSelectedComponent = useBuilderStore(
      (state) => state.setSelectedComponent
    );
    const addComponent = useBuilderStore((state) => state.addComponent);
    const duplicateComponent = useBuilderStore(
      (state) => state.duplicateComponent
    );
    const deleteComponent = useBuilderStore((state) => state.deleteComponent);
    const moveComponentUp = useBuilderStore((state) => state.moveComponentUp);
    const moveComponentDown = useBuilderStore(
      (state) => state.moveComponentDown
    );
    const findComponentById = useBuilderStore(
      (state) => state.findComponentById
    );
    const reorderComponent = useBuilderStore((state) => state.reorderComponent);

    // Get viewport width
    const getViewportWidth = (): string => {
      switch (viewport) {
        case "mobile":
          return "375px";
        case "tablet":
          return "768px";
        case "desktop":
        default:
          return "100%";
      }
    };

    // Handle drop on canvas
    const handleDrop = useCallback(
      (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();

        // Get drop position
        const canvasRect = canvasRef.current?.getBoundingClientRect();
        if (!canvasRect) return;

        const mouseY = e.clientY - canvasRect.top;

        // Only process if we have a component being dragged
        if (DragState.isDragging) {
          if (DragState.currentComponent) {
            // New component from sidebar
            const insertIndex = getInsertIndex(mouseY);
            addComponent(DragState.currentComponent, null, insertIndex);
          } else if (DragState.draggedComponentId) {
            // Existing component being reordered
            const targetIndex = getInsertIndex(mouseY);
            reorderComponent(DragState.draggedComponentId, targetIndex);
          }

          DragState.reset();
          setDropIndicator({ visible: false, position: null, index: -1 });
        }
      },
      [addComponent, reorderComponent]
    );

    // Get insert index based on mouse position
    const getInsertIndex = (mouseY: number): number => {
      if (!canvasRef.current || components.length === 0) return 0;

      const componentElements = Array.from(
        canvasRef.current.querySelectorAll(".component-wrapper")
      ) as HTMLElement[];

      if (componentElements.length === 0) return 0;

      // Check if mouse is above the first component
      const firstRect = componentElements[0].getBoundingClientRect();
      const canvasRect = canvasRef.current.getBoundingClientRect();
      if (mouseY < firstRect.top - canvasRect.top) return 0;

      // Find the appropriate insert index
      for (let i = 0; i < componentElements.length; i++) {
        const rect = componentElements[i].getBoundingClientRect();
        const elementMiddle = rect.top + rect.height / 2 - canvasRect.top;

        if (mouseY < elementMiddle) {
          return i;
        }
      }

      // If we're below all components, insert at the end
      return components.length;
    };

    const handleDragOver = useCallback(
      (e: DragEvent<HTMLDivElement>) => {
        e.preventDefault();

        if (!canvasRef.current) return;

        const canvasRect = canvasRef.current.getBoundingClientRect();
        const mouseY = e.clientY - canvasRect.top;

        // Show drop indicator
        const insertIndex = getInsertIndex(mouseY);

        if (insertIndex === 0) {
          setDropIndicator({ visible: true, position: "top", index: 0 });
        } else if (insertIndex === components.length) {
          setDropIndicator({
            visible: true,
            position: "bottom",
            index: components.length - 1,
          });
        } else {
          const componentElements = Array.from(
            canvasRef.current.querySelectorAll(".component-wrapper")
          ) as HTMLElement[];

          if (componentElements[insertIndex]) {
            const rect = componentElements[insertIndex].getBoundingClientRect();
            const elementTop = rect.top - canvasRect.top;

            if (Math.abs(mouseY - elementTop) < 10) {
              setDropIndicator({
                visible: true,
                position: "top",
                index: insertIndex,
              });
            } else {
              setDropIndicator({
                visible: true,
                position: "bottom",
                index: insertIndex - 1,
              });
            }
          }
        }
      },
      [components.length]
    );

    const handleDragLeave = useCallback(() => {
      setDropIndicator({ visible: false, position: null, index: -1 });
    }, []);

    // Handle right-click for context menu
    const handleContextMenu = useCallback(
      (e: MouseEvent, componentId: string) => {
        if (previewMode) return;
        e.preventDefault();
        setContextMenu({
          visible: true,
          x: e.clientX,
          y: e.clientY,
          componentId,
        });
      },
      [previewMode]
    );

    // Close context menu when clicking elsewhere
    useEffect(() => {
      const handleClickOutside = () => {
        setContextMenu((prev) => ({ ...prev, visible: false }));
      };

      document.addEventListener("click", handleClickOutside);
      return () => {
        document.removeEventListener("click", handleClickOutside);
      };
    }, []);

    // Context menu handlers
    const handleEdit = useCallback(
      (componentId: string) => {
        // Find the component and select it for editing
        const componentToEdit = findComponentById(componentId);
        if (componentToEdit) {
          setSelectedComponent(componentToEdit);
        }
      },
      [findComponentById, setSelectedComponent]
    );

    // Render components recursively
    const renderComponents = (comps: Component[]): JSX.Element[] => {
      return comps.map((component, index) => (
        <div key={component.id} className="component-wrapper relative">
          {dropIndicator.visible &&
            dropIndicator.position === "top" &&
            dropIndicator.index === index && (
              <div className="absolute top-0 left-0 right-0 h-1 bg-primary z-10 -translate-y-1/2"></div>
            )}
          <ComponentRenderer
            component={component}
            isSelected={selectedComponent?.id === component.id}
            onSelect={() => setSelectedComponent(component)}
            onContextMenu={(e: MouseEvent) =>
              handleContextMenu(e, component.id)
            }
            onAddComponent={addComponent}
            isDraggable={!previewMode}
          >
            {component.children && component.children.length > 0
              ? renderComponents(component.children)
              : null}
          </ComponentRenderer>
          {dropIndicator.visible &&
            dropIndicator.position === "bottom" &&
            dropIndicator.index === index && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary z-10 translate-y-1/2"></div>
            )}
        </div>
      ));
    };

    return (
      <div className="flex flex-1 h-full overflow-auto bg-background relative justify-center">
        <div
          className={`transition-all duration-300 ${
            viewport !== "desktop" ? "border-x border-border shadow-sm" : ""
          }`}
          style={{ width: getViewportWidth() }}
        >
          <div
            ref={canvasRef}
            className="min-h-full w-full p-8 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:20px_20px]"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            style={{ backgroundColor: pageBackground }}
          >
            {components.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-muted-foreground text-center">
                  Drag and drop components from the left sidebar to start
                  building
                </p>
              </div>
            ) : (
              <div className="container mx-auto">
                {renderComponents(components)}
                {dropIndicator.visible &&
                  dropIndicator.position === "bottom" &&
                  dropIndicator.index === components.length - 1 && (
                    <div className="h-1 bg-primary w-full my-2"></div>
                  )}
              </div>
            )}
          </div>
        </div>

        {/* Context Menu */}
        {contextMenu.visible && !previewMode && (
          <ContextMenu
            x={contextMenu.x}
            y={contextMenu.y}
            componentId={contextMenu.componentId}
            onEdit={handleEdit}
            onDuplicate={duplicateComponent}
            onMoveUp={moveComponentUp}
            onMoveDown={moveComponentDown}
            onDelete={deleteComponent}
          />
        )}
      </div>
    );
  })
);

EditorCanvas.displayName = "EditorCanvas";

export { EditorCanvas };
