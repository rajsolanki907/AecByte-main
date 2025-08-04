import React from "react";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Input } from "../../../../components/ui/input";
import { Textarea } from "../../../../components/ui/textarea";

export const ProductInfoSection = (): JSX.Element => {
  // Form field data with required indicators
  const formFields = [
    { id: "name", placeholder: "Your Name *", required: true },
    { id: "email", placeholder: "Your Email *", required: true },
    { id: "phone", placeholder: "Your Phone *", required: true },
  ];

  return (
    <Card className="w-full mx-auto rounded-xl shadow-lg bg-app-primary border-0">
      <CardContent className="p-0">
        <form className="flex flex-col gap-6 lg:gap-8 p-6 lg:p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {formFields.map((field) => (
              <div key={field.id} className="w-full">
                <Input
                  id={field.id}
                  placeholder={field.placeholder}
                  className="h-12 lg:h-14 bg-app-secondary rounded-lg border border-gray-300 shadow-sm font-title-16px-regular text-text-2 placeholder:opacity-60 focus:ring-2 focus:ring-coloursecondary focus:border-transparent transition-all"
                  required={field.required}
                />
              </div>
            ))}
          </div>

          <Textarea
            placeholder="Your Message"
            className="h-40 lg:h-52 bg-app-secondary rounded-lg border border-gray-300 shadow-sm font-title-16px-regular text-text-2 placeholder:opacity-60 resize-none focus:ring-2 focus:ring-coloursecondary focus:border-transparent transition-all"
          />

          <div className="flex justify-center md:justify-end">
            <Button
              type="submit"
              className="px-8 lg:px-12 py-3 lg:py-4 h-auto bg-button-2 hover:bg-button-2/90 rounded-lg shadow-md font-title-16px-medium text-white transition-all transform hover:scale-105 active:scale-95"
            >
              Send Message
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
