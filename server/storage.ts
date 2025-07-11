import { users, ideas, marketData, userValidations, type User, type InsertUser, type Idea, type InsertIdea, type MarketData, type InsertMarketData, type UserValidation, type InsertUserValidation } from "@shared/schema";
import { db } from "./db";
import { eq, sql, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getIdea(id: number): Promise<Idea | undefined>;
  getIdeas(): Promise<Idea[]>;
  createIdea(idea: InsertIdea): Promise<Idea>;
  getTodaysIdea(): Promise<Idea | undefined>;
  unsetCurrentIdeaOfTheDay(): Promise<void>;
  getMarketData(): Promise<MarketData[]>;
  createMarketData(data: InsertMarketData): Promise<MarketData>;
  createUserValidation(validation: InsertUserValidation): Promise<UserValidation>;
  getUserValidations(userId: number): Promise<UserValidation[]>;
  getUserValidation(id: number): Promise<UserValidation | undefined>;
  updateUserValidationsUsed(userId: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: number): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    // Set default subscription tier to free with proper limits
    const userToCreate = {
      ...insertUser,
      subscriptionTier: insertUser.subscriptionTier || 'free',
      validationsUsed: insertUser.validationsUsed || 0,
      validationsLimit: insertUser.validationsLimit || 0, // Free tier gets 0 validations
    };
    
    const [user] = await db
      .insert(users)
      .values(userToCreate)
      .returning();
    return user;
  }

  async getIdea(id: number): Promise<Idea | undefined> {
    const [idea] = await db.select().from(ideas).where(eq(ideas.id, id));
    return idea || undefined;
  }

  async getIdeas(): Promise<Idea[]> {
    return await db.select().from(ideas);
  }

  async createIdea(insertIdea: InsertIdea): Promise<Idea> {
    const [idea] = await db
      .insert(ideas)
      .values(insertIdea)
      .returning();
    return idea;
  }

  async getTodaysIdea(): Promise<Idea | undefined> {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [idea] = await db
      .select()
      .from(ideas)
      .where(
        sql`${ideas.isIdeaOfTheDay} = true AND ${ideas.ideaOfTheDayDate} >= ${today} AND ${ideas.ideaOfTheDayDate} < ${tomorrow}`
      )
      .limit(1);
    
    return idea || undefined;
  }

  async unsetCurrentIdeaOfTheDay(): Promise<void> {
    await db
      .update(ideas)
      .set({ isIdeaOfTheDay: false })
      .where(sql`${ideas.isIdeaOfTheDay} = true`);
  }

  async getMarketData(): Promise<MarketData[]> {
    return await db.select().from(marketData);
  }

  async createMarketData(insertMarketData: InsertMarketData): Promise<MarketData> {
    const [data] = await db
      .insert(marketData)
      .values(insertMarketData)
      .returning();
    return data;
  }

  async createUserValidation(insertValidation: InsertUserValidation): Promise<UserValidation> {
    const [validation] = await db
      .insert(userValidations)
      .values(insertValidation)
      .returning();
    return validation;
  }

  async getUserValidations(userId: number): Promise<UserValidation[]> {
    const validations = await db
      .select()
      .from(userValidations)
      .where(eq(userValidations.userId, userId))
      .orderBy(desc(userValidations.createdAt));
    return validations;
  }

  async getUserValidation(id: number): Promise<UserValidation | undefined> {
    const [validation] = await db
      .select()
      .from(userValidations)
      .where(eq(userValidations.id, id));
    return validation || undefined;
  }

  async updateUserValidationsUsed(userId: number): Promise<void> {
    await db
      .update(users)
      .set({ 
        validationsUsed: sql`${users.validationsUsed} + 1`,
        updatedAt: new Date()
      })
      .where(eq(users.id, userId));
  }
}

export const storage = new DatabaseStorage();
