

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../../../../components/ui/navigation-menu";
import { cn } from "../../../../lib/utils";

export const NavigationSection = (): JSX.Element => {
  // Navigation items data
  const navItems = [
    { label: "Home", hasDropdown: false },
    { label: "Hardware", hasDropdown: true },
    { label: "Software", hasDropdown: true },
    { label: "Digital Products", hasDropdown: true },
    { label: "Services", hasDropdown: true },
    { label: "KYC Payment", hasDropdown: false },
    { label: "Order", hasDropdown: false },
    { label: "Blog", hasDropdown: false },
  ];

  return (
    <nav className="w-full border-b border-[#0000001a] bg-[linear-gradient(135deg,rgba(0,194,255,1)_43%,rgba(138,43,226,1)_100%)] overflow-x-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-10">
        <NavigationMenu className="max-w-none py-3">
          <NavigationMenuList className="flex gap-3 lg:gap-5 min-w-max">
            {navItems.map((item, index) => (
              <NavigationMenuItem key={index} className="flex-shrink-0">
                {item.hasDropdown ? (
                  <NavigationMenuTrigger className={cn("font-normal", "text-white", "text-sm", "lg:text-base", "[font-family:'Poppins',Helvetica]", "bg-transparent", "hover:bg-white/10", "hover:text-white", "focus:bg-transparent", "h-auto", "p-2", "lg:p-3", "gap-1", "transition-colors", "rounded-md")}>
                    {item.label}
                  </NavigationMenuTrigger>
                ) : (
                  <NavigationMenuLink className={cn("font-normal", "text-white", "text-sm", "lg:text-base", "[font-family:'Poppins',Helvetica]", "p-2", "lg:p-3", "hover:bg-white/10", "rounded-md", "transition-colors", "cursor-pointer")}>
                    {item.label}
                  </NavigationMenuLink>
                )}

                {item.hasDropdown && (
                  <NavigationMenuContent className="min-w-[200px] bg-white shadow-lg rounded-md border overflow-hidden max-h-[300px]">
                    <ul className="grid p-2">
                      <li className="p-2 hover:bg-muted rounded-md transition-colors">
                        <NavigationMenuLink className="text-gray-700 hover:text-gray-900">
                          Submenu Item 1
                        </NavigationMenuLink>
                      </li>
                      <li className="p-2 hover:bg-muted rounded-md transition-colors">
                        <NavigationMenuLink className="text-gray-700 hover:text-gray-900">
                          Submenu Item 2
                        </NavigationMenuLink>
                      </li>
                      <li className="p-2 hover:bg-muted rounded-md transition-colors">
                        <NavigationMenuLink className="text-gray-700 hover:text-gray-900">
                          Submenu Item 3
                        </NavigationMenuLink>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </nav>
  );
};
