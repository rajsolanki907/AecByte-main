import {
  ChevronDownIcon,
  MapPinIcon,
  PhoneIcon,
  ShoppingCartIcon,
  StoreIcon,
} from "lucide-react";
import React from "react";
import { Button } from "../../../../components/ui/button";
import { Separator } from "../../../../components/ui/separator";
import { cn } from "../../../../lib/utils";

export const FormSection = (): JSX.Element => {
  return (
    <div className="w-full bg-[linear-gradient(135deg,rgba(0,194,255,1)_40%,rgba(138,43,226,1)_100%)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10 py-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Location */}
          <div className="flex items-center gap-3">
            <MapPinIcon className="w-6 h-6 lg:w-7 lg:h-7 text-white flex-shrink-0" />
            <div className="flex items-center gap-1">
              <span className={cn("font-['Poppins',Helvetica]", "font-normal", "text-white", "text-sm", "lg:text-base")}>
                Deliver to 202020
              </span>
              <ChevronDownIcon className="w-4 h-4 text-white" />
            </div>
          </div>

          {/* Navigation buttons */}
          <div className="flex items-center gap-4 lg:gap-6">
            <Button
              variant="link"
              className="flex items-center gap-2 p-0 h-auto text-white hover:text-white/90 transition-colors"
            >
              <StoreIcon className="w-5 h-5" />
              <span className={cn("font-['Poppins',Helvetica]", "font-normal", "text-sm", "lg:text-base", "hidden", "sm:inline")}>
                Store
              </span>
            </Button>

            <Separator orientation="vertical" className="h-6 bg-white/50 hidden sm:block" />

            <Button
              variant="link"
              className="flex items-center gap-2 p-0 h-auto text-white hover:text-white/90 transition-colors"
            >
              <PhoneIcon className="w-5 h-5" />
              <span className={cn("font-['Poppins',Helvetica]", "font-normal", "text-sm", "lg:text-base", "hidden", "sm:inline")}>
                Contact us
              </span>
            </Button>

            <Separator orientation="vertical" className="h-6 bg-white/50 hidden sm:block" />

            <Button
              variant="link"
              className="flex items-center gap-2 p-0 h-auto text-white hover:text-white/90 transition-colors"
            >
              <ShoppingCartIcon className="w-5 h-5" />
              <span className={cn("font-['Poppins',Helvetica]", "font-normal", "text-sm", "lg:text-base", "hidden", "sm:inline")}>
                Cart
              </span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
