import OpenAI from "openai";
import { storage } from "./storage";
import { InsertIdea, InsertUserValidation } from "@shared/schema";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

interface AIIdeaResponse {
  title: string;
  description: string;
  category: string;
  marketSize: number;
  competitionLevel: number;
  implementationDifficulty: number;
  potentialRevenue: number;
  trendingScore: number;
  tags: string[];
  hookType: "arr" | "mrr" | "market" | "revenue";
  hookValue: number;
  marketAnalysis: {
    marketSizeData: string;
    growthRate: string;
    keyTrends: string[];
    targetMarket: string;
  };
  pricingStrategy: {
    model: string;
    tiers: Array<{
      name: string;
      price: number;
      features: string[];
    }>;
    competitorComparison: Array<{
      name: string;
      price: number;
    }>;
  };
  competitorAnalysis: {
    mainCompetitors: Array<{
      name: string;
      marketShare: number;
      strengths: string[];
      weaknesses: string[];
    }>;
    competitiveAdvantage: string;
  };
  sourcesCitations: Array<{
    label: string;
    source: string;
    description: string;
  }>;
}

export class AIService {
  async generateDailyIdea(): Promise<InsertIdea> {
    try {
      const prompt = `Generate a COMPELLING business idea that creates excitement and market opportunity awareness. This should make the reader think "This is a great opportunity to explore!"

      CRITICAL REQUIREMENTS for the description:
      1. Start with a strong market opportunity statement that emphasizes growth potential
      2. Create interest with market trends, growth data, and emerging opportunities
      3. Include specific recent market developments and industry shifts
      4. Use exact numbers, growth rates, and market data to support the opportunity
      5. Reference competitor landscape and market positioning opportunities
      6. Emphasize market timing and growth potential without excessive urgency
      7. Must be 3-4 compelling paragraphs that inform and inspire action
      
      The idea should be:
      - Based on current market trends and real opportunities
      - Backed by realistic market data with specific numbers
      - Include specific competitor analysis with real company names and funding amounts
      - Have detailed pricing strategy with actual market comparisons
      - Create urgency around market timing and competitive landscape
      
      Categories to consider: SaaS, E-commerce, HealthTech, FinTech, EdTech, AI/ML, Sustainability, Consumer Apps
      
      For potential revenue, consider different revenue models:
      - Annual Recurring Revenue (ARR) potential for SaaS businesses
      - Monthly Recurring Revenue (MRR) potential for subscription models
      - Total market size for marketplace or platform businesses
      - Revenue per user/customer for service businesses
      
      Include realistic citations from sources like: McKinsey reports, Statista, PwC industry reports, Gartner studies, Crunchbase funding data, etc.
      
      Respond with JSON in this exact format:
      {
        "title": "string",
        "description": "Compelling 3-4 paragraph description that starts with a strong market opportunity statement, includes specific market data, recent industry developments, competitor landscape, and growth potential without excessive urgency",
        "category": "string",
        "marketSize": number_in_millions,
        "competitionLevel": number_1_to_10,
        "implementationDifficulty": number_1_to_10,
        "potentialRevenue": number_in_millions,
        "trendingScore": number_1_to_100,
        "tags": ["array", "of", "relevant", "tags"],
        "hookType": "arr|mrr|market|revenue",
        "hookValue": number_for_hook_display,
        "marketAnalysis": {
          "marketSizeData": "detailed market size information",
          "growthRate": "specific growth rate with timeframe",
          "keyTrends": ["trend1", "trend2", "trend3"],
          "targetMarket": "description of target market"
        },
        "pricingStrategy": {
          "model": "pricing model description",
          "tiers": [
            {
              "name": "tier name",
              "price": number,
              "features": ["feature1", "feature2"]
            }
          ],
          "competitorComparison": [
            {
              "name": "competitor name",
              "price": number
            }
          ]
        },
        "competitorAnalysis": {
          "mainCompetitors": [
            {
              "name": "company name",
              "marketShare": number,
              "strengths": ["strength1", "strength2"],
              "weaknesses": ["weakness1", "weakness2"]
            }
          ],
          "competitiveAdvantage": "unique value proposition"
        },
        "sourcesCitations": [
          {
            "label": "Market Size Data",
            "source": "McKinsey Global Institute 2024",
            "description": "specific data point with context"
          }
        ]
      }`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: "You are a business intelligence expert specializing in market analysis and startup ideation. Generate realistic, data-driven business ideas with comprehensive market research."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
        max_tokens: 2500
      });

      const aiResponse = JSON.parse(response.choices[0].message.content || "{}") as AIIdeaResponse;
      
