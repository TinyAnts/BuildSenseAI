import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import type { BlogPost } from "@shared/schema";

export default function Blog() {
  const { data: blogPosts = [], isLoading } = useQuery<BlogPost[]>({
    queryKey: ['/api/blog'],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cream">
        <div className="max-w-6xl mx-auto p-8">
          <div className="animate-pulse">
            <div className="h-12 bg-gray-200 rounded w-1/3 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="h-64 bg-gray-200 rounded-lg"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* SEO Header */}
      <div className="gradient-bg text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">Startup Intelligence Blog</h1>
          <p className="text-emerald-100 text-lg max-w-3xl">
            Expert insights on business ideas, market analysis, and startup success strategies. 
            Stay ahead with data-driven content for entrepreneurs and innovators.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-8">
        {/* Featured Posts */}
        {blogPosts.length > 0 && (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-800">Featured Articles</h2>
              <Badge className="bg-teal-600 text-white">
                {blogPosts.length} Articles
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.map((post) => (
                <Card key={post.id} className="border border-gray-200 hover:shadow-lg transition-all group">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      {/* Category and Date */}
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs">
                          {post.category}
                        </Badge>
                        <div className="flex items-center gap-1 text-xs text-gray-500">
                          <Calendar className="w-3 h-3" />
                          {new Date(post.createdAt).toLocaleDateString()}
                        </div>
                      </div>

                      {/* Title */}
                      <h3 className="font-semibold text-lg text-slate-800 group-hover:text-teal-600 transition-colors line-clamp-2">
                        {post.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-gray-600 text-sm line-clamp-3">
                        {post.excerpt}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1">
                        {post.tags?.slice(0, 3).map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      {/* Read More */}
                      <Link href={`/blog/${post.slug}`}>
                        <Button 
                          variant="ghost" 
                          className="w-full justify-between text-teal-600 hover:text-teal-700 hover:bg-teal-50 group"
                        >
                          <span>Read Article</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {blogPosts.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">
              Blog Content Coming Soon
            </h3>
            <p className="text-gray-600 mb-6">
              We're preparing high-quality content about startup ideas, market analysis, and business insights.
            </p>
            <Button className="bg-teal-600 hover:bg-teal-700 text-white">
              Subscribe for Updates
            </Button>
          </div>
        )}

        {/* SEO Footer */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-slate-800 mb-4">About Our Blog</h3>
              <p className="text-gray-600 text-sm">
                Build Sense AI's blog provides data-driven insights for entrepreneurs and startup founders. 
                Our content covers market analysis, business validation, funding strategies, and growth tactics 
                based on real market research and industry expertise.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 mb-4">Popular Topics</h3>
              <div className="flex flex-wrap gap-2">
                {['Startup Ideas', 'Market Analysis', 'Business Validation', 'Funding', 'Growth Strategy', 'Technology Trends'].map((topic) => (
                  <Badge key={topic} variant="outline" className="text-xs">
                    {topic}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}