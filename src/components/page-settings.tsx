"use client";

import { JSX, memo } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { ColorPicker } from "./color-picker";
import { useBuilderStore } from "@/lib/store";

interface PageSettingsProps {
  onClose? : () => void;
}

const PageSettings = memo(function PageSettings({
  onClose,
}: PageSettingsProps): JSX.Element {
  const pageBackground = useBuilderStore((state) => state.pageBackground);
  const setPageBackground = useBuilderStore((state) => state.setPageBackground);

  return (
    <motion.div
      className="w-80 h-full border-l border-border bg-background overflow-y-auto"
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 300, opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h3 className="font-medium">Page Settings</h3>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={onClose}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="p-4 space-y-6">
        <div className="space-y-2">
          <Label>Page Background</Label>
          <ColorPicker
            color={pageBackground}
            onChange={(color: string) => setPageBackground(color)}
          />
        </div>
      </div>
    </motion.div>
  );
});

export { PageSettings };
