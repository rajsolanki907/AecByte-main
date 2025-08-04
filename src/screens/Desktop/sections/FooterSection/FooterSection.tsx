import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import { Separator } from "../../../../components/ui/separator";

export const FooterSection = (): JSX.Element => {
  // Product links data
  const productLinks = [
    "Employee database",
    "Payroll",
    "Absences",
    "Time tracking",
    "Shift planner",
    "Recruiting",
  ];

  // Information links data
  const informationLinks = ["FAQ", "Blog", "Support"];

  // Company links data
  const companyLinks = ["About us", "Careers", "Contact us", "Lift Media"];

  // Footer links data
  const footerLinks = ["Terms", "Privacy", "Cookies"];

  return (
    <footer className="w-full bg-[linear-gradient(90deg,rgba(0,194,255,1)_30%,rgba(138,43,226,1)_100%)]">
      <div className="container mx-auto py-12 lg:py-16 px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Product Column */}
          <div className="flex flex-col items-start gap-[9px]">
            <h3 className="font-bold text-white text-lg lg:text-xl leading-7 font-['Poppins',Helvetica] mb-2">
              Product
            </h3>
            {productLinks.map((link, index) => (
              <a
                key={`product-${index}`}
                href="#"
                className="opacity-75 hover:opacity-100 font-normal text-white text-sm lg:text-base leading-normal font-['Poppins',Helvetica] transition-opacity"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Information Column */}
          <div className="flex flex-col items-start gap-2.5">
            <h3 className="font-bold text-white text-lg lg:text-xl leading-7 font-['Poppins',Helvetica] mb-2">
              Information
            </h3>
            {informationLinks.map((link, index) => (
              <a
                key={`info-${index}`}
                href="#"
                className="opacity-75 hover:opacity-100 font-normal text-white text-sm lg:text-base leading-normal font-['Poppins',Helvetica] transition-opacity"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Company Column */}
          <div className="flex flex-col items-start gap-[11px]">
            <h3 className="font-bold text-white text-lg lg:text-xl leading-7 font-['Poppins',Helvetica] mb-2">
              Company
            </h3>
            {companyLinks.map((link, index) => (
              <a
                key={`company-${index}`}
                href="#"
                className="opacity-75 hover:opacity-100 font-normal text-white text-sm lg:text-base leading-normal font-['Poppins',Helvetica] transition-opacity"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Subscribe Card */}
          <Card className="bg-white rounded-2xl p-0 shadow-lg">
            <CardContent className="p-4 lg:p-6">
              <div className="flex flex-col w-full items-start gap-[15px]">
                <h3 className="font-bold text-[#2b2b2b] text-lg lg:text-xl leading-7 font-['Poppins',Helvetica]">
                  Subscribe
                </h3>

                <div className="flex items-center w-full bg-white rounded-lg border-2 border-[#e7e8f2] overflow-hidden">
                  <Input
                    placeholder="Email address"
                    className="border-0 font-['Poppins',Helvetica] font-normal text-[#7a7e92] text-sm focus:ring-0"
                  />
                  <Button
                    type="submit"
                    className="h-11 w-12 p-0 bg-transparent hover:bg-gray-50 transition-colors"
                  >
                    <img
                      className="w-8 h-8"
                      alt="Submit"
                      src="/frame-832.svg"
                    />
                  </Button>
                </div>

                <p className="opacity-60 font-normal text-[#2b2b2b] text-xs lg:text-sm leading-relaxed font-['Poppins',Helvetica]">
                  Hello, we are Luniq. Our mission is to transform the way
                  people experience technology — from cutting-edge hardware and
                  powerful software to next-level gaming — by redefining how we
                  connect with our customers and our team.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Separator className="bg-white opacity-20 my-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <img
            className="w-32 h-12 object-contain"
            alt="Lunio logo"
            src="/lunio-mein-logo-ai-febicon-png-01-1-1.png"
          />

          {/* Footer Links */}
          <div className="flex items-center gap-6 lg:gap-12 my-4 md:my-0">
            {footerLinks.map((link, index) => (
              <a
                key={`footer-${index}`}
                href="#"
                className="font-medium text-white text-sm lg:text-base leading-normal font-['Poppins',Helvetica] hover:opacity-80 transition-opacity"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social Media Icons */}
          <div className="flex items-center">
            <img 
              alt="Social media links" 
              src="/frame-840.svg"
              className="w-auto h-8 lg:h-10"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};
