import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Download, Clock, AlertCircle, FileText, Search } from "lucide-react";

const Tenders = () => {
  return (
    <section id="tenders" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Tenders & Procurement</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Find current tender opportunities, procurement notices, and supplier registration 
            information for working with the Ministry of Co-operatives and MSMEs.
          </p>
        </div>

        {/* Active Tenders */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-foreground mb-8">Active Tenders</h3>
          <div className="space-y-6">
            {[
              {
                title: "Supply and Delivery of ICT Equipment for Cooperative Training Centers",
                tenderNo: "MOC/T/2024/001",
                category: "Goods",
                openingDate: "February 15, 2024",
                closingDate: "March 15, 2024",
                estimatedValue: "KSh 25,000,000",
                status: "open",
                daysRemaining: 18
              },
              {
                title: "Consultancy Services for MSME Development Strategy Review",
                tenderNo: "MOC/T/2024/002", 
                category: "Services",
                openingDate: "February 10, 2024",
                closingDate: "March 20, 2024",
                estimatedValue: "KSh 15,000,000",
                status: "open",
                daysRemaining: 23
              },
              {
                title: "Construction of Regional Cooperative Development Office",
                tenderNo: "MOC/T/2024/003",
                category: "Works",
                openingDate: "February 5, 2024", 
                closingDate: "March 10, 2024",
                estimatedValue: "KSh 85,000,000",
                status: "closing_soon",
                daysRemaining: 13
              }
            ].map((tender, index) => (
              <Card key={index} className="bg-gradient-card shadow-card hover:shadow-elegant transition-all">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge variant={tender.status === 'open' ? 'default' : 'destructive'}>
                          {tender.status === 'open' ? 'Open' : 'Closing Soon'}
                        </Badge>
                        <Badge variant="outline">{tender.category}</Badge>
                        <span className="text-sm text-muted-foreground">#{tender.tenderNo}</span>
                      </div>
                      <CardTitle className="text-xl mb-2">{tender.title}</CardTitle>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          Opens: {tender.openingDate}
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          Closes: {tender.closingDate}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-primary">{tender.estimatedValue}</div>
                      <div className="text-sm text-muted-foreground">Estimated Value</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm">
                      {tender.status === 'closing_soon' && (
                        <>
                          <AlertCircle className="h-4 w-4 text-red-500 mr-2" />
                          <span className="text-red-600 font-medium">
                            {tender.daysRemaining} days remaining
                          </span>
                        </>
                      )}
                      {tender.status === 'open' && (
                        <>
                          <Clock className="h-4 w-4 text-green-500 mr-2" />
                          <span className="text-green-600 font-medium">
                            {tender.daysRemaining} days remaining
                          </span>
                        </>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <FileText className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      <Button size="sm">
                        <Download className="h-4 w-4 mr-2" />
                        Download
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Tender Categories */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-foreground mb-8">Tender Categories</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: FileText,
                title: "Goods & Supplies",
                description: "Equipment, materials, and supplies procurement",
                count: "12 Active"
              },
              {
                icon: Search,
                title: "Professional Services",
                description: "Consultancy, training, and professional services",
                count: "8 Active"
              },
              {
                icon: AlertCircle,
                title: "Works & Construction",
                description: "Infrastructure development and construction projects",
                count: "5 Active"
              }
            ].map((category, index) => (
              <Card key={index} className="bg-gradient-card shadow-card hover:shadow-elegant transition-all text-center">
                <CardHeader>
                  <category.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{category.description}</p>
                  <Badge variant="secondary">{category.count}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Procurement Information */}
        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="bg-gradient-card shadow-card">
            <CardHeader>
              <CardTitle className="text-2xl">Supplier Registration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Register as a supplier to receive notifications about relevant tender opportunities.
              </p>
              <div className="space-y-3">
                <h5 className="font-semibold">Requirements:</h5>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Valid Certificate of Incorporation</li>
                  <li>• Tax Compliance Certificate</li>
                  <li>• AGPO Certificate (if applicable)</li>
                  <li>• Professional/Trade Licenses</li>
                  <li>• Bank Details and References</li>
                </ul>
              </div>
              <Button className="w-full">Register as Supplier</Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card shadow-card">
            <CardHeader>
              <CardTitle className="text-2xl">Procurement Guidelines</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Access important procurement documents and guidelines.
              </p>
              <div className="space-y-3">
                {[
                  "Public Procurement and Asset Disposal Act",
                  "Standard Tender Documents",
                  "Procurement Manual",
                  "Supplier Code of Conduct",
                  "Tender Submission Guidelines"
                ].map((document, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                    <span className="text-sm font-medium">{document}</span>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Tenders;