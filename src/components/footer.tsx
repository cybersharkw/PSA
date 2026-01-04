import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show footer when scrolled down more than 100px
      const scrollPosition = window.scrollY || document.documentElement.scrollTop;
      setIsVisible(scrollPosition > 100);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <footer
      className={cn(
        "fixed bottom-0 left-0 right-0 z-40 w-full bg-blue-600 text-white shadow-lg transition-transform duration-300 ease-in-out",
        isVisible ? "translate-y-0" : "translate-y-full"
      )}
    >
      <div className="container mx-auto px-4 py-4 md:py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Left: Copyright */}
          <div className="text-sm text-blue-100 text-center md:text-left">
            © {new Date().getFullYear()} All rights reserved.
          </div>

          {/* Center: Navigation Links */}
          <nav className="flex items-center gap-4 md:gap-6">
            <Link
              to="/services"
              className="text-sm font-medium text-blue-100 hover:text-white transition-colors"
            >
              Services
            </Link>
            <Link
              to="/contact"
              className="text-sm font-medium text-blue-100 hover:text-white transition-colors"
            >
              Contact
            </Link>
            <Link
              to="/Spa"
              className="text-sm font-medium text-blue-100 hover:text-white transition-colors"
            >
              PSA
            </Link>
          </nav>

          {/* Right: Additional Info */}
          <div className="text-sm text-blue-100 text-center md:text-right">
            Built with modern technologies
          </div>
        </div>
      </div>
    </footer>
  );
}

