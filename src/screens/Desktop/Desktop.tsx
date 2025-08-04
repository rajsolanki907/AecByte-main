import React from "react";
import { ContactSection } from "./sections/ContactSection";
import { FooterSection } from "./sections/FooterSection";
import { FormSection } from "./sections/FormSection";
import { NavigationSection } from "./sections/NavigationSection";
import { ProductInfoSection } from "./sections/ProductInfoSection";
import { SubscriptionSection } from "./sections/SubscriptionSection";

export const Desktop = (): JSX.Element => {

  return (
    <div className="bg-white flex flex-col items-center w-full min-h-screen">
      <div className="bg-white w-full max-w-7xl mx-auto">
        {/* Top sections */}
        <ContactSection />
        <NavigationSection />
        <FormSection />

        {/* Middle sections - responsive layout */}
        <div className="flex flex-col lg:flex-row w-full gap-6 p-4 lg:p-8">
          <div className="w-full lg:w-1/3 xl:w-1/4">
            <SubscriptionSection />
          </div>
          <div className="w-full lg:w-2/3 xl:w-3/4">
            <ProductInfoSection />
          </div>
        </div>

        {/* Footer section */}
        <FooterSection />
      </div>
    </div>
  );
};
