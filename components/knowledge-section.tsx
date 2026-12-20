"use client";

import { CommonCollapsible } from "@/components/common-collapsible";
import { Card } from "@/components/ui/card";
import { ReactNode } from "react";

interface KnowledgeSectionProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function KnowledgeSection({
  title,
  description,
  children,
}: KnowledgeSectionProps) {
  return (
    <Card className="tool-guide overflow-hidden">
      <CommonCollapsible defaultOpen title={title} description={description}>
        <div className="tool-guide-content space-y-5 text-sm leading-relaxed p-4 sm:p-6">
          {children}
        </div>
      </CommonCollapsible>
    </Card>
  );
}
