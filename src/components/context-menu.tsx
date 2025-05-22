"use client";

import { useEffect, useRef, memo, type MouseEvent, JSX } from "react";
import { motion } from "framer-motion";
import { Copy, Trash, Edit, ArrowUp, ArrowDown } from "lucide-react";

interface ContextMenuProps {
  x: number;
  y: number;
  componentId: string;
  onEdit: (id: string) => void;
  onDuplicate: (id: string) => void;
  onMoveUp: (id: string) => void;
  onMoveDown: (id: string) => void;
  onDelete: (id: string) => void;
}

interface MenuItem {
  icon: JSX.Element;
  label: string;
  className?: string;
  action: () => void;
}

const ContextMenu = memo(function ContextMenu({
  x,
  y,
  componentId,
  onEdit,
  onDuplicate,
  onMoveUp,
  onMoveDown,
  onDelete,
}: ContextMenuProps): JSX.Element {
  const menuRef = useRef<HTMLDivElement>(null);

  // Adjust position if menu would go off screen
  useEffect(() => {
    if (menuRef.current) {
      const rect = menuRef.current.getBoundingClientRect();
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;

      if (x + rect.width > windowWidth) {
        menuRef.current.style.left = `${windowWidth - rect.width - 10}px`;
      }

      if (y + rect.height > windowHeight) {
        menuRef.current.style.top = `${windowHeight - rect.height - 10}px`;
      }
    }
  }, [x, y]);

  const menuItems: MenuItem[] = [
    {
      icon: <Edit className="h-4 w-4" />,
      label: "Edit",
      action: () => onEdit(componentId),
    },
    {
      icon: <Copy className="h-4 w-4" />,
      label: "Duplicate",
      action: () => onDuplicate(componentId),
    },
    {
      icon: <ArrowUp className="h-4 w-4" />,
      label: "Move Up",
      action: () => onMoveUp(componentId),
    },
    {
      icon: <ArrowDown className="h-4 w-4" />,
      label: "Move Down",
      action: () => onMoveDown(componentId),
    },
    {
      icon: <Trash className="h-4 w-4 text-destructive" />,
      label: "Delete",
      className: "text-destructive hover:bg-destructive/10",
      action: () => onDelete(componentId),
    },
  ];

  return (
    <motion.div
      ref={menuRef}
      className="absolute z-50 min-w-[160px] overflow-hidden rounded-md border border-border bg-popover p-1 shadow-md"
      style={{ left: x, top: y }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.1 }}
    >
      <div className="flex flex-col">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`flex items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none hover:bg-accent hover:text-accent-foreground ${
              item.className || ""
            }`}
            onClick={(e: MouseEvent<HTMLButtonElement>) => {
              e.stopPropagation();
              item.action();
            }}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>
    </motion.div>
  );
});

export { ContextMenu };