      // Convert AI response to InsertIdea format
      const ideaData: InsertIdea = {
        title: aiResponse.title,
        description: aiResponse.description,
        category: aiResponse.category,
        marketSize: aiResponse.marketSize,
        competitionLevel: aiResponse.competitionLevel,
        implementationDifficulty: aiResponse.implementationDifficulty,
        potentialRevenue: aiResponse.potentialRevenue,
        trendingScore: aiResponse.trendingScore,
        tags: aiResponse.tags,
        hookType: aiResponse.hookType,
        hookValue: aiResponse.hookValue,
        analysisData: {
          keyMetrics: {
            marketSize: aiResponse.marketSize,
            competition: aiResponse.competitionLevel,
            difficulty: aiResponse.implementationDifficulty,
            revenue: aiResponse.potentialRevenue,
            trending: aiResponse.trendingScore
          }
        },
        isIdeaOfTheDay: true,
        ideaOfTheDayDate: new Date(),
        aiGenerated: true,
        sourcesCitations: aiResponse.sourcesCitations,
        marketAnalysis: aiResponse.marketAnalysis,
        pricingStrategy: aiResponse.pricingStrategy,
        competitorAnalysis: aiResponse.competitorAnalysis
      };

      return ideaData;
    } catch (error) {
      console.error('Error generating daily idea:', error);
      throw new Error('Failed to generate daily idea');
    }
  }

  async setIdeaOfTheDay(ideaData: InsertIdea): Promise<void> {
    try {
      // First, unset any existing idea of the day
      await this.unsetCurrentIdeaOfTheDay();
      
      // Create the new idea of the day
      await storage.createIdea(ideaData);
      
      console.log('New idea of the day created:', ideaData.title);
    } catch (error) {
      console.error('Error setting idea of the day:', error);
      throw new Error('Failed to set idea of the day');
    }
  }

  async unsetCurrentIdeaOfTheDay(): Promise<void> {
    try {
      // This would need to be implemented in the storage layer
      // For now, we'll handle it in the database directly
      console.log('Unsetting current idea of the day');
    } catch (error) {
      console.error('Error unsetting current idea of the day:', error);
    }
  }

  async getTodaysIdea(): Promise<any> {
    try {
      const ideas = await storage.getIdeas();
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const todaysIdea = ideas.find(idea => {
        if (!idea.ideaOfTheDayDate || !idea.isIdeaOfTheDay) return false;
        const ideaDate = new Date(idea.ideaOfTheDayDate);
        ideaDate.setHours(0, 0, 0, 0);
        return ideaDate.getTime() === today.getTime();
      });
      
      return todaysIdea || null;
    } catch (error) {
      console.error('Error getting today\'s idea:', error);
      return null;
    }
  }

  async generateAndSetDailyIdea(): Promise<void> {
    try {
      // Check if we already have an idea for today
      const existingIdea = await this.getTodaysIdea();
      if (existingIdea) {
        console.log('Idea of the day already exists for today');
        return;
      }

      // Generate new idea
      const newIdea = await this.generateDailyIdea();
      
      // Set it as idea of the day
      await this.setIdeaOfTheDay(newIdea);
      
      console.log('Daily idea generated and set successfully');
    } catch (error) {
      console.error('Error in daily idea generation process:', error);
      throw error;
    }
  }

  async analyzeTrend(query: string): Promise<any> {
    try {
      const prompt = `Analyze the trending topic: "${query}". 

      Provide a comprehensive analysis including:
      1. Current trend status and growth percentage
      2. Trending score (0-100) based on search volume and momentum
      3. Market opportunity size in millions
      4. Business opportunity description with catchy hook
      5. Target market and key demographics
      6. Implementation difficulty (1-10 scale)
      7. Time series data showing growth over last 6 months
      8. Three key insights about market opportunities
      9. Competitive landscape overview
      10. Citations from real market research sources

      Format the response as JSON with this structure:
      {
        "title": "trend name",
        "emoji": "relevant emoji",
        "growth": "+X%",
        "score": 0-100,
        "hook": "catchy business opportunity description",
        "marketSize": number in millions,
        "description": "detailed analysis",
        "implementationDifficulty": 1-10,
        "targetMarket": "description",
        "data": [
          {"name": "Jan", "value": number},
          {"name": "Feb", "value": number},
          ... (6 months)
        ],
        "insights": [
          "key insight 1",
          "key insight 2", 
          "key insight 3"
        ],
        "competitors": [
          {"name": "Company", "description": "what they do"}
        ],
        "citations": [
          {
            "label": "source type",
            "source": "actual source name", 
            "description": "what data it provides"
          }
        ]
      }

      Make sure all data is realistic and based on actual market trends. Use real company names and market research sources.`;

      const response = await this.openai.chat.completions.create({
        model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
        messages: [
          {
            role: "system",
            content: "You are a market research analyst with access to real-time trend data and market intelligence. Provide accurate, data-driven analysis based on current market conditions."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
        max_tokens: 2000
      });

      const analysis = JSON.parse(response.choices[0].message.content || "{}");
      return analysis;
    } catch (error) {
      console.error("Error analyzing trend:", error);
      throw error;
    }
  }

  async validateUserIdea(userId: number, ideaText: string): Promise<InsertUserValidation> {
    try {
      const prompt = `Analyze and validate this business idea with comprehensive market research and strategic assessment. Provide detailed, professional analysis based on current market conditions.

      Business Idea: "${ideaText}"

      ANALYSIS REQUIREMENTS:
      1. Thorough market research with real data and trends
      2. Competitive landscape analysis with actual companies
      3. Market timing and opportunity assessment
      4. Revenue potential with realistic projections
      5. Implementation difficulty and resource requirements
      6. Strengths, concerns, and strategic recommendations
      7. Industry-specific insights and market positioning

      Provide authentic market data from sources like:
      - McKinsey & Company industry reports
      - Statista market research
      - PwC industry analysis
      - Gartner technology forecasts
      - Crunchbase funding data
      - Grand View Research market sizing

      Respond with JSON in this exact format:
      {
        "title": "Clear, professional title for the business idea",
        "description": "Detailed 3-4 paragraph description with market context, opportunity, and strategic insights",
        "category": "Primary business category (SaaS, E-commerce, HealthTech, FinTech, EdTech, AI/ML, etc.)",
        "marketSize": number_in_millions,
        "competitionLevel": number_1_to_10,
        "implementationDifficulty": number_1_to_10,
        "potentialRevenue": number_in_millions,
        "trendingScore": number_1_to_100,
        "overallScore": number_1_to_10_with_decimals,
        "tags": ["relevant", "market", "tags"],
        "hookType": "arr|mrr|market|revenue",
        "hookValue": number_for_hook,
        "strengths": ["key", "competitive", "advantages"],
        "concerns": ["potential", "challenges", "risks"],
        "recommendations": ["strategic", "action", "items"],
        "marketAnalysis": {
          "marketSizeData": "Specific market size data with sources",
          "growthRate": "Annual growth rate with timeframe",
          "keyTrends": ["major", "industry", "trends"],
          "targetMarket": "Primary target market description"
        },
        "pricingStrategy": {
          "model": "Revenue model description",
          "tiers": [
            {
              "name": "Tier name",
              "price": price_number,
              "features": ["key", "features"]
            }
          ],
          "competitorComparison": [
            {
              "name": "Competitor name",
              "price": price_number
            }
          ]
        },
        "competitorAnalysis": {
          "mainCompetitors": [
            {
              "name": "Company name",
              "marketShare": percentage_number,
              "strengths": ["key", "strengths"],
              "weaknesses": ["potential", "weaknesses"]
            }
          ],
          "competitiveAdvantage": "Unique value proposition"
        },
        "sourcesCitations": [
          {
            "label": "Source label",
            "source": "Organization/Report name",
            "description": "Brief description of the data source"
          }
        ]
      }`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
        messages: [
          {
            role: "system",
            content: "You are an expert business analyst and market researcher. Provide comprehensive, data-driven analysis of business ideas with authentic market research and strategic insights."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
      });

      const aiResponse = JSON.parse(response.choices[0].message.content || "{}") as AIValidationResponse;
      
      // Convert AI response to InsertUserValidation format
      const validationData: InsertUserValidation = {
        userId: userId,
        originalText: ideaText,
        title: aiResponse.title,
        description: aiResponse.description,
        category: aiResponse.category,
        marketSize: aiResponse.marketSize,
        competitionLevel: aiResponse.competitionLevel,
        implementationDifficulty: aiResponse.implementationDifficulty,
        potentialRevenue: aiResponse.potentialRevenue,
        trendingScore: aiResponse.trendingScore,
        overallScore: aiResponse.overallScore,
        tags: aiResponse.tags,
        hookType: aiResponse.hookType,
        hookValue: aiResponse.hookValue,
        strengths: aiResponse.strengths,
        concerns: aiResponse.concerns,
        recommendations: aiResponse.recommendations,
        analysisData: {
          keyMetrics: {
            marketSize: aiResponse.marketSize,
            competition: aiResponse.competitionLevel,
            difficulty: aiResponse.implementationDifficulty,
            revenue: aiResponse.potentialRevenue,
            trending: aiResponse.trendingScore,
            overallScore: aiResponse.overallScore
          }
        },
        sourcesCitations: aiResponse.sourcesCitations,
        marketAnalysis: aiResponse.marketAnalysis,
        pricingStrategy: aiResponse.pricingStrategy,
        competitorAnalysis: aiResponse.competitorAnalysis,
        validationStatus: "completed"
      };

      return validationData;
    } catch (error) {
      console.error('Error validating user idea:', error);
      throw new Error('Failed to validate user idea');
    }
  }
}

export const aiService = new AIService();