"use client";

import { JSX, memo } from "react";
import { motion } from "framer-motion";
import { X, ExternalLink, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface DeploymentProps {
  id: string;
  name: string;
  url: string;
  createdAt: string;
  status: string;
}

interface DeploymentDialogProps {
  deployment: DeploymentProps;
  onClose: () => void;
}

const DeploymentDialog = memo(function DeploymentDialog({
  deployment,
  onClose,
}: DeploymentDialogProps): JSX.Element {
  const [copied, setCopied] = useState<boolean>(false);

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(deployment.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center">
      <motion.div
        className="bg-background border border-border rounded-lg shadow-lg flex flex-col w-[500px] max-w-[95vw] overflow-hidden"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="text-lg font-semibold">Deployment Successful</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-muted/30 p-4 rounded-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Deployment URL</span>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={handleCopyUrl}
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-green-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
                <Button variant="ghost" size="icon" className="h-6 w-6" asChild>
                  <a
                    href={deployment.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            </div>
            <div className="bg-background border border-border rounded-md p-2 text-sm font-mono overflow-x-auto">
              {deployment.url}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-sm text-muted-foreground">
                Deployment ID
              </span>
              <p className="font-mono text-sm truncate">{deployment.id}</p>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Created At</span>
              <p className="text-sm">{formatDate(deployment.createdAt)}</p>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">Status</span>
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-green-500"></span>
                <p className="text-sm capitalize">{deployment.status}</p>
              </div>
            </div>
            <div>
              <span className="text-sm text-muted-foreground">
                Project Name
              </span>
              <p className="text-sm">{deployment.name}</p>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-border bg-muted/30 flex justify-end">
          <Button variant="default" onClick={onClose}>
            Close
          </Button>
        </div>
      </motion.div>
    </div>
  );
});

export { DeploymentDialog };
