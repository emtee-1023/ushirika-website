import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Building,
  Users,
  Banknote,
  FileText,
  Handshake,
  TrendingUp,
} from "lucide-react";
import cooperationIcon from "@/assets/cooperation-icon.jpg";
import growthIcon from "@/assets/growth-icon.jpg";
import supportIcon from "@/assets/support-icon.jpg";

const Services = () => {
  const services = [
    {
      icon: <Building className="h-8 w-8 text-primary" />,
      title: "Cooperative Registration",
      description:
        "Streamlined registration process for new cooperatives with digital documentation and expert guidance.",
      features: [
        "Online application",
        "Document verification",
        "Legal compliance",
        "Fast processing",
      ],
      image: cooperationIcon,
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-secondary" />,
      title: "MSME Development",
      description:
        "Comprehensive support for micro, small and medium enterprises to scale and grow sustainably.",
      features: [
        "Business planning",
        "Market access",
        "Skills training",
        "Technology adoption",
      ],
      image: growthIcon,
    },
    {
      icon: <Banknote className="h-8 w-8 text-primary" />,
      title: "Financial Services",
      description:
        "Access to funding, loans, and financial products tailored for cooperatives and MSMEs.",
      features: [
        "Loan facilitation",
        "Credit guarantee",
        "Financial literacy",
        "Investment support",
      ],
      image: supportIcon,
    },
    {
      icon: <Users className="h-8 w-8 text-secondary" />,
      title: "Capacity Building",
      description:
        "Training and development programs to strengthen cooperative governance and management.",
      features: [
        "Leadership training",
        "Financial management",
        "Governance",
        "Member education",
      ],
      image: cooperationIcon,
    },
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: "Policy & Advocacy",
      description:
        "Representing cooperative interests in policy development and creating enabling environments.",
      features: [
        "Policy development",
        "Advocacy",
        "Research",
        "Stakeholder engagement",
      ],
      image: growthIcon,
    },
    {
      icon: <Handshake className="h-8 w-8 text-secondary" />,
      title: "Partnership Facilitation",
      description:
        "Connecting cooperatives with partners, markets, and development opportunities.",
      features: [
        "Market linkages",
        "Partnership matching",
        "Network building",
        "Trade facilitation",
      ],
      image: supportIcon,
    },
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive support for cooperatives and MSMEs through innovative
            services, digital solutions, and strategic partnerships.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-elegant transition-all duration-300 bg-gradient-card border-0 hover:-translate-y-2"
            >
              <CardHeader className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-12 h-12 rounded-lg object-cover opacity-80"
                  />
                </div>
                <div>
                  <CardTitle className="text-xl group-hover:text-primary transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="mt-2">
                    {service.description}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-sm text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-all"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        {/* <div className="text-center mt-16">
          <div className="bg-gradient-primary rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
              Whether you're starting a cooperative or looking to grow your MSME, 
              our team is here to support your journey to success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary hover:bg-blue-50">
                Start Registration
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default Services;
