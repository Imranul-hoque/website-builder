"use client";

import type React from "react";
import { useState, memo, useRef, type DragEvent, JSX } from "react";
import { motion } from "framer-motion";
import type { ComponentData } from "@/lib/store";

interface DraggableComponentProps {
  component: ComponentData;
  onDragEnd: () => void;
  children: React.ReactNode;
}

export const DraggableComponent = memo(function DraggableComponent({
  component,
  onDragEnd,
  children,
}: DraggableComponentProps): JSX.Element {
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const draggedRef = useRef<boolean>(false);

  const handleDragStart = (e: DragEvent<HTMLDivElement>) => {
    // Prevent multiple drag starts
    if (draggedRef.current) return;
    draggedRef.current = true;

    // Set a unique identifier for this drag operation
    const dragId = `drag-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    e.dataTransfer.setData("dragId", dragId);
    e.dataTransfer.setData("component", JSON.stringify(component));
    e.dataTransfer.effectAllowed = "copy";

    setIsDragging(true);

    // Clear the drag flag after the drag operation is complete
    window.setTimeout(() => {
      draggedRef.current = false;
    }, 300);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    onDragEnd();
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`w-full ${isDragging ? "opacity-50" : ""}`}
    >
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        {children}
      </motion.div>
    </div>
  );
});
