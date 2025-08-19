import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { MapPin, Calendar, DollarSign, Users, CheckCircle, Clock } from "lucide-react";

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Our Projects</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover our ongoing and completed projects that are transforming communities 
            and empowering cooperatives and MSMEs across Kenya.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-foreground mb-8">Featured Projects</h3>
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            {[
              {
                title: "Kenya Youth Agribusiness Strategy (KYAS)",
                description: "Empowering young entrepreneurs in agriculture through capacity building, access to finance, and market linkages.",
                budget: "KSh 2.5 Billion",
                duration: "2022-2026",
                beneficiaries: "50,000 Youth",
                location: "47 Counties",
                progress: 65,
                status: "ongoing",
                image: "Agribusiness project placeholder"
              },
              {
                title: "Cooperative Development Fund",
                description: "Strengthening cooperative societies through capacity building, infrastructure development, and financial support.",
                budget: "KSh 1.8 Billion", 
                duration: "2023-2027",
                beneficiaries: "5,000 Cooperatives",
                location: "All Counties",
                progress: 45,
                status: "ongoing",
                image: "Cooperative development placeholder"
              }
            ].map((project, index) => (
              <Card key={index} className="bg-gradient-card shadow-card hover:shadow-elegant transition-all">
                <div className="aspect-video bg-muted rounded-t-lg flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <MapPin className="h-8 w-8 mx-auto mb-2" />
                    <p className="text-sm">{project.image}</p>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant={project.status === 'ongoing' ? 'default' : 'secondary'}>
                      {project.status === 'ongoing' ? 'Ongoing' : 'Completed'}
                    </Badge>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="h-3 w-3 mr-1" />
                      {project.duration}
                    </div>
                  </div>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{project.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 text-primary mr-2" />
                      <span className="font-medium">{project.budget}</span>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-primary mr-2" />
                      <span className="font-medium">{project.beneficiaries}</span>
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 text-primary mr-2" />
                      <span className="font-medium">{project.location}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-primary mr-2" />
                      <span className="font-medium">{project.duration}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span className="font-medium">{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                  </div>

                  <Button variant="outline" className="w-full">
                    View Project Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* All Projects */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-foreground mb-8">All Projects</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "MSME Credit Guarantee Scheme",
                category: "Finance",
                status: "ongoing",
                budget: "KSh 500M",
                beneficiaries: "10,000 MSMEs"
              },
              {
                title: "Digital Cooperative Platform",
                category: "Technology",
                status: "completed",
                budget: "KSh 300M", 
                beneficiaries: "All Cooperatives"
              },
              {
                title: "Women Enterprise Fund",
                category: "Gender",
                status: "ongoing",
                budget: "KSh 1.2B",
                beneficiaries: "25,000 Women"
              },
              {
                title: "Youth Polytechnic Equipment",
                category: "Education",
                status: "ongoing",
                budget: "KSh 800M",
                beneficiaries: "200 Institutions"
              },
              {
                title: "Cooperative Housing Project",
                category: "Housing",
                status: "planning",
                budget: "KSh 2B",
                beneficiaries: "15,000 Families"
              },
              {
                title: "Rural Electrification Cooperatives",
                category: "Infrastructure",
                status: "completed",
                budget: "KSh 1.5B",
                beneficiaries: "500 Villages"
              }
            ].map((project, index) => (
              <Card key={index} className="bg-gradient-card shadow-card hover:shadow-elegant transition-all">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{project.category}</Badge>
                    <div className="flex items-center">
                      {project.status === 'completed' && <CheckCircle className="h-4 w-4 text-green-500" />}
                      {project.status === 'ongoing' && <Clock className="h-4 w-4 text-blue-500" />}
                      {project.status === 'planning' && <Clock className="h-4 w-4 text-orange-500" />}
                    </div>
                  </div>
                  <CardTitle className="text-lg">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-1 gap-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Budget:</span>
                      <span className="font-medium">{project.budget}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Beneficiaries:</span>
                      <span className="font-medium">{project.beneficiaries}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Status:</span>
                      <Badge 
                        variant={
                          project.status === 'completed' ? 'default' :
                          project.status === 'ongoing' ? 'secondary' : 'outline'
                        }
                        className="text-xs"
                      >
                        {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="w-full">
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Project Impact */}
        <div className="bg-gradient-card rounded-2xl p-8 shadow-card">
          <h3 className="text-3xl font-bold text-foreground text-center mb-8">Project Impact</h3>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">150+</div>
              <div className="text-muted-foreground">Active Projects</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">2.5M+</div>
              <div className="text-muted-foreground">Lives Impacted</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">KSh 15B+</div>
              <div className="text-muted-foreground">Total Investment</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">47</div>
              <div className="text-muted-foreground">Counties Covered</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;