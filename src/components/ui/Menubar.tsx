"use client";

import React, { useState } from "react";

import {
  Brush,
  DraftingCompass,
  Folder,
  Home,
  Images,
  Video,
  Camera,
  Wand2,
} from "lucide-react";

export type IconProps = React.HTMLAttributes<SVGElement>;

export function MenuBar() {
  const [activeItem, setActiveItem] = useState("home");

  const menuItems = [
    { id: "home", icon: "home", description: "Go to home" },
    { id: "images", icon: "images", description: "Browse images" },
    { id: "video", icon: "video", description: "Video tools" },
    { id: "brush", icon: "brush", description: "Digital painting" },
    { id: "palette", icon: "palette", description: "Design tools" },
    { id: "compass", icon: "compass", description: "3D modeling" },
    { id: "folder", icon: "folder", description: "File manager" },
  ];

  return (
    <div className="relative bg-muted/50 p-1 rounded-lg border border-border shadow-sm">
      <div className="flex space-x-1">
        {menuItems.map((item) => (
          <div
            key={item.id}
            className={`relative px-3 py-2 rounded-md cursor-pointer transition-colors duration-200 ${
              activeItem === item.id
                ? "bg-background shadow-md"
                : "hover:bg-muted-foreground/10"
            }`}
            onClick={() => setActiveItem(item.id)}
            title={item.description}
          >
            <div className="w-4 h-4 flex items-center gap-2">
              {Icons[item.icon as keyof typeof Icons]({
                className: `size-full ${
                  activeItem === item.id ? "text-primary" : "text-primary"
                }`,
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const Icons = {
  home: (props: IconProps) => <Home {...props} />,
  images: (props: IconProps) => <Images {...props} />,
  video: (props: IconProps) => <Video {...props} />,
  brush: (props: IconProps) => <Wand2 {...props} />,
  camera: (props: IconProps) => <Camera {...props} />,
  palette: (props: IconProps) => <Brush {...props} />,
  compass: (props: IconProps) => <DraftingCompass {...props} />,
  folder: (props: IconProps) => <Folder {...props} />,
};
