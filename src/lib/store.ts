"use client";

import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { toast } from "sonner";
import { useEffect } from "react";

// Define component types
export interface ComponentProps {
  [key: string]: any;
  style?: Record<string, any>;
  className?: string;
}

export interface Component {
  id: string;
  type: string;
  props: ComponentProps;
  children: Component[];
}

export interface ComponentData {
  type: string;
  label: string;
  defaultProps: ComponentProps;
}

// Helper function to update children recursively
const updateChildrenRecursively = (
  children: Component[],
  parentId: string,
  newComponent: Component
): Component[] => {
  return children.map((child) => {
    if (child.id === parentId) {
      return {
        ...child,
        children: [...child.children, newComponent],
      };
    }

    if (child.children && child.children.length > 0) {
      return {
        ...child,
        children: updateChildrenRecursively(
          child.children,
          parentId,
          newComponent
        ),
      };
    }

    return child;
  });
};

// Helper function to find a component by ID recursively
const findComponentById = (
  components: Component[],
  id: string
): Component | null => {
  for (const component of components) {
    if (component.id === id) {
      return component;
    }
    if (component.children && component.children.length > 0) {
      const found = findComponentById(component.children, id);
      if (found) return found;
    }
  }
  return null;
};

// Helper function to find parent of a component
const findParentComponent = (
  components: Component[],
  id: string,
  parent: Component | null = null
): Component | null => {
  for (const component of components) {
    if (component.id === id) {
      return parent;
    }
    if (component.children && component.children.length > 0) {
      const found = findParentComponent(component.children, id, component);
      if (found) return found;
    }
  }
  return null;
};

// Helper function to delete a component by ID
const deleteComponentById = (
  components: Component[],
  id: string
): Component[] => {
  return components.filter((component) => {
    if (component.id === id) {
      return false;
    }
    if (component.children && component.children.length > 0) {
      component.children = deleteComponentById(component.children, id);
    }
    return true;
  });
};

// Helper function to duplicate a component
const duplicateComponentById = (component: Component): Component => {
  const newId = `component-${Date.now()}`;
  return {
    ...JSON.parse(JSON.stringify(component)),
    id: newId,
  };
};

// Helper function to move a component up in the list
const moveComponentUp = (
  components: Component[],
  id: string,
  parent: Component | null = null
): Component[] => {
  if (!parent) {
    // Component is at the root level
    const index = components.findIndex((c) => c.id === id);
    if (index > 0) {
      const newComponents = [...components];
      const temp = newComponents[index];
      newComponents[index] = newComponents[index - 1];
      newComponents[index - 1] = temp;
      return newComponents;
    }
    return components;
  } else {
    // Component is nested
    return components.map((component) => {
      if (component.id === parent.id) {
        const index = component.children.findIndex((c) => c.id === id);
        if (index > 0) {
          const newChildren = [...component.children];
          const temp = newChildren[index];
          newChildren[index] = newChildren[index - 1];
          newChildren[index - 1] = temp;
          return { ...component, children: newChildren };
        }
      }
      if (component.children && component.children.length > 0) {
        return {
          ...component,
          children: moveComponentUp(component.children, id, parent),
        };
      }
      return component;
    });
  }
};

// Helper function to move a component down in the list
const moveComponentDown = (
  components: Component[],
  id: string,
  parent: Component | null = null
): Component[] => {
  if (!parent) {
    // Component is at the root level
    const index = components.findIndex((c) => c.id === id);
    if (index < components.length - 1) {
      const newComponents = [...components];
      const temp = newComponents[index];
      newComponents[index] = newComponents[index + 1];
      newComponents[index + 1] = temp;
      return newComponents;
    }
    return components;
  } else {
    // Component is nested
    return components.map((component) => {
      if (component.id === parent.id) {
        const index = component.children.findIndex((c) => c.id === id);
        if (index < component.children.length - 1) {
          const newChildren = [...component.children];
          const temp = newChildren[index];
          newChildren[index] = newChildren[index + 1];
          newChildren[index + 1] = temp;
          return { ...component, children: newChildren };
        }
      }
      if (component.children && component.children.length > 0) {
        return {
          ...component,
          children: moveComponentDown(component.children, id, parent),
        };
      }
      return component;
    });
  }
};

// Helper function to update a component recursively
const updateComponentRecursive = (
  components: Component[],
  updatedComponent: Component
): Component[] => {
  return components.map((comp) => {
    if (comp.id === updatedComponent.id) {
      return updatedComponent;
    }
    if (comp.children && comp.children.length > 0) {
      return {
        ...comp,
        children: updateComponentRecursive(comp.children, updatedComponent),
      };
    }
    return comp;
  });
};

// Helper function to reorder a component to a specific position
const reorderComponentToPosition = (
  components: Component[],
  componentId: string,
  targetIndex: number
): Component[] => {
  // Find the component to move
  const componentToMove = findComponentById(components, componentId);
  if (!componentToMove) return components;

  // Find the parent of the component
  const parent = findParentComponent(components, componentId);

  // Remove the component from its current position
  let sourceComponents: Component[];
  if (!parent) {
    // Component is at root level
    sourceComponents = components.filter((c) => c.id !== componentId);
  } else {
    // Component is nested, don't change the structure
    return components;
  }

  // Insert the component at the target position
  const newComponents = [...sourceComponents];
  newComponents.splice(targetIndex, 0, componentToMove);

  return newComponents;
};

// Global state to track the current drag operation
export interface DragStateType {
  isDragging: boolean;
  currentComponent: ComponentData | null;
  draggedComponentId: string | null;
  reset: () => void;
}

export const DragState: DragStateType = {
  isDragging: false,
  currentComponent: null,
  draggedComponentId: null,
  reset() {
    this.isDragging = false;
    this.currentComponent = null;
    this.draggedComponentId = null;
  },
};

// Define the store type
export type BuilderStore = {
  // Canvas state
  components: Component[];
  selectedComponent: Component | null;
  viewport: "mobile" | "tablet" | "desktop";
  pageBackground: string;
  previewMode: boolean;
  lastSaved: number | null;

  // History state
  history: Component[][];
  historyIndex: number;
  isUpdatingFromHistory: boolean;

  // Actions
  setComponents: (components: Component[]) => void;
  setSelectedComponent: (component: Component | null) => void;
  setViewport: (viewport: "mobile" | "tablet" | "desktop") => void;
  setPageBackground: (color: string) => void;
  setPreviewMode: (mode: boolean) => void;
  saveState: () => void;

  addComponent: (
    componentData: ComponentData,
    parentId?: string | null,
    insertIndex?: number
  ) => Component;
  updateComponent: (updatedComponent: Component) => void;
  deleteComponent: (componentId: string) => void;
  duplicateComponent: (componentId: string) => void;
  moveComponentUp: (componentId: string) => void;
  moveComponentDown: (componentId: string) => void;
  reorderComponent: (componentId: string, targetIndex: number) => void;

  undo: () => void;
  redo: () => void;

  // Utility functions
  findComponentById: (id: string) => Component | null;
};

