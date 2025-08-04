import { MailIcon, PhoneIcon } from "lucide-react";
import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";
import { Separator } from "../../../../components/ui/separator";

export const SubscriptionSection = (): JSX.Element => {
  // Contact information data
  const contactSections = [
    {
      icon: <PhoneIcon className="w-10 h-10 text-coloursecondary" />,
      title: "Call To Us",
      description: "We are available 24/7, 7 days a week.",
      contactInfo: [{ text: "Phone: +8801611112222" }],
    },
    {
      icon: <MailIcon className="w-10 h-10 text-coloursecondary" />,
      title: "Write To US",
      description: "Fill out our form and we will contact you within 24 hours.",
      contactInfo: [
        { text: "Emails: customer@exclusive.com" },
        { text: "Emails: support@exclusive.com" },
      ],
    },
  ];

  return (
    <Card className="w-full max-w-md mx-auto lg:mx-0 shadow-lg rounded-xl bg-app-primary border-0">
      <CardContent className="p-0">
        <div className="flex flex-col items-start gap-6 lg:gap-8 p-6 lg:p-8">
          {contactSections.map((section, index) => (
            <React.Fragment key={`contact-section-${index}`}>
              {index > 0 && <Separator className="w-full opacity-50" />}

              <div className="flex flex-col items-start gap-6">
                <div className="flex items-center gap-4">
                  {section.icon}
                  <h3 className="font-title-16px-medium text-black text-lg font-medium">
                    {section.title}
                  </h3>
                </div>

                <div className="flex flex-col items-start gap-4">
                  <p className="font-title-14px-regular text-text-2 text-sm leading-relaxed">
                    {section.description}
                  </p>

                  {section.contactInfo.map((info, infoIndex) => (
                    <p
                      key={`contact-info-${index}-${infoIndex}`}
                      className="font-title-14px-regular text-text-2 text-sm font-medium"
                    >
                      {info.text}
                    </p>
                  ))}
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
