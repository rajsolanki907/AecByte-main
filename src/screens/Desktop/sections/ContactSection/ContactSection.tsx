import { GlobeIcon, SearchIcon } from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { DarkModeToggle } from "../../../../components/ui/dark-mode-toggle";
import { Input } from "../../../../components/ui/input";
import { cn } from "../../../../lib/utils";

export const ContactSection = (): JSX.Element => {
  return (
    <header className="w-full bg-gradient-to-br from-[rgba(0,194,255,1)] to-[rgba(138,43,226,1)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 py-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-8">
          {/* Logo and Search */}
          <div className="flex flex-col sm:flex-row items-center gap-4 lg:gap-8 w-full lg:w-auto">
            <>
            <img
              className="w-32 h-12 object-contain flex-shrink-0"
              alt="Lunio logo"
              src="src\screens\Desktop\sections\ContactSection\logo lunio.png"
            />

            <div className="relative flex items-center w-full sm:w-auto">
              <Input
                className={cn("w-full", "sm:w-80", "lg:w-96", "h-12", "pl-12", "pr-5", "bg-white", "rounded-full", "border-2", "border-[#4682b4]", "shadow-lg", "font-title-16px-regular", "text-[#4682b4]", "placeholder:text-[#4682b4]/60")}
                placeholder="Search for products"
              />
              <SearchIcon className="absolute left-4 w-6 h-6 text-[#4682b4]" />
            </div>

            </>
          </div>
            
          {/* Right side controls */}
          <div className="flex items-center gap-3 lg:gap-5 flex-shrink-0">
            <DarkModeToggle />

            <img
              className="w-10 h-10 lg:w-12 lg:h-12 hidden sm:block"
              alt="Coin stack"
              src="src\screens\Desktop\sections\ContactSection\coin-stack.svg"
            />

            <Button
              variant="outline"
              className="h-10 lg:h-12 px-4 lg:px-6 bg-white rounded-lg border-2 border-[#7f5af0] shadow-lg font-title-16px-regular text-[#4682b4] hover:bg-gray-50 transition-colors"
            >
              Sign in
            </Button>

            <Button className="h-10 lg:h-12 px-4 lg:px-6 bg-coloursecondary rounded-lg border-2 border-white shadow-lg font-title-16px-regular text-white hover:bg-coloursecondary/90 transition-colors flex items-center gap-2">
              <GlobeIcon className="w-5 h-5" />
              <span className="hidden sm:inline">EN</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
