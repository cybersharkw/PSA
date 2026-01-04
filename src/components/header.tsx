import { Link, useLocation } from "react-router-dom";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "./ui/navigation-menu";
import logo from "../assets/logo.png";
import { cn } from "@/lib/utils";

export default function Header() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b-0 bg-white backdrop-blur supports-[backdrop-filter]:bg-white/95">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <img src={logo} alt="Logo" className="h-10 w-auto" />
        </Link>

        {/* Navigation */}
        <NavigationMenu viewport={false} className="relative">
          <NavigationMenuList className="gap-2">
            {/* Services with dropdown */}
            <NavigationMenuItem>
              <NavigationMenuTrigger
                className={cn(
                  "text-sm font-medium text-blue-600 transition-colors hover:text-blue-800",
                  isActive("/services") && "text-blue-800 font-semibold"
                )}
              >
                Services
              </NavigationMenuTrigger>
              <NavigationMenuContent className="absolute !left-0 !top-full !mt-1.5 w-[90vw] max-w-[600px] md:w-[500px] lg:w-[600px] md:!left-auto md:!right-0 z-50">
                <ul className="grid gap-3 p-4 md:grid-cols-2 bg-white border border-gray-200 rounded-md shadow-lg">
                  <li className="row-span-3">
                    <NavigationMenuLink asChild>
                      <Link
                        to="/services"
                        className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-blue-50 to-blue-100 p-6 no-underline outline-none focus:shadow-md"
                      >
                        <div className="mb-2 mt-4 text-lg font-medium text-blue-600">
                          Our Services
                        </div>
                        <p className="text-sm leading-tight text-blue-800">
                          Explore our comprehensive range of services designed to
                          help you succeed.
                        </p>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink asChild>
                      <Link
                        to="/services#consulting"
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-blue-50 hover:text-blue-800 focus:bg-blue-50 focus:text-blue-800"
                      >
                        <div className="text-sm font-medium leading-none text-blue-600">
                          Consulting
                        </div>
                        <p className="line-clamp-2 text-sm leading-snug text-gray-700">
                          Expert guidance for your business needs.
                        </p>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink asChild>
                      <Link
                        to="/services#training"
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-blue-50 hover:text-blue-800 focus:bg-blue-50 focus:text-blue-800"
                      >
                        <div className="text-sm font-medium leading-none text-blue-600">
                          Training
                        </div>
                        <p className="line-clamp-2 text-sm leading-snug text-gray-700">
                          Professional development programs.
                        </p>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink asChild>
                      <Link
                        to="/services#support"
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-blue-50 hover:text-blue-800 focus:bg-blue-50 focus:text-blue-800"
                      >
                        <div className="text-sm font-medium leading-none text-blue-600">
                          Support
                        </div>
                        <p className="line-clamp-2 text-sm leading-snug text-gray-700">
                          Ongoing assistance and maintenance.
                        </p>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Contact */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  to="/contact"
                  className={cn(
                    "group inline-flex h-9 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-800 focus:bg-blue-50 focus:text-blue-800 focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                    isActive("/contact") && "bg-blue-50 text-blue-800 font-semibold"
                  )}
                >
                  Contact
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>

            {/* Spa (PSA) */}
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link
                  to="/Spa"
                  className={cn(
                    "group inline-flex h-9 w-max items-center justify-center rounded-md bg-transparent px-4 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-800 focus:bg-blue-50 focus:text-blue-800 focus:outline-none disabled:pointer-events-none disabled:opacity-50",
                    isActive("/Spa") && "bg-blue-50 text-blue-800 font-semibold"
                  )}
                >
                  PSA
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  );
}

