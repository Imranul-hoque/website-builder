"use client";
import { JSX, memo, useState } from "react";
import { motion } from "framer-motion";
import {
  Undo2,
  Redo2,
  Smartphone,
  Tablet,
  Monitor,
  Eye,
  Upload,
  Sun,
  Moon,
  Loader2,
  Save,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useTheme } from "next-themes";
import { useBuilderStore } from "@/lib/store";
import { DeploymentDialog } from "./deployment-dialog";
import { useTRPC } from "@/trpc/client";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useParams } from "next/navigation";

interface EditorTopbarProps {
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onViewportChange: (viewport: "mobile" | "tablet" | "desktop") => void;
  currentViewport: "mobile" | "tablet" | "desktop";
  onPreview: () => void;
}

interface DeploymentResult {
  id: string;
  name: string;
  url: string;
  createdAt: string;
  status: string;
}

const EditorTopbar = memo(function EditorTopbar({
  onUndo,
  onRedo,
  canUndo,
  canRedo,
  onViewportChange,
  currentViewport,
  onPreview,
}: EditorTopbarProps): JSX.Element {

  const trpc = useTRPC();
  const params = useParams();
  const { mutate } = useMutation(trpc.editor.create.mutationOptions());
  const { theme, setTheme } = useTheme();
  const [isDeploying, setIsDeploying] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [deploymentResult, setDeploymentResult] =
    useState<DeploymentResult | null>(null);
  const [showDeploymentDialog, setShowDeploymentDialog] =
    useState<boolean>(false);

  const components = useBuilderStore((state) => state.components);
  const setComponents = useBuilderStore((state) => state.setComponents);
  const pageBackground = useBuilderStore((state) => state.pageBackground);

  // Handle viewport change with validation
  const handleViewportChange = (value: string | undefined) => {
    if (
      value &&
      (value === "mobile" || value === "tablet" || value === "desktop") &&
      value !== currentViewport
    ) {
      onViewportChange(value as "mobile" | "tablet" | "desktop");
    }
  };

  // Toggle theme
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  // Handle manual save
  const handleManualSave = () => {
     try {
       mutate({
         pageId: params.pageId as string,
         content : components
       }, {
         onSuccess() {
           toast.success("Content Saved!")
           setComponents([]);
         },
         onError() {
           toast.error("Something went wrong")
         }
       })
       
     } catch (error : any) {
      toast.success(error.message)
     }
  };

  // Handle deployment
  const handleDeploy = async () => {
    if (components.length === 0) {
      alert("You need to add components to your website before deploying.");
      return;
    }

    setIsDeploying(true);

    try {
      const response = await fetch("/api/deploy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          components,
          pageBackground,
          projectName: "website-builder-project",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setDeploymentResult(result.deployment);
        setShowDeploymentDialog(true);
      } else {
        alert(`Deployment failed: ${result.error || "Unknown error"}`);
      }
    } catch (error) {
      console.error("Deployment error:", error);
      alert(
        `Deployment failed: ${(error as Error).message || "Unknown error"}`
      );
    } finally {
      setIsDeploying(false);
    }
  };

  return (
    <>
      <motion.div
        className="flex h-14 w-full items-center justify-between border-b border-border bg-background px-4"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center space-x-2">
          <TooltipProvider delayDuration={300}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onUndo}
                  disabled={!canUndo}
                  className="h-8 w-8"
                >
                  <Undo2 className="h-4 w-4" />
                  <span className="sr-only">Undo</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Undo (Ctrl+Z)</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider delayDuration={300}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onRedo}
                  disabled={!canRedo}
                  className="h-8 w-8"
                >
                  <Redo2 className="h-4 w-4" />
                  <span className="sr-only">Redo</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Redo (Ctrl+Y)</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <Separator orientation="vertical" className="mx-2 h-6" />

          <ToggleGroup
            type="single"
            value={currentViewport}
            onValueChange={handleViewportChange}
            className="flex"
          >
            <ToggleGroupItem value="mobile" aria-label="Mobile view">
              <Smartphone className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="tablet" aria-label="Tablet view">
              <Tablet className="h-4 w-4" />
            </ToggleGroupItem>
            <ToggleGroupItem value="desktop" aria-label="Desktop view">
              <Monitor className="h-4 w-4" />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        <div className="flex items-center space-x-2">
          <TooltipProvider delayDuration={300}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleTheme}
                  className="h-8 w-8"
                >
                  {theme === "dark" ? (
                    <Sun className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )}
                  <span className="sr-only">Toggle Theme</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Toggle Theme</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <TooltipProvider delayDuration={300}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleManualSave}
                  className="h-8 w-8"
                >
                  {isSaving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  <span className="sr-only">Save</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Save (Ctrl+S)</TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <Button
            variant="outline"
            size="sm"
            onClick={onPreview}
            className="gap-1"
          >
            <Eye className="h-4 w-4" />
            Preview
          </Button>
          <Button
            variant="default"
            size="sm"
            className="gap-1"
            onClick={handleDeploy}
            disabled={isDeploying}
          >
            {isDeploying ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Upload className="h-4 w-4" />
            )}
            {isDeploying ? "Deploying..." : "Publish"}
          </Button>
        </div>
      </motion.div>

      {showDeploymentDialog && deploymentResult && (
        <DeploymentDialog
          deployment={deploymentResult}
          onClose={() => setShowDeploymentDialog(false)}
        />
      )}
    </>
  );
});

export { EditorTopbar };
