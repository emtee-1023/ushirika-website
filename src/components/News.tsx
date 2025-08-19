import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, ArrowRight, ExternalLink } from "lucide-react";

const News = () => {
  const newsItems = [
    {
      title: "New Digital Platform Launched for Cooperative Registration",
      description: "Streamlined online system reduces registration time from 30 days to 7 days, making it easier for entrepreneurs to start cooperatives.",
      category: "Technology",
      date: "January 15, 2024",
      readTime: "3 min read",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=250&fit=crop"
    },
    {
      title: "KSh 2.5B Fund Approved for MSME Growth Initiative",
      description: "Government allocates additional funding to support micro, small and medium enterprises with focus on technology adoption and market access.",
      category: "Funding",
      date: "January 12, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop"
    },
    {
      title: "Cooperative Movement Contributes 45% to Agricultural GDP",
      description: "Latest statistics show significant growth in cooperative contributions to Kenya's agricultural sector, supporting over 6 million farmers.",
      category: "Statistics",
      date: "January 10, 2024",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400&h=250&fit=crop"
    },
    {
      title: "International Cooperative Day Celebrations 2024",
      description: "Ministry announces nationwide celebrations to honor cooperative achievements and recognize outstanding cooperative leaders.",
      category: "Events",
      date: "January 8, 2024",
      readTime: "2 min read",
      image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=250&fit=crop"
    },
    {
      title: "Training Program for Cooperative Leaders Launched",
      description: "Comprehensive 6-month leadership development program designed to strengthen governance and management in cooperatives.",
      category: "Training",
      date: "January 5, 2024",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=400&h=250&fit=crop"
    },
    {
      title: "Partnership with Development Banks Strengthened",
      description: "New agreements with regional development banks to improve access to credit for cooperatives and MSMEs across East Africa.",
      category: "Partnership",
      date: "January 3, 2024",
      readTime: "3 min read",
      image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&h=250&fit=crop"
    }
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      "Technology": "bg-blue-100 text-blue-800",
      "Funding": "bg-green-100 text-green-800",
      "Statistics": "bg-purple-100 text-purple-800",
      "Events": "bg-orange-100 text-orange-800",
      "Training": "bg-indigo-100 text-indigo-800",
      "Partnership": "bg-pink-100 text-pink-800"
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  return (
    <section id="news" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground">Latest News & Updates</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay informed about the latest developments in cooperative development, 
            MSME support, and ministry initiatives.
          </p>
        </div>

        {/* Featured News */}
        <div className="mb-12">
          <Card className="lg:flex bg-gradient-card border-0 shadow-elegant overflow-hidden">
            <div className="lg:w-1/2">
              <img 
                src={newsItems[0].image} 
                alt={newsItems[0].title}
                className="w-full h-64 lg:h-full object-cover"
              />
            </div>
            <div className="lg:w-1/2 p-8 flex flex-col justify-center">
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Badge className={getCategoryColor(newsItems[0].category)}>
                    {newsItems[0].category}
                  </Badge>
                  <div className="flex items-center text-muted-foreground text-sm">
                    <Calendar className="h-4 w-4 mr-2" />
                    {newsItems[0].date}
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-foreground">
                  {newsItems[0].title}
                </h3>
                <p className="text-muted-foreground text-lg">
                  {newsItems[0].description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {newsItems[0].readTime}
                  </span>
                  <Button className="group">
                    Read Full Story
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* News Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {newsItems.slice(1).map((item, index) => (
            <Card 
              key={index}
              className="group hover:shadow-elegant transition-all duration-300 bg-white/80 backdrop-blur-sm hover:-translate-y-1"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge className={getCategoryColor(item.category)}>
                    {item.category}
                  </Badge>
                </div>
              </div>
              
              <CardHeader className="space-y-2">
                <div className="flex items-center text-muted-foreground text-sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  {item.date}
                </div>
                <CardTitle className="group-hover:text-primary transition-colors line-clamp-2">
                  {item.title}
                </CardTitle>
                <CardDescription className="line-clamp-3">
                  {item.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">
                    {item.readTime}
                  </span>
                  <Button variant="ghost" size="sm" className="group-hover:text-primary">
                    Read More
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="bg-gradient-primary rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Stay Updated</h3>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for the latest news, policy updates, 
            and opportunities in the cooperative and MSME sector.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email"
              className="px-4 py-3 rounded-lg flex-1 text-foreground"
            />
            <Button size="lg" className="bg-white text-primary hover:bg-blue-50">
              Subscribe
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default News;