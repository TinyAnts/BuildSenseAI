import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowLeft, Share2 } from "lucide-react";
import { Link } from "wouter";
import type { BlogPost } from "@shared/schema";

export default function BlogPost() {
  const [match, params] = useRoute('/blog/:slug');
  const slug = params?.slug;

  const { data: post, isLoading } = useQuery<BlogPost>({
    queryKey: ['/api/blog', slug],
    queryFn: async () => {
      const response = await fetch(`/api/blog/slug/${slug}`);
      if (!response.ok) {
        throw new Error('Blog post not found');
      }
      return response.json();
    },
    enabled: !!slug
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-cream">
        <div className="max-w-4xl mx-auto p-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div className="h-12 bg-gray-200 rounded w-3/4 mb-8"></div>
            <div className="space-y-4">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="h-4 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Blog Post Not Found</h1>
          <p className="text-gray-600 mb-6">The blog post you're looking for doesn't exist.</p>
          <Link href="/blog">
            <Button className="bg-teal-600 hover:bg-teal-700 text-white">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* SEO Head would go here in a real app */}
      <div className="max-w-4xl mx-auto p-8">
        {/* Navigation */}
        <div className="mb-8">
          <Link href="/blog">
            <Button variant="ghost" className="text-teal-600 hover:text-teal-700 p-0">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </div>

        {/* Article Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Badge variant="outline">{post.category}</Badge>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Calendar className="w-4 h-4" />
              {new Date(post.createdAt).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              {Math.ceil(post.content.split(' ').length / 200)} min read
            </div>
          </div>

          <h1 className="text-4xl font-bold text-slate-800 mb-4 leading-tight">
            {post.title}
          </h1>

          <p className="text-xl text-gray-600 mb-6">
            {post.excerpt}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags?.map((tag, index) => (
              <Badge key={index} variant="secondary" className="text-sm">
                {tag}
              </Badge>
            ))}
          </div>

          {/* Share Button */}
          <div className="flex items-center gap-4 pb-6 border-b border-gray-200">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: post.title,
                    text: post.excerpt,
                    url: window.location.href
                  });
                } else {
                  navigator.clipboard.writeText(window.location.href);
                }
              }}
            >
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        {/* Article Content */}
        <Card className="border border-gray-200 mb-8">
          <CardContent className="p-8">
            <div 
              className="prose prose-lg max-w-none prose-slate prose-headings:text-slate-800 prose-p:text-gray-700 prose-a:text-teal-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-slate-800 prose-code:text-teal-600 prose-code:bg-teal-50 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-blockquote:border-l-teal-500 prose-blockquote:bg-teal-50 prose-blockquote:py-1"
              dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }}
            />
          </CardContent>
        </Card>

        {/* Article Footer */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-800 mb-2">Found this helpful?</h3>
              <p className="text-gray-600 text-sm">
                Explore more insights about startup ideas and market analysis.
              </p>
            </div>
            <div className="flex gap-4">
              <Link href="/idea-database">
                <Button variant="outline">
                  Browse Ideas
                </Button>
              </Link>
              <Link href="/idea-agent">
                <Button className="bg-teal-600 hover:bg-teal-700 text-white">
                  Validate Your Idea
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Related Articles Section */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <h3 className="text-xl font-semibold text-slate-800 mb-4">Continue Reading</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link href="/blog">
              <Card className="border border-gray-200 hover:shadow-md transition-all cursor-pointer">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-slate-800 mb-2">More Articles</h4>
                  <p className="text-gray-600 text-sm">
                    Discover more insights about entrepreneurship and business strategy.
                  </p>
                </CardContent>
              </Card>
            </Link>
            <Link href="/trends">
              <Card className="border border-gray-200 hover:shadow-md transition-all cursor-pointer">
                <CardContent className="p-6">
                  <h4 className="font-semibold text-slate-800 mb-2">Market Trends</h4>
                  <p className="text-gray-600 text-sm">
                    Stay updated with the latest market trends and opportunities.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}