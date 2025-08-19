import { Button } from "@/components/ui/button";
import { ArrowRight, Users, TrendingUp, Shield } from "lucide-react";
import heroImage from "@/assets/sample9.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.1%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen py-20">
          {/* Content */}
          <div className="space-y-8 animate-slide-up">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold text-white leading-tight">
                Empowering
                <span className="block bg-gradient-to-r from-green-300 to-blue-300 bg-clip-text text-transparent">
                  Cooperatives
                </span>
                & MSMEs
              </h1>
              <p className="text-xl text-blue-100 max-w-lg leading-relaxed">
                Building sustainable economic growth through cooperative
                development, micro, small and medium enterprise support, and
                innovative financial solutions.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 py-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">15K+</div>
                <div className="text-blue-200 text-sm">
                  Registered Cooperatives
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">250K+</div>
                <div className="text-blue-200 text-sm">MSMEs Supported</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">KSh 45B+</div>
                <div className="text-blue-200 text-sm">Loans Facilitated</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-blue-50 shadow-elegant group"
              >
                Start Your Cooperative
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white bg-[#064e3b] hover:bg-[#065f46]/90"
              >
                Explore Services
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-6 pt-8">
              <div className="flex items-center space-x-2 text-blue-200">
                <Shield className="h-5 w-5" />
                <span className="text-sm">Government Backed</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-200">
                <Users className="h-5 w-5" />
                <span className="text-sm">Community Focused</span>
              </div>
              <div className="flex items-center space-x-2 text-blue-200">
                <TrendingUp className="h-5 w-5" />
                <span className="text-sm">Growth Oriented</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-fade-in">
            <div className="relative z-10">
              <img
                src={heroImage}
                alt="Cooperative Development"
                className="w-full h-auto rounded-2xl shadow-elegant animate-float"
              />
            </div>
            {/* Floating elements */}
            <div
              className="absolute -top-4 -right-4 w-20 h-20 bg-white/20 rounded-full backdrop-blur-sm animate-float"
              style={{ animationDelay: "0.5s" }}
            ></div>
            <div
              className="absolute -bottom-8 -left-8 w-32 h-32 bg-green-400/20 rounded-full backdrop-blur-sm animate-float"
              style={{ animationDelay: "1s" }}
            ></div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1200 120" className="w-full h-auto">
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
            fill="#f8fafc"
            fillOpacity="1"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