// Create the store
export const useBuilderStore = create<BuilderStore>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        components: [],
        selectedComponent: null,
        viewport: "desktop" as BuilderStore["viewport"],
        pageBackground: "#ffffff",
        previewMode: false,
        lastSaved: null,

        history: [[]],
        historyIndex: 0,
        isUpdatingFromHistory: false,

        // Actions
        setComponents: (components) => {
          set({ components });

          // Update history if not updating from history
          if (!get().isUpdatingFromHistory) {
            const newHistory = [
              ...get().history.slice(0, get().historyIndex + 1),
              JSON.parse(JSON.stringify(components)),
            ];
            set({ history: newHistory, historyIndex: get().historyIndex + 1 });
          }
        },

        setSelectedComponent: (component) =>
          set({ selectedComponent: component }),

        setViewport: (viewport) => set({ viewport }),

        setPageBackground: (color) => set({ pageBackground: color }),

        setPreviewMode: (mode) => set({ previewMode: mode }),

        saveState: () => {
          set({ lastSaved: Date.now() });
        },

        addComponent: (componentData, parentId = null, insertIndex) => {
          const newComponent: Component = {
            id: `component-${Date.now()}`,
            type: componentData.type,
            props: { ...componentData.defaultProps },
            children: [],
          };

          let updatedComponents: Component[];
          const currentComponents = [...get().components];

          // If we're adding to a parent component
          if (parentId) {
            updatedComponents = currentComponents.map((comp) => {
              if (comp.id === parentId) {
                return {
                  ...comp,
                  children: [...comp.children, newComponent],
                };
              }

              // Check for nested children
              if (comp.children && comp.children.length > 0) {
                return {
                  ...comp,
                  children: updateChildrenRecursively(
                    comp.children,
                    parentId,
                    newComponent
                  ),
                };
              }

              return comp;
            });
          } else {
            // Add to root level at specific index or at the end
            if (
              typeof insertIndex === "number" &&
              insertIndex >= 0 &&
              insertIndex <= currentComponents.length
            ) {
              updatedComponents = [...currentComponents];
              updatedComponents.splice(insertIndex, 0, newComponent);
            } else {
              updatedComponents = [...currentComponents, newComponent];
            }
          }

          set({ components: updatedComponents });

          // Update history
          const newHistory = [
            ...get().history.slice(0, get().historyIndex + 1),
            JSON.parse(JSON.stringify(updatedComponents)),
          ];
          set({ history: newHistory, historyIndex: get().historyIndex + 1 });

          toast.success(`Added ${componentData.label} to the canvas`);

          return newComponent;
        },

        updateComponent: (updatedComponent) => {
          const currentComponents = [...get().components];
          const updatedComponents = updateComponentRecursive(
            currentComponents,
            updatedComponent
          );

          set({ components: updatedComponents });

          // Update history
          const newHistory = [
            ...get().history.slice(0, get().historyIndex + 1),
            JSON.parse(JSON.stringify(updatedComponents)),
          ];
          set({ history: newHistory, historyIndex: get().historyIndex + 1 });
        },

        deleteComponent: (componentId) => {
          const currentComponents = [...get().components];
          const updatedComponents = deleteComponentById(
            currentComponents,
            componentId
          );

          set({ components: updatedComponents });

          // If the deleted component was selected, clear selection
          if (
            get().selectedComponent &&
            get().selectedComponent?.id === componentId
          ) {
            set({ selectedComponent: null });
          }

          // Update history
          const newHistory = [
            ...get().history.slice(0, get().historyIndex + 1),
            JSON.parse(JSON.stringify(updatedComponents)),
          ];
          set({ history: newHistory, historyIndex: get().historyIndex + 1 });

          toast.success(`The component has been removed from the canvas`);
        },

        duplicateComponent: (componentId) => {
          const component = findComponentById(get().components, componentId);
          if (!component) return;

          const duplicatedComponent = duplicateComponentById(component);
          const parent = findParentComponent(get().components, componentId);

          let updatedComponents: Component[];

          if (!parent) {
            // Component is at root level
            const index = get().components.findIndex(
              (c) => c.id === componentId
            );
            updatedComponents = [...get().components];
            updatedComponents.splice(index + 1, 0, duplicatedComponent);
          } else {
            // Component is nested
            updatedComponents = get().components.map((comp) => {
              if (comp.id === parent.id) {
                const index = comp.children.findIndex(
                  (c) => c.id === componentId
                );
                const newChildren = [...comp.children];
                newChildren.splice(index + 1, 0, duplicatedComponent);
                return { ...comp, children: newChildren };
              }
              if (comp.children && comp.children.length > 0) {
                return {
                  ...comp,
                  children: updateChildrenRecursively(
                    comp.children,
                    parent.id,
                    duplicatedComponent
                  ),
                };
              }
              return comp;
            });
          }

          set({ components: updatedComponents });

          // Update history
          const newHistory = [
            ...get().history.slice(0, get().historyIndex + 1),
            JSON.parse(JSON.stringify(updatedComponents)),
          ];
          set({ history: newHistory, historyIndex: get().historyIndex + 1 });

          toast.success(`A copy of the component has been created`);
        },

        moveComponentUp: (componentId) => {
          const parent = findParentComponent(get().components, componentId);
          const updatedComponents = moveComponentUp(
            get().components,
            componentId,
            parent
          );

          set({ components: updatedComponents });

          // Update history
          const newHistory = [
            ...get().history.slice(0, get().historyIndex + 1),
            JSON.parse(JSON.stringify(updatedComponents)),
          ];
          set({ history: newHistory, historyIndex: get().historyIndex + 1 });
        },

        moveComponentDown: (componentId) => {
          const parent = findParentComponent(get().components, componentId);
          const updatedComponents = moveComponentDown(
            get().components,
            componentId,
            parent
          );

          set({ components: updatedComponents });

          // Update history
          const newHistory = [
            ...get().history.slice(0, get().historyIndex + 1),
            JSON.parse(JSON.stringify(updatedComponents)),
          ];
          set({ history: newHistory, historyIndex: get().historyIndex + 1 });
        },

        reorderComponent: (componentId, targetIndex) => {
          const updatedComponents = reorderComponentToPosition(
            get().components,
            componentId,
            targetIndex
          );

          set({ components: updatedComponents });

          // Update history
          const newHistory = [
            ...get().history.slice(0, get().historyIndex + 1),
            JSON.parse(JSON.stringify(updatedComponents)),
          ];
          set({ history: newHistory, historyIndex: get().historyIndex + 1 });

          toast.success(`The component has been repositioned`);
        },

        undo: () => {
          if (get().historyIndex > 0) {
            set({ isUpdatingFromHistory: true });
            const newIndex = get().historyIndex - 1;
            set({
              historyIndex: newIndex,
              components: JSON.parse(JSON.stringify(get().history[newIndex])),
              selectedComponent: null,
              isUpdatingFromHistory: false,
            });
          }
        },

        redo: () => {
          if (get().historyIndex < get().history.length - 1) {
            set({ isUpdatingFromHistory: true });
            const newIndex = get().historyIndex + 1;
            set({
              historyIndex: newIndex,
              components: JSON.parse(JSON.stringify(get().history[newIndex])),
              selectedComponent: null,
              isUpdatingFromHistory: false,
            });
          }
        },

        // Utility functions
        findComponentById: (id) => findComponentById(get().components, id),
      }),
      {
        name: "website-builder-storage",
        partialize: (state) => ({
          components: state.components,
          pageBackground: state.pageBackground,
          lastSaved: state.lastSaved,
        }),
      }
    )
  )
);

// Hook to set up auto-save functionality
export function useAutoSave(): void {
  const saveState = useBuilderStore((state) => state.saveState);

  useEffect(() => {
    // Set up auto-save interval (every 10 seconds)
    const intervalId = setInterval(() => {
      saveState();
    }, 10000);

    // Clean up interval on unmount
    return () => clearInterval(intervalId);
  }, [saveState]);
}
