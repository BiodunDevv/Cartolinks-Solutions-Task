import React from "react";
import { Button } from "../ui/button";
import {
  ChevronFirst,
  CreditCard,
  GalleryHorizontalEnd,
} from "lucide-react";

const Footer = () => {
  return (
    <>
      <section className="max-w-9xl w-full px-4 sm:px-6 lg:px-10 py-1">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold">Gallery</h2>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              className="text-muted-foreground hover:text-muted-foreground/80"
            >
              <GalleryHorizontalEnd className="mr-1 h-4 w-4" />
              Legal
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-muted-foreground hover:text-muted-foreground/80"
            >
              <CreditCard className="mr-1 h-4 w-4" />
              Pricing
            </Button>
          </div>
        </div>
      </section>

      <div className="bg-black/80 backdrop-blur-sm border-t border-border py-4 px-4 sm:px-8">
        <div className="max-w-9xl w-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <span className="text-primary-foreground text-xl font-bold">
                <ChevronFirst className="h-6 w-6" />
              </span>
            </div>
            <span className="font-semibold text-white text-xl">Krea AI</span>
          </div>

          <div className="text-xl text-white">
            Curated by <span className="font-medium">Mobbin</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Footer;
