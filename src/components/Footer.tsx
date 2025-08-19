import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Facebook, Twitter, Youtube, Mail, Phone, MapPin, ExternalLink } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Our Services", href: "#services" },
    { name: "News & Updates", href: "#news" },
    { name: "Contact Us", href: "#contact" },
    { name: "Career Opportunities", href: "#careers" }
  ];

  const services = [
    { name: "Cooperative Registration", href: "#" },
    { name: "MSME Development", href: "#" },
    { name: "Financial Services", href: "#" },
    { name: "Capacity Building", href: "#" },
    { name: "Policy & Advocacy", href: "#" }
  ];

  const resources = [
    { name: "Registration Forms", href: "#" },
    { name: "Guidelines & Manuals", href: "#" },
    { name: "Research & Reports", href: "#" },
    { name: "Training Materials", href: "#" },
    { name: "Annual Reports", href: "#" }
  ];

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Brand & Contact */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">U</span>
                </div>
                <div>
                  <h3 className="font-bold text-xl">USHIRIKA</h3>
                  <p className="text-slate-400 text-sm">Ministry of Co-operatives & MSMEs</p>
                </div>
              </div>
              <p className="text-slate-300 text-sm leading-relaxed">
                Empowering Kenya's economic growth through cooperative development 
                and micro, small & medium enterprise support.
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-slate-300">
                <MapPin className="h-5 w-5 text-blue-400" />
                <span className="text-sm">Cooperative House, Haile Selassie Ave, Nairobi</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <Phone className="h-5 w-5 text-blue-400" />
                <span className="text-sm">+254 20 2731531-9</span>
              </div>
              <div className="flex items-center space-x-3 text-slate-300">
                <Mail className="h-5 w-5 text-blue-400" />
                <span className="text-sm">ps@ushirika.go.ke</span>
              </div>
            </div>

            {/* Social Media */}
            <div>
              <h4 className="font-semibold mb-3">Follow Us</h4>
              <div className="flex space-x-3">
                <Button size="sm" variant="outline" className="p-2 border-slate-700 hover:bg-blue-600 hover:border-blue-600">
                  <Facebook className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" className="p-2 border-slate-700 hover:bg-blue-400 hover:border-blue-400">
                  <Twitter className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline" className="p-2 border-slate-700 hover:bg-red-600 hover:border-red-600">
                  <Youtube className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-slate-300 hover:text-blue-400 transition-colors text-sm flex items-center group"
                  >
                    {link.name}
                    <ExternalLink className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  <a 
                    href={service.href}
                    className="text-slate-300 hover:text-blue-400 transition-colors text-sm flex items-center group"
                  >
                    {service.name}
                    <ExternalLink className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Resources</h4>
            <ul className="space-y-3">
              {resources.map((resource, index) => (
                <li key={index}>
                  <a 
                    href={resource.href}
                    className="text-slate-300 hover:text-blue-400 transition-colors text-sm flex items-center group"
                  >
                    {resource.name}
                    <ExternalLink className="h-3 w-3 ml-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
            
            {/* Newsletter */}
            <div className="mt-8 p-4 bg-slate-800 rounded-lg">
              <h5 className="font-semibold mb-2 text-sm">Stay Informed</h5>
              <p className="text-slate-400 text-xs mb-3">Get updates on new policies and opportunities</p>
              <div className="flex space-x-2">
                <input 
                  type="email" 
                  placeholder="Your email"
                  className="px-3 py-2 bg-slate-700 border border-slate-600 rounded text-sm flex-1 text-white placeholder-slate-400"
                />
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  <Mail className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-slate-700" />

      {/* Bottom Footer */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <div className="text-slate-400 text-sm">
            © 2024 Ministry of Co-operatives and Micro, Small and Medium Enterprises. All rights reserved.
          </div>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">Terms of Service</a>
            <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">Accessibility</a>
            <a href="#" className="text-slate-400 hover:text-blue-400 transition-colors">Site Map</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;