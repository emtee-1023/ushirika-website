import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Building, Target, BookOpen } from "lucide-react";

const Directorate = () => {
  return (
    <section id="directorate" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Directorate</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Meet our dedicated leadership team committed to advancing cooperative development 
            and MSME growth across Kenya.
          </p>
        </div>

        {/* Leadership Team */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-foreground mb-8 text-center">Leadership Team</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Cabinet Secretary",
                title: "Ministry of Co-operatives & MSMEs",
                department: "Executive Leadership",
                bio: "Leading the ministry's strategic vision and policy implementation"
              },
              {
                name: "Principal Secretary",
                title: "Co-operatives Development",
                department: "Co-operatives",
                bio: "Overseeing cooperative sector development and regulation"
              },
              {
                name: "Principal Secretary", 
                title: "Micro, Small & Medium Enterprises",
                department: "MSMEs",
                bio: "Driving MSME growth and entrepreneurship development"
              },
              {
                name: "Director General",
                title: "Co-operative Development",
                department: "Operations",
                bio: "Managing day-to-day cooperative development operations"
              },
              {
                name: "Director",
                title: "MSME Development",
                department: "MSMEs",
                bio: "Leading MSME support programs and initiatives"
              },
              {
                name: "Director",
                title: "Policy & Planning",
                department: "Policy",
                bio: "Coordinating ministry policies and strategic planning"
              }
            ].map((leader, index) => (
              <Card key={index} className="bg-gradient-card shadow-card hover:shadow-elegant transition-all">
                <CardHeader className="text-center pb-4">
                  <div className="w-24 h-24 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-12 w-12 text-white" />
                  </div>
                  <Badge variant="outline" className="mb-2">{leader.department}</Badge>
                  <CardTitle className="text-xl">{leader.name}</CardTitle>
                  <p className="text-lg font-semibold text-primary">{leader.title}</p>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground text-sm">{leader.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Organizational Structure */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-foreground mb-8 text-center">Organizational Structure</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Building,
                title: "Co-operative Development",
                description: "Registration, regulation, and development of cooperative societies",
                functions: ["Cooperative Registration", "Audit & Supervision", "Capacity Building", "Policy Formulation"]
              },
              {
                icon: Target,
                title: "MSME Development", 
                description: "Supporting micro, small and medium enterprise growth",
                functions: ["Business Development", "Access to Finance", "Market Linkages", "Technology Transfer"]
              },
              {
                icon: BookOpen,
                title: "Policy & Planning",
                description: "Strategic planning and policy coordination",
                functions: ["Strategic Planning", "Policy Development", "Research & Analysis", "Monitoring & Evaluation"]
              },
              {
                icon: Users,
                title: "Administration",
                description: "Human resources and administrative support",
                functions: ["Human Resources", "Finance & Procurement", "ICT Services", "Legal Affairs"]
              }
            ].map((department, index) => (
              <Card key={index} className="bg-gradient-card shadow-card">
                <CardHeader className="text-center">
                  <department.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle className="text-lg">{department.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-4">{department.description}</p>
                  <div className="space-y-2">
                    <h5 className="font-semibold text-sm text-foreground">Key Functions:</h5>
                    <ul className="space-y-1">
                      {department.functions.map((func, idx) => (
                        <li key={idx} className="text-xs text-muted-foreground">• {func}</li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <div className="bg-gradient-card rounded-2xl p-8 shadow-card">
          <h3 className="text-3xl font-bold text-foreground text-center mb-8">Contact the Directorate</h3>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h4 className="text-xl font-semibold text-primary mb-3">Main Office</h4>
              <p className="text-muted-foreground">
                Co-operative House, Haile Selassie Avenue<br />
                P.O. Box 30495-00100<br />
                Nairobi, Kenya
              </p>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-primary mb-3">Contact Information</h4>
              <p className="text-muted-foreground">
                Tel: +254 20 2729395<br />
                Email: info@cooperatives.go.ke<br />
                Website: www.cooperatives.go.ke
              </p>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-primary mb-3">Office Hours</h4>
              <p className="text-muted-foreground">
                Monday - Friday: 8:00 AM - 5:00 PM<br />
                Saturday: 8:00 AM - 12:00 PM<br />
                Sunday: Closed
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Directorate;