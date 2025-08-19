import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Users, Building2, Banknote } from "lucide-react";

const Stats = () => {
  const stats = [
    {
      icon: <Building2 className="h-8 w-8 text-primary" />,
      number: "15,247",
      label: "Registered Cooperatives",
      growth: "+12% this year",
      description: "Active cooperatives across all sectors"
    },
    {
      icon: <Users className="h-8 w-8 text-secondary" />,
      number: "2.8M",
      label: "Cooperative Members",
      growth: "+8% this year",
      description: "Members benefiting from cooperative services"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      number: "250,000",
      label: "MSMEs Supported",
      growth: "+15% this year",
      description: "Small businesses receiving support"
    },
    {
      icon: <Banknote className="h-8 w-8 text-secondary" />,
      number: "KSh 45.2B",
      label: "Loans Facilitated",
      growth: "+22% this year",
      description: "Total value of loans processed"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground">Impact at Scale</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Measuring our success through the growth and development of Kenya's 
            cooperative movement and MSME ecosystem.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <Card 
              key={index}
              className="bg-white/80 backdrop-blur-sm hover:shadow-elegant transition-all duration-300 group hover:-translate-y-1"
            >
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {stat.number}
                  </div>
                  <div className="font-semibold text-foreground">
                    {stat.label}
                  </div>
                  <div className="text-sm text-secondary font-medium">
                    {stat.growth}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.description}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Achievement Banner */}
        <div className="mt-16 bg-gradient-hero rounded-2xl p-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Leading Africa in Cooperative Development
            </h3>
            <p className="text-blue-100 text-lg mb-6">
              Kenya's cooperative movement contributes over 12% to the national GDP, 
              making it one of the most successful cooperative economies in Africa.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-white">
              <div>
                <div className="text-2xl font-bold">12%</div>
                <div className="text-blue-200 text-sm">of National GDP</div>
              </div>
              <div>
                <div className="text-2xl font-bold">63%</div>
                <div className="text-blue-200 text-sm">Coffee Production</div>
              </div>
              <div>
                <div className="text-2xl font-bold">76%</div>
                <div className="text-blue-200 text-sm">Dairy Products</div>
              </div>
              <div>
                <div className="text-2xl font-bold">95%</div>
                <div className="text-blue-200 text-sm">Cotton Marketing</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;