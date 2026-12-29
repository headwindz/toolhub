"use client";

import { useLanguage } from "@/components/language";
import { Badge } from "@/components/ui/badge";
import type { LucideIcon } from "lucide-react";

interface ToolLayoutProps {
  title: string;
  description: string;
  icon: LucideIcon;
  compact?: boolean;
  badges?: { label: string; icon?: LucideIcon }[];
  children: React.ReactNode;
}

export function ToolLayout({
  title,
  description,
  icon: Icon,
  compact = true,
  badges = [],
  children,
}: ToolLayoutProps) {
  const { t } = useLanguage();
  return (
    <div className={compact ? "space-y-4" : "mx-auto max-w-[1440px] space-y-6"}>
      <div className="flex items-start justify-between">
        <div className={compact ? "flex gap-3 items-center" : "flex gap-4 items-start"}>
          <div className={`bg-primary/10 flex rounded-xl shrink-0 text-primary items-center justify-center ${compact ? "size-10" : "size-12"}`}>
            <Icon className={compact ? "size-6" : "size-7"} />
          </div>
          <div>
            <div className="flex gap-2 items-center">
              <h1 className={`font-bold tracking-tight ${compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"}`}>{t(title)}</h1>
            </div>
            <p className={`text-sm text-muted-foreground ${compact ? "" : "mt-1"}`}>{t(description)}</p>
            {badges.length > 0 && (
              <div className="hidden lg:flex mt-1.5 flex-wrap gap-2">
                {badges.map((badge, index) => (
                  <Badge key={index} variant="outline" className="font-normal">
                    {badge.icon && <badge.icon className="h-3 mr-1 w-3" />}
                    {t(badge.label)}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4">{children}</div>
    </div>
  );
}
