import type { Express, Request, Response, NextFunction } from "express";
import { createServer, type Server } from "http";
import { insertUserSchema, insertIdeaSchema, insertMarketDataSchema, insertBlogPostSchema, insertEmailSubscriberSchema } from "@shared/schema";
import { storage } from "./storage";
import { aiService } from "./aiService";
import { blogService } from "./blogService";
import bcrypt from "bcrypt";

// Extend Express Request type to include user
declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

// Extend Express Session type
declare module 'express-session' {
  interface SessionData {
    userId: number;
  }
}

// Authentication middleware
async function requireAuth(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.session?.userId) {
      return res.status(401).json({ error: "Authentication required" });
    }
    
    const user = await storage.getUser(req.session.userId);
    if (!user) {
      return res.status(401).json({ error: "Authentication required" });
    }
    
    req.user = user;
    next();
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Authentication routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      const user = await storage.getUserByUsername(username);
      
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      // Compare password with hashed password
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        return res.status(401).json({ error: "Invalid credentials" });
      }
      
      // Set user in session
      req.session.userId = user.id;
      
      // Save session explicitly
      req.session.save((err) => {
        if (err) {
          console.error('Session save error:', err);
        } else {
          console.log('Session saved successfully for user:', user.id);
        }
      });
      
      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/auth/signup", async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      
      // Check if user already exists
      const existingUser = await storage.getUserByUsername(validatedData.username);
      if (existingUser) {
        return res.status(409).json({ error: "Username already exists" });
      }
      
      // Hash password before storing
      const hashedPassword = await bcrypt.hash(validatedData.password, 10);
      const userToCreate = {
        ...validatedData,
        password: hashedPassword,
      };
      
      const user = await storage.createUser(userToCreate);
      
      // Set user in session
      req.session.userId = user.id;
      
      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(400).json({ error: "Invalid user data" });
    }
  });

  // Session check route
  app.get("/api/auth/me", requireAuth, async (req, res) => {
    try {
      const user = await storage.getUser(req.user.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      
      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;
      res.json(userWithoutPassword);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Logout route
  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Could not log out" });
      }
      res.json({ message: "Logged out successfully" });
    });
  });

  // User routes
  app.get("/api/users/:id", async (req, res) => {
    try {
      const user = await storage.getUser(parseInt(req.params.id));
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/users", async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      const user = await storage.createUser(validatedData);
      res.json(user);
    } catch (error) {
      res.status(400).json({ error: "Invalid user data" });
    }
  });

  // Idea routes
  app.get("/api/ideas", async (req, res) => {
    try {
      const ideas = await storage.getIdeas();
      res.json(ideas);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/ideas/:id", async (req, res) => {
    try {
      const idea = await storage.getIdea(parseInt(req.params.id));
      if (!idea) {
        return res.status(404).json({ error: "Idea not found" });
      }
      res.json(idea);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/ideas", async (req, res) => {
    try {
      const validatedData = insertIdeaSchema.parse(req.body);
      const idea = await storage.createIdea(validatedData);
      res.json(idea);
    } catch (error) {
      res.status(400).json({ error: "Invalid idea data" });
    }
  });

  // Market data routes
  app.get("/api/market-data", async (req, res) => {
    try {
      const marketData = await storage.getMarketData();
      res.json(marketData);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/market-data", async (req, res) => {
    try {
      const validatedData = insertMarketDataSchema.parse(req.body);
      const data = await storage.createMarketData(validatedData);
      res.json(data);
    } catch (error) {
      res.status(400).json({ error: "Invalid market data" });
    }
  });

  // Daily idea routes
  app.get("/api/idea-of-the-day", async (req, res) => {
    try {
      const todaysIdea = await storage.getTodaysIdea();
      if (!todaysIdea) {
        return res.status(404).json({ error: "No idea of the day found" });
      }
      res.json(todaysIdea);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/generate-daily-idea", async (req, res) => {
    try {
      await aiService.generateAndSetDailyIdea();
      const newIdea = await storage.getTodaysIdea();
      res.json({ success: true, idea: newIdea });
    } catch (error) {
      console.error("Error generating daily idea:", error);
      res.status(500).json({ error: "Failed to generate daily idea" });
    }
  });

  // Initialize daily idea if needed
  app.post("/api/initialize-daily-idea", async (req, res) => {
    try {
      const existingIdea = await storage.getTodaysIdea();
      if (existingIdea) {
        return res.json({ success: true, message: "Daily idea already exists", idea: existingIdea });
      }
      
      await aiService.generateAndSetDailyIdea();
      const newIdea = await storage.getTodaysIdea();
      res.json({ success: true, message: "Daily idea generated", idea: newIdea });
    } catch (error) {
      console.error("Error initializing daily idea:", error);
      res.status(500).json({ error: "Failed to initialize daily idea" });
    }
  });

  // User validation routes
  app.post("/api/validate-idea", requireAuth, async (req, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Authentication required" });
      }

      const { ideaText } = req.body;
      if (!ideaText || typeof ideaText !== 'string' || ideaText.trim().length < 50) {
        return res.status(400).json({ error: "Please provide a detailed idea description (at least 50 characters)" });
      }

      // Check if user has remaining validations
      const user = await storage.getUser(req.user.id);
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      if (user.subscriptionTier === 'free') {
        return res.status(403).json({ error: "Upgrade to Hustle Pro to validate ideas" });
      }

      if (user.validationsUsed >= user.validationsLimit) {
        return res.status(403).json({ error: "Validation limit reached. Upgrade or purchase additional validations." });
      }

      // Validate the idea using AI
      const validationData = await aiService.validateUserIdea(user.id, ideaText.trim());
      
      // Save validation to database
      const validation = await storage.createUserValidation(validationData);
      
      // Update user's validation count
      await storage.updateUserValidationsUsed(user.id);

      res.json({ 
        success: true, 
        validation: validation,
        remainingValidations: user.validationsLimit - user.validationsUsed - 1
      });
    } catch (error) {
      console.error("Error validating idea:", error);
      res.status(500).json({ error: "Failed to validate idea" });
    }
  });

  app.get("/api/user-validations", requireAuth, async (req, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Authentication required" });
      }

      const validations = await storage.getUserValidations(req.user.id);
      res.json(validations);
    } catch (error) {
      console.error("Error fetching user validations:", error);
      res.status(500).json({ error: "Failed to fetch validations" });
    }
  });

  app.get("/api/user-validations/:id", requireAuth, async (req, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Authentication required" });
      }

      const validationId = parseInt(req.params.id);
      const validation = await storage.getUserValidation(validationId);
      
      if (!validation) {
        return res.status(404).json({ error: "Validation not found" });
      }

      // Check if validation belongs to current user
      if (validation.userId !== req.user.id) {
        return res.status(403).json({ error: "Access denied" });
      }

      res.json(validation);
    } catch (error) {
      console.error("Error fetching validation:", error);
      res.status(500).json({ error: "Failed to fetch validation" });
    }
  });

  // Trend analysis API
  app.post("/api/analyze-trend", async (req, res) => {
    try {
      const { query } = req.body;
      if (!query) {
        return res.status(400).json({ error: "Query is required" });
      }
      
      const trendAnalysis = await aiService.analyzeTrend(query);
      res.json(trendAnalysis);
    } catch (error) {
      console.error("Error analyzing trend:", error);
      res.status(500).json({ error: "Failed to analyze trend" });
    }
  });

  // Blog API routes
  app.get("/api/blog", async (req, res) => {
    try {
      const posts = await blogService.getBlogPosts();
      res.json(posts);
    } catch (error) {
      console.error("Error fetching blog posts:", error);
      res.status(500).json({ error: "Failed to fetch blog posts" });
    }
  });

  app.get("/api/blog/:id", async (req, res) => {
    try {
      const postId = parseInt(req.params.id);
      const post = await blogService.getBlogPost(postId);
      
      if (!post) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      
      res.json(post);
    } catch (error) {
      console.error("Error fetching blog post:", error);
      res.status(500).json({ error: "Failed to fetch blog post" });
    }
  });

  app.get("/api/blog/slug/:slug", async (req, res) => {
    try {
      const slug = req.params.slug;
      const post = await blogService.getBlogPostBySlug(slug);
      
      if (!post) {
        return res.status(404).json({ error: "Blog post not found" });
      }
      
      res.json(post);
    } catch (error) {
      console.error("Error fetching blog post:", error);
      res.status(500).json({ error: "Failed to fetch blog post" });
    }
  });

  app.post("/api/blog/generate", async (req, res) => {
    try {
      const { count = 10 } = req.body;
      await blogService.generateMultipleBlogPosts(count);
      res.json({ success: true, message: `Generated ${count} blog posts` });
    } catch (error) {
      console.error("Error generating blog posts:", error);
      res.status(500).json({ error: "Failed to generate blog posts" });
    }
  });

  // Email subscription API
  app.post("/api/email-subscribe", async (req, res) => {
    try {
      const { email, source = "website" } = req.body;
      
      if (!email) {
        return res.status(400).json({ error: "Email is required" });
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ error: "Invalid email format" });
      }

      // Check if email already exists
      const existingSubscriber = await storage.getEmailSubscriber(email);
      if (existingSubscriber) {
        if (existingSubscriber.subscribed) {
          return res.status(400).json({ error: "Email already subscribed" });
        } else {
          // Resubscribe existing email
          await storage.updateEmailSubscriber(existingSubscriber.id, { subscribed: true });
          return res.json({ success: true, message: "Successfully resubscribed" });
        }
      }

      // Create new subscriber
      const subscriber = await storage.createEmailSubscriber({
        email,
        source,
        subscribed: true
      });

      res.json({ success: true, message: "Successfully subscribed", subscriber });
    } catch (error) {
      console.error("Error subscribing email:", error);
      res.status(500).json({ error: "Failed to subscribe email" });
    }
  });

  // User account management API
  app.put("/api/user/profile", requireAuth, async (req, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Authentication required" });
      }

      const { username, email } = req.body;
      const updates: any = {};

      if (username && username !== req.user.username) {
        // Check if username is already taken
        const existingUser = await storage.getUserByUsername(username);
        if (existingUser && existingUser.id !== req.user.id) {
          return res.status(400).json({ error: "Username already taken" });
        }
        updates.username = username;
      }

      if (email && email !== req.user.email) {
        // For now, skip email uniqueness check - can be added later if needed
        updates.email = email;
      }

      if (Object.keys(updates).length === 0) {
        return res.status(400).json({ error: "No updates provided" });
      }

      const updatedUser = await storage.updateUser(req.user.id, updates);
      const { password: _, ...userWithoutPassword } = updatedUser;
      
      res.json({ success: true, user: userWithoutPassword });
    } catch (error) {
      console.error("Error updating profile:", error);
      res.status(500).json({ error: "Failed to update profile" });
    }
  });

  app.put("/api/user/password", requireAuth, async (req, res) => {
    try {
      if (!req.user) {
        return res.status(401).json({ error: "Authentication required" });
      }

      const { currentPassword, newPassword } = req.body;
      
      if (!currentPassword || !newPassword) {
        return res.status(400).json({ error: "Current password and new password are required" });
      }

      if (newPassword.length < 6) {
        return res.status(400).json({ error: "New password must be at least 6 characters long" });
      }

      // Verify current password
      const isCurrentPasswordValid = await bcrypt.compare(currentPassword, req.user.password);
      if (!isCurrentPasswordValid) {
        return res.status(400).json({ error: "Current password is incorrect" });
      }

      // Hash new password
      const hashedNewPassword = await bcrypt.hash(newPassword, 10);
      
      // Update password
      await storage.updateUser(req.user.id, { password: hashedNewPassword });
      
      res.json({ success: true, message: "Password updated successfully" });
    } catch (error) {
      console.error("Error updating password:", error);
      res.status(500).json({ error: "Failed to update password" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
