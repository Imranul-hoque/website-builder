"use client";

import { useState, memo, useCallback, type ChangeEvent } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { JSX } from "react/jsx-runtime";

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
}

const ColorPicker = memo(function ColorPicker({
  color,
  onChange,
}: ColorPickerProps): JSX.Element {
  const [localColor, setLocalColor] = useState<string>(color);

  const handleColorChange = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      const newColor = e.target.value;
      setLocalColor(newColor);
      onChange(newColor);
    },
    [onChange]
  );

  const handlePresetClick = useCallback(
    (presetColor: string) => {
      setLocalColor(presetColor);
      onChange(presetColor);
    },
    [onChange]
  );

  const presetColors: string[] = [
    "#000000",
    "#ffffff",
    "#f44336",
    "#e91e63",
    "#9c27b0",
    "#673ab7",
    "#3f51b5",
    "#2196f3",
    "#03a9f4",
    "#00bcd4",
    "#009688",
    "#4caf50",
    "#8bc34a",
    "#cddc39",
    "#ffeb3b",
    "#ffc107",
    "#ff9800",
    "#ff5722",
    "#795548",
    "#9e9e9e",
  ];

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-start gap-2 border-input"
        >
          <div
            className="h-4 w-4 rounded-sm border border-input"
            style={{ backgroundColor: localColor }}
          />
          <span>{localColor}</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64">
        <div className="space-y-2">
          <div className="flex h-8 items-center gap-2">
            <div
              className="h-8 w-8 rounded-md border border-input"
              style={{ backgroundColor: localColor }}
            />
            <Input
              type="text"
              value={localColor}
              onChange={handleColorChange}
              className="h-8"
            />
          </div>

          <Input
            type="color"
            value={localColor}
            onChange={handleColorChange}
            className="h-8 w-full"
          />

          <div className="grid grid-cols-5 gap-2">
            {presetColors.map((presetColor) => (
              <button
                key={presetColor}
                className="h-6 w-6 rounded-md border border-input"
                style={{ backgroundColor: presetColor }}
                onClick={() => handlePresetClick(presetColor)}
              />
            ))}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
});

export { ColorPicker };
