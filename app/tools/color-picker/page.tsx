"use client";

import { useLanguage } from '@/components/language'
import { ToolLayout } from "@/components/tool-layout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Check, Copy, Palette } from "lucide-react";
import { useState } from "react";
import { KnowledgeSection } from "@/components/knowledge-section";
import guide from "./knowledge.md";

export default function ColorPickerPage() {
  const { t } = useLanguage()
  const [color, setColor] = useState("#8b5cf6");
  const [copied, setCopied] = useState<string | null>(null);

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: Number.parseInt(result[1], 16),
          g: Number.parseInt(result[2], 16),
          b: Number.parseInt(result[3], 16),
        }
      : null;
  };

  const hexToHsl = (hex: string) => {
    const rgb = hexToRgb(hex);
    if (!rgb) return null;

    const r = rgb.r / 255;
    const g = rgb.g / 255;
    const b = rgb.b / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0,
      s = 0,
      l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

      switch (max) {
        case r:
          h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
          break;
        case g:
          h = ((b - r) / d + 2) / 6;
          break;
        case b:
          h = ((r - g) / d + 4) / 6;
          break;
      }
    }

    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    };
  };

  const rgb = hexToRgb(color);
  const hsl = hexToHsl(color);

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const hex = rgb ? "#" + color.replace(/^#/, "").toUpperCase() : "";
  const formats = [
    {
      label: "HEX",
      value: hex,
    },
    { label: "RGB", value: rgb ? `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})` : "" },
    { label: "HSL", value: hsl ? `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)` : "" },
  ];

  return (
    <ToolLayout
      title="Color picker"
      description="Pick a color and copy its HEX, RGB or HSL value"
      icon={Palette}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Card className="gap-4 p-4 sm:p-6 overflow-hidden">
          <div
            className="rounded-lg h-32 md:h-44 w-full transition-colors"
            style={{ backgroundColor: hex }}
          />

          <div className="space-y-4">
            <div>
              <Label htmlFor="color-picker" className="mb-2 block">
                {t("Pick a color")}
              </Label>
              <Input
                id="color-picker"
                type="color"
                value={hex || "#000000"}
                onChange={(e) => setColor(e.target.value)}
                className="cursor-pointer h-12 w-full"
              />
            </div>

            <div>
              <Label htmlFor="color-input" className="mb-2 block">
                {t("HEX code")}
              </Label>
              <Input
                id="color-input"
                type="text"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                aria-invalid={!rgb}
                aria-describedby={!rgb ? "hex-error" : undefined}
                placeholder="#8b5cf6"
                className="font-mono"
              />
              {!rgb && (
                <p className="text-sm mt-2 text-destructive" id="hex-error">
                  {t("Enter six hex digits, such as #8b5cf6.")}
                </p>
              )}
            </div>
          </div>
        </Card>

        <Card className="p-4 sm:p-6">
          <h2 className="font-semibold text-lg">{t("Color formats")}</h2>
          <div className="space-y-3">
            {formats.map((format) => (
              <div
                key={format.label}
                className="bg-muted rounded-lg flex p-4 gap-4 items-center justify-between"
              >
                <div className="flex-1">
                  <p className="font-medium text-xs text-muted-foreground mb-1">
                    {format.label}
                  </p>
                  <p className="font-mono text-sm">{format.value}</p>
                </div>
                <Button
                  variant="outline"
                  size="icon"
                  disabled={!rgb}
                  aria-label={`Copy ${format.label}`}
                  onClick={() => copyToClipboard(format.value, format.label)}
                >
                  {copied === format.label ? (
                    <Check className="h-4 text-green-600 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <KnowledgeSection markdown={guide} />
    </ToolLayout>
  );
}
