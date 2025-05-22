"use client";

import { JSX, useEffect } from "react";
import { ComponentPanel } from "./component-panel";
import { EditorCanvas } from "./editor-canvas";
import { StylePanel } from "./style-panel";
import { EditorTopbar } from "./editor-topbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { useBuilderStore, useAutoSave, Component } from "@/lib/store";
import { AnimatePresence } from "framer-motion";
import { PageSettings } from "./page-settings";
import { PreviewModal } from "./preview-modal";
import { useParams } from "next/navigation";
import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";

export default function WebsiteBuilder(): JSX.Element {

  const params = useParams();
  const trpc = useTRPC();
  const { data } = useQuery(trpc.editor.get.queryOptions({ pageId : params.pageId as string }))
  // Set up auto-save
  useAutoSave();

  // Get state from Zustand store
  const setComponents = useBuilderStore((state) => state.setComponents);
  const selectedComponent = useBuilderStore((state) => state.selectedComponent);
  const viewport = useBuilderStore((state) => state.viewport);
  const previewMode = useBuilderStore((state) => state.previewMode);
  const canUndo = useBuilderStore((state) => state.historyIndex > 0);
  const canRedo = useBuilderStore(
    (state) => state.historyIndex < state.history.length - 1
  );
  const lastSaved = useBuilderStore((state) => state.lastSaved);

  // Get actions from Zustand store
  const setViewport = useBuilderStore((state) => state.setViewport);
  const setPreviewMode = useBuilderStore((state) => state.setPreviewMode);
  const undo = useBuilderStore((state) => state.undo);
  const redo = useBuilderStore((state) => state.redo);
  const addComponent = useBuilderStore((state) => state.addComponent);
  const updateComponent = useBuilderStore((state) => state.updateComponent);
  const saveState = useBuilderStore((state) => state.saveState);

  // Handle keyboard shortcuts


  useEffect(() => {
    if (data?.content) {
      const parsedComponents = data.content as unknown as Component[]
      setComponents(parsedComponents);
    }
  },[data?.content])


  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Undo: Ctrl/Cmd + Z
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      }
      // Redo: Ctrl/Cmd + Y or Ctrl/Cmd + Shift + Z
      if (
        (e.ctrlKey || e.metaKey) &&
        (e.key === "y" || (e.key === "z" && e.shiftKey))
      ) {
        e.preventDefault();
        redo();
      }
      // Save: Ctrl/Cmd + S
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault();
        saveState();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [undo, redo, saveState]);

  // Format the last saved time
  const formatLastSaved = (): string | null => {
    if (!lastSaved) return null;

    const date = new Date(lastSaved);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
      <SidebarProvider>
        <div className="flex h-screen w-full flex-col overflow-hidden bg-background">
          {/* Top Bar */}
          <EditorTopbar
            onUndo={undo}
            onRedo={redo}
            canUndo={canUndo}
            canRedo={canRedo}
            onViewportChange={setViewport}
            currentViewport={viewport}
            onPreview={() => setPreviewMode(true)}
          />

          <div className="flex flex-1 overflow-hidden">
            {/* Left Sidebar - Component Panel */}
            <ComponentPanel onAddComponent={addComponent} />

            {/* Center Editor Canvas */}
            <div className="flex flex-col flex-1">
              <EditorCanvas viewport={viewport} />

              {/* Auto-save indicator */}
              {lastSaved && (
                <div className="h-6 px-2 text-xs text-muted-foreground flex items-center justify-end border-t border-border">
                  Last saved: {formatLastSaved()}
                </div>
              )}
            </div>

            {/* Right Sidebar - Style Panel */}
            <AnimatePresence>
              {selectedComponent && !previewMode && (
                <StylePanel
                  component={selectedComponent}
                  onUpdateComponent={updateComponent}
                />
              )}
              {!selectedComponent && !previewMode && <PageSettings />}
            </AnimatePresence>
          </div>

          {/* Preview Modal */}
          {previewMode && (
            <PreviewModal onClose={() => setPreviewMode(false)} />
          )}
        </div>
      </SidebarProvider>
  );
}
