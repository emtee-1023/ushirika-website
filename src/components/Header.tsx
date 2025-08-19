import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";
import coatOfArms from "@/assets/coat-of-arms.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-border sticky top-0 z-50 shadow-card">
      <div className="container mx-auto px-4 max-w-[1800px]">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Brand with Kenyan Flag Colors */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              {/* Coat of Arms Placeholder */}
              <div>
                <img
                  src={coatOfArms}
                  alt="Coat of Arms"
                  style={{ width: "100px", height: "65px" }}
                />
              </div>
            </div>
            <div>
              <h1 className="font-bold text-lg text-foreground">USHIRIKA</h1>
              <p className="text-xs text-muted-foreground">
                Ministry of Co-operatives & MSMEs
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            <a
              href="#home"
              className="text-foreground hover:text-primary transition-colors"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-foreground hover:text-primary transition-colors"
            >
              About Us
            </a>
            <a
              href="#directorate"
              className="text-foreground hover:text-primary transition-colors"
            >
              Directorate
            </a>
            <a
              href="#state-department"
              className="text-foreground hover:text-primary transition-colors"
            >
              State Department
            </a>
            <div className="relative group">
              <button className="flex items-center text-foreground hover:text-primary transition-colors">
                Media Center <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-elegant rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <div className="p-4 space-y-2">
                  <a
                    href="#media-center"
                    className="block py-2 hover:text-primary transition-colors"
                  >
                    Press Releases
                  </a>
                  <a
                    href="#media-center"
                    className="block py-2 hover:text-primary transition-colors"
                  >
                    Videos
                  </a>
                  <a
                    href="#media-center"
                    className="block py-2 hover:text-primary transition-colors"
                  >
                    Photo Gallery
                  </a>
                  <a
                    href="#media-center"
                    className="block py-2 hover:text-primary transition-colors"
                  >
                    Publications
                  </a>
                </div>
              </div>
            </div>
            <a
              href="#projects"
              className="text-foreground hover:text-primary transition-colors"
            >
              Projects
            </a>
            <a
              href="#tenders"
              className="text-foreground hover:text-primary transition-colors"
            >
              Tenders
            </a>
            <div className="relative group">
              <button className="flex items-center text-foreground hover:text-primary transition-colors">
                Resources <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-elegant rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <div className="p-4 space-y-2">
                  <a
                    href="#resources"
                    className="block py-2 hover:text-primary transition-colors"
                  >
                    Downloads
                  </a>
                  <a
                    href="#resources"
                    className="block py-2 hover:text-primary transition-colors"
                  >
                    Forms
                  </a>
                  <a
                    href="#resources"
                    className="block py-2 hover:text-primary transition-colors"
                  >
                    Guidelines
                  </a>
                  <a
                    href="#resources"
                    className="block py-2 hover:text-primary transition-colors"
                  >
                    Training Materials
                  </a>
                </div>
              </div>
            </div>
            <a
              href="#contact"
              className="text-foreground hover:text-primary transition-colors"
            >
              Contact Us
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="outline" size="sm">
              Register Cooperative
            </Button>
            <Button
              size="sm"
              className="bg-gradient-primary hover:shadow-elegant transition-all"
            >
              Get Support
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-border">
            <nav className="py-4 space-y-4">
              <a
                href="#home"
                className="block text-foreground hover:text-primary transition-colors"
              >
                Home
              </a>
              <a
                href="#about"
                className="block text-foreground hover:text-primary transition-colors"
              >
                About Us
              </a>
              <a
                href="#directorate"
                className="block text-foreground hover:text-primary transition-colors"
              >
                Directorate
              </a>
              <a
                href="#state-department"
                className="block text-foreground hover:text-primary transition-colors"
              >
                State Department
              </a>
              <a
                href="#media-center"
                className="block text-foreground hover:text-primary transition-colors"
              >
                Media Center
              </a>
              <a
                href="#projects"
                className="block text-foreground hover:text-primary transition-colors"
              >
                Projects
              </a>
              <a
                href="#tenders"
                className="block text-foreground hover:text-primary transition-colors"
              >
                Tenders
              </a>
              <a
                href="#resources"
                className="block text-foreground hover:text-primary transition-colors"
              >
                Resources
              </a>
              <a
                href="#contact"
                className="block text-foreground hover:text-primary transition-colors"
              >
                Contact Us
              </a>
              <div className="pt-4 space-y-2">
                <Button variant="outline" size="sm" className="w-full">
                  Register Cooperative
                </Button>
                <Button size="sm" className="w-full bg-gradient-primary">
                  Get Support
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
