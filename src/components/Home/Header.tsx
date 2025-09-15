import React, { useState } from "react";
import { ThemeToggle } from "../ui/theme-toggle";
import { Logo } from "../ui/logo";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenu,
} from "../ui/navigation-menu";
import { MenuBar } from "../ui/Menubar";
import { Button } from "../ui/button";
import { Bell, Headset, Images, Menu, X } from "lucide-react";
import Link from "next/link";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-transparent backdrop-blur">
      <div className="max-w-9xl mx-auto px-4 sm:px-6">
      <div className="flex items-center justify-between h-16">
        <div className="flex items-center space-x-4 lg:space-x-6">
        <Logo />
        <div className="flex items-center space-x-2">
          <Avatar className="h-7 w-7">
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>BN</AvatarFallback>
          </Avatar>
          <div className="hidden md:block">
          <NavigationMenu>
            <NavigationMenuItem>
            <NavigationMenuTrigger className="text-sm font-medium">
              Benevolentnimbiebon
            </NavigationMenuTrigger>
            </NavigationMenuItem>
          </NavigationMenu>
          </div>
        </div>
        </div>

        <div className="hidden lg:flex flex-1 justify-center max-w-md mx-4">
        <MenuBar />
        </div>

        <div className="flex items-center space-x-2 lg:space-x-3">
        <div className="flex items-center space-x-2 lg:space-x-3">
          <Button variant="outline" size="sm" className="hidden lg:flex">
          <Link href="/gallery" className="flex items-center gap-2">
            <Images className="h-4 w-4" />
            Gallery
          </Link>
          </Button>
          <Button variant="outline" size="sm" className="hidden lg:flex">
          <Link href="/support" className="flex items-center gap-2">
            <Headset className="h-4 w-4" />
            Support
          </Link>
          </Button>
          <Button variant="ghost" size="sm">
          <Bell className="h-4 w-4" />
          </Button>
        </div>

        <ThemeToggle />

        <Avatar className="h-7 w-7 hidden sm:inline-flex">
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>B</AvatarFallback>
        </Avatar>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="sm"
          className="lg:hidden ml-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
          <X className="h-5 w-5" />
          ) : (
          <Menu className="h-5 w-5" />
          )}
        </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-background">
        <div className="py-4 space-y-4">
          {/* Mobile MenuBar */}
          <div className="flex justify-center">
          <MenuBar />
          </div>

          <div className="flex flex-col space-y-2 px-4">
          <Button variant="outline" size="sm" className="justify-start">
            <Link href="/gallery" className="flex items-center gap-2">
            <Images className="h-4 w-4" />
            Gallery
            </Link>
          </Button>
          <Button variant="outline" size="sm" className="justify-start">
            <Link href="/support" className="flex items-center gap-2">
            <Headset className="h-4 w-4" />
            Support
            </Link>
          </Button>
          </div>
        </div>
        </div>
      )}
      </div>
    </header>
  );
};

export default Header;
