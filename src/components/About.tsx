import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Target, Eye, Award } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">About Us</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            The Ministry of Co-operatives and Micro, Small and Medium Enterprises (MSMEs) 
            is committed to promoting sustainable economic growth through cooperative development 
            and entrepreneurship support across Kenya.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-foreground">Our Mission</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To facilitate the development of a vibrant, sustainable and competitive 
              cooperative and MSME sector that contributes significantly to Kenya's 
              socio-economic development and poverty reduction.
            </p>
            
            <h3 className="text-3xl font-bold text-foreground">Our Vision</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A leading ministry in promoting cooperative and MSME development for 
              sustainable economic growth and improved livelihoods.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <Card className="bg-gradient-card shadow-card">
              <CardHeader className="text-center pb-3">
                <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                <CardTitle className="text-lg">Community Focus</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground">
                  Empowering communities through cooperative development
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card shadow-card">
              <CardHeader className="text-center pb-3">
                <Target className="h-8 w-8 text-primary mx-auto mb-2" />
                <CardTitle className="text-lg">Strategic Goals</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground">
                  Targeted approach to economic development
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card shadow-card">
              <CardHeader className="text-center pb-3">
                <Eye className="h-8 w-8 text-primary mx-auto mb-2" />
                <CardTitle className="text-lg">Innovation</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground">
                  Modern solutions for traditional challenges
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card shadow-card">
              <CardHeader className="text-center pb-3">
                <Award className="h-8 w-8 text-primary mx-auto mb-2" />
                <CardTitle className="text-lg">Excellence</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-sm text-muted-foreground">
                  Committed to service delivery excellence
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Core Values */}
        <div className="bg-gradient-card rounded-2xl p-8 shadow-card">
          <h3 className="text-3xl font-bold text-foreground text-center mb-8">Our Core Values</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <h4 className="text-xl font-semibold text-primary mb-3">Integrity</h4>
              <p className="text-muted-foreground">
                Upholding the highest standards of honesty, transparency, and ethical conduct
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-xl font-semibold text-primary mb-3">Innovation</h4>
              <p className="text-muted-foreground">
                Embracing creative solutions and modern approaches to development challenges
              </p>
            </div>
            <div className="text-center">
              <h4 className="text-xl font-semibold text-primary mb-3">Inclusivity</h4>
              <p className="text-muted-foreground">
                Ensuring equal opportunities and participation for all Kenyans in economic growth
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;