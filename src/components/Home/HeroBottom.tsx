"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ImageIcon,
  Video,
  Wand2,
  ChevronDown,
  MicVocal,
  DraftingCompass,
  PersonStanding,
  Palette,
} from "lucide-react";

const tools = [
  {
    icon: ImageIcon,
    title: "Image",
    description:
      "Generate complex images with the latest raw and powerful models.",
    badge: "NEW",
    badgeVariant: "blue" as const,
    className: "bg-[#51697C] text-white",
  },
  {
    icon: Video,
    title: "Video",
    description: "Create stunning videos with AI-powered generation.",
    badge: null,
    badgeVariant: null,
    className: "bg-[#F6AC16] text-white",
  },
  {
    icon: Wand2,
    title: "Realtime",
    description: "Experience instant AI generation with real-time feedback.",
    badge: null,
    badgeVariant: null,
    className: "bg-[#38AFEF] text-white",
  },
  {
    icon: Wand2,
    title: "Enhancer",
    description: "Improve quality and resolution of your content.",
    badge: "NEW",
    badgeVariant: "blue" as const,
    className: "bg-[#737373] text-white",
  },
  {
    icon: DraftingCompass,
    title: "Edit",
    description: "Add objects, change style, or expand photos and generations.",
    badge: "NEW",
    badgeVariant: "blue" as const,
    className: "bg-[#593587] text-white",
  },
  {
    icon: MicVocal,
    title: "Video Lipsync",
    description: "Lip sync any video to any audio.",
    badge: "NEW",
    badgeVariant: "blue" as const,
    className: "bg-[#6C9792] text-white",
  },
  {
    icon: PersonStanding,
    title: "Motion Transfer",
    description: "Apply motion patterns from reference videos to new content.",
    badge: "NEW",
    badgeVariant: "blue" as const,
    className: "bg-[#17191A] text-white",
  },

  {
    icon: Palette,
    title: "Train",
    description: "Create custom models trained on your specific data.",
    badge: null,
    badgeVariant: null,
    className: "bg-[#B1B4C4] text-white",
  },
];

export function HeroBottom() {
  return (
    <section className="max-w-9xl w-full px-4 sm:px-6 lg:px-10 py-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Generate</h2>
        <Button
          variant="ghost"
          size="sm"
          className="text-blue-500 hover:text-blue-600"
        >
          <ChevronDown className="mr-1 h-4 w-4" />
          View all
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {tools.map((tool, index) => (
          <div key={index} className="group cursor-pointer transition-all">
            <div className="p-4">
              <div className="flex items-start gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                    tool.className || "bg-muted"
                  }`}
                >
                  <tool.icon className="h-5 w-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-sm">{tool.title}</h3>
                    {tool.badge && (
                      <Badge
                        variant={tool.badgeVariant}
                        className="text-xs px-1.5 py-0.5 h-5"
                      >
                        {tool.badge}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {tool.description}
                  </p>
                </div>
                <Button variant="secondary" size="sm" className="rounded-full">
                  Open
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
