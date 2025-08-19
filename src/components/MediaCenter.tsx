import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Download, Calendar, FileText, Image, Video } from "lucide-react";
import sample1 from "@/assets/sample1.jpg";
import sample2 from "@/assets/sample2.jpg";
import sample3 from "@/assets/sample3.jpg";
import sample4 from "@/assets/sample4.jpg";
import sample5 from "@/assets/sample5.jpg";
import sample6 from "@/assets/sample6.jpg";
import sample7 from "@/assets/sample7.jpg";
import sample8 from "@/assets/sample8.jpg";
import sample9 from "@/assets/sample9.jpg";
import sample10 from "@/assets/sample10.jpg";

const MediaCenter = () => {
  return (
    <section id="media-center" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Media Center
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay informed with the latest news, press releases, videos, and
            resources from the Ministry of Co-operatives and MSMEs.
          </p>
        </div>

        {/* Press Releases */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-foreground mb-8">
            Latest Press Releases
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Kenya Launches New MSME Support Program",
                date: "January 15, 2024",
                excerpt:
                  "Government announces KSh 5 billion fund to support micro, small and medium enterprises...",
                category: "Policy",
              },
              {
                title: "Cooperative Sector Records 25% Growth",
                date: "January 10, 2024",
                excerpt:
                  "The cooperative sector in Kenya has experienced remarkable growth in the past year...",
                category: "Statistics",
              },
              {
                title: "Digital Platform for Cooperative Registration",
                date: "January 5, 2024",
                excerpt:
                  "New online system streamlines cooperative registration process nationwide...",
                category: "Technology",
              },
              {
                title: "National Cooperative Awards Announced",
                date: "December 20, 2023",
                excerpt:
                  "Outstanding cooperatives recognized for their contributions to the economy...",
                category: "Awards",
              },
              {
                title: "Women Empowerment in Cooperatives",
                date: "December 10, 2023",
                excerpt:
                  "Initiatives launched to support women in cooperative leadership roles...",
                category: "Empowerment",
              },
              {
                title: "Green Energy Projects by Cooperatives",
                date: "November 30, 2023",
                excerpt:
                  "Cooperatives invest in sustainable energy solutions across Kenya...",
                category: "Environment",
              },
              {
                title: "Youth Engagement in MSMEs",
                date: "November 15, 2023",
                excerpt:
                  "Programs to encourage youth participation in MSMEs and cooperatives...",
                category: "Youth",
              },
              {
                title: "International Partnerships Signed",
                date: "October 25, 2023",
                excerpt:
                  "Kenya signs new cooperative agreements with international partners...",
                category: "Partnerships",
              },
              {
                title: "Financial Literacy for Cooperatives",
                date: "October 10, 2023",
                excerpt:
                  "Workshops held to improve financial literacy among cooperative members...",
                category: "Education",
              },
              {
                title: "Cooperative Day Celebrations",
                date: "September 30, 2023",
                excerpt:
                  "Nationwide events mark the annual Cooperative Day celebrations...",
                category: "Events",
              },
            ].map((release, index) => {
              const images = [
                sample1,
                sample2,
                sample3,
                sample4,
                sample5,
                sample6,
                sample7,
                sample8,
                sample9,
                sample10,
              ];
              // Shuffle images for unique assignment
              const shuffled = images.slice().sort(() => 0.5 - Math.random());
              const imgSrc = shuffled[index % shuffled.length];
              return (
                <Card
                  key={index}
                  className="bg-gradient-card shadow-card hover:shadow-elegant transition-all"
                >
                  <img
                    src={imgSrc}
                    alt="Press Release"
                    className="w-full h-40 object-cover rounded-t-lg mb-2"
                  />
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary" className="text-xs">
                        {release.category}
                      </Badge>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3 mr-1" />
                        {release.date}
                      </div>
                    </div>
                    <CardTitle className="text-lg">{release.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm mb-4">
                      {release.excerpt}
                    </p>
                    <Button variant="outline" size="sm">
                      <FileText className="h-4 w-4 mr-2" />
                      Read More
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Videos Section */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-foreground mb-8">
            Featured Videos
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Cooperative Development in Kenya",
                duration: "12:45",
                thumbnail: sample5,
              },
              {
                title: "MSME Success Stories",
                duration: "8:30",
                thumbnail: sample6,
              },
              {
                title: "Ministry Overview 2024",
                duration: "15:20",
                thumbnail: sample7,
              },
            ].map((video, index) => (
              <Card
                key={index}
                className="bg-gradient-card shadow-card hover:shadow-elegant transition-all group cursor-pointer"
              >
                <div className="relative aspect-video bg-muted rounded-t-lg overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title + " thumbnail"}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <Play className="h-12 w-12 text-white group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>
                <CardContent className="p-4">
                  <h4 className="font-semibold text-foreground">
                    {video.title}
                  </h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Downloads Section */}
        <div>
          <h3 className="text-3xl font-bold text-foreground mb-8">
            Publications & Downloads
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <FileText className="h-5 w-5 mr-2 text-primary" />
                  Reports & Publications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  "Annual Report 2023",
                  "Cooperative Development Strategy",
                  "MSME Policy Framework",
                  "Training Manual for Cooperatives",
                ].map((document, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-2 border-b border-border last:border-0"
                  >
                    <span className="text-sm font-medium">{document}</span>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-gradient-card shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Image className="h-5 w-5 mr-2 text-primary" />
                  Photo Gallery
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {[sample1, sample2, sample3, sample4].map((imgSrc, index) => (
                    <div
                      key={index}
                      className="aspect-square bg-muted rounded-lg overflow-hidden flex items-center justify-center"
                    >
                      <img
                        src={imgSrc}
                        alt={`Gallery ${index + 1}`}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  View All Photos
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MediaCenter;
