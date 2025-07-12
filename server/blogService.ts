import OpenAI from "openai";
import { storage } from "./storage";
import type { InsertBlogPost } from "@shared/schema";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export class BlogService {
  private generateSlug(title: string): string {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  async generateBlogPost(category: string, keywords: string[]): Promise<InsertBlogPost> {
    const prompt = `Write a comprehensive, SEO-optimized blog post about ${category} related to startup ideas and business innovation. Focus on these keywords: ${keywords.join(', ')}.

    The blog post should be:
    - 1500-2000 words long
    - SEO-friendly with natural keyword integration
    - Engaging and informative for entrepreneurs
    - Include practical insights and actionable advice
    - Written in a professional but accessible tone
    - Include specific examples and case studies when relevant

    Please format your response as JSON with the following structure:
    {
      "title": "Compelling, SEO-friendly title (60 characters max)",
      "content": "Full blog post content in markdown format",
      "excerpt": "Brief summary for previews (150 characters max)",
      "metaDescription": "SEO meta description (150 characters max)",
      "tags": ["array", "of", "relevant", "tags"],
      "category": "${category}"
    }

    Focus on providing genuine value to entrepreneurs looking to start or grow their businesses. Include market insights, trends, and practical advice that readers can implement.`;

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
        messages: [
          {
            role: "system",
            content: "You are an expert business blogger specializing in startup advice, market analysis, and business innovation. Write high-quality, SEO-optimized content that provides genuine value to entrepreneurs."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        max_tokens: 4000,
        temperature: 0.7
      });

      const blogData = JSON.parse(response.choices[0].message.content || '{}');
      
      const blogPost: InsertBlogPost = {
        title: blogData.title,
        slug: this.generateSlug(blogData.title),
        content: blogData.content,
        excerpt: blogData.excerpt,
        metaDescription: blogData.metaDescription,
        tags: blogData.tags || [],
        category: blogData.category || category,
        aiGenerated: true,
        published: true
      };

      return blogPost;
    } catch (error) {
      console.error('Failed to generate blog post:', error);
      throw new Error('Failed to generate blog post');
    }
  }

  async generateMultipleBlogPosts(count: number = 10): Promise<void> {
    const topics = [
      { category: "Startup Ideas", keywords: ["business ideas", "startup opportunities", "innovation", "entrepreneurship"] },
      { category: "Market Analysis", keywords: ["market research", "competitor analysis", "industry trends", "market size"] },
      { category: "Business Validation", keywords: ["idea validation", "market validation", "MVP", "product-market fit"] },
      { category: "Funding & Investment", keywords: ["startup funding", "venture capital", "angel investors", "fundraising"] },
      { category: "Growth Strategy", keywords: ["business growth", "scaling", "customer acquisition", "revenue optimization"] },
      { category: "Technology Trends", keywords: ["AI startups", "SaaS business", "fintech", "healthtech"] },
      { category: "Marketing & Sales", keywords: ["digital marketing", "customer acquisition", "sales funnel", "conversion"] },
      { category: "Product Development", keywords: ["product strategy", "development process", "user experience", "iteration"] },
      { category: "Leadership & Management", keywords: ["startup leadership", "team building", "company culture", "management"] },
      { category: "Financial Planning", keywords: ["startup finances", "budgeting", "cash flow", "financial planning"] }
    ];

    const promises = [];
    for (let i = 0; i < count; i++) {
      const topic = topics[i % topics.length];
      promises.push(this.generateAndSaveBlogPost(topic.category, topic.keywords));
      
      // Add delay to avoid rate limiting
      if (i > 0 && i % 5 === 0) {
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    await Promise.all(promises);
  }

  private async generateAndSaveBlogPost(category: string, keywords: string[]): Promise<void> {
    try {
      const blogPost = await this.generateBlogPost(category, keywords);
      await storage.createBlogPost(blogPost);
      console.log(`Generated blog post: ${blogPost.title}`);
    } catch (error) {
      console.error(`Failed to generate blog post for ${category}:`, error);
    }
  }

  async getBlogPosts() {
    return await storage.getBlogPosts();
  }

  async getBlogPost(id: number) {
    return await storage.getBlogPost(id);
  }

  async getBlogPostBySlug(slug: string) {
    return await storage.getBlogPostBySlug(slug);
  }
}

export const blogService = new BlogService();