import { 
  type User, 
  type InsertUser,
  type Project,
  type InsertProject,
  type Task,
  type InsertTask,
  type Category,
  type InsertCategory,
  type FocusSession,
  type InsertFocusSession
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Project methods
  getProjects(userId: string): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, project: Partial<Project>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;

  // Task methods
  getTasks(projectId: string): Promise<Task[]>;
  getTask(id: string): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, task: Partial<Task>): Promise<Task | undefined>;
  deleteTask(id: string): Promise<boolean>;

  // Category methods
  getCategories(userId: string): Promise<Category[]>;
  createCategory(category: InsertCategory): Promise<Category>;
  deleteCategory(id: string): Promise<boolean>;

  // Focus session methods
  getFocusSessions(userId: string): Promise<FocusSession[]>;
  createFocusSession(session: InsertFocusSession): Promise<FocusSession>;
  updateFocusSession(id: string, session: Partial<FocusSession>): Promise<FocusSession | undefined>;

  // Analytics methods
  getProjectStats(userId: string): Promise<{
    activeProjects: number;
    completedProjects: number;
    overdueTasks: number;
    completedTasks: number;
    totalFocusTime: number;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private projects: Map<string, Project>;
  private tasks: Map<string, Task>;
  private categories: Map<string, Category>;
  private focusSessions: Map<string, FocusSession>;

  constructor() {
    this.users = new Map();
    this.projects = new Map();
    this.tasks = new Map();
    this.categories = new Map();
    this.focusSessions = new Map();

    // Create a default user for demo purposes
    const defaultUser: User = {
      id: "default-user",
      username: "alex",
      password: "password",
      email: "alex@company.com",
      name: "Alex Chen",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=32&h=32",
      createdAt: new Date(),
    };
    this.users.set(defaultUser.id, defaultUser);

    // Create default categories
    const defaultCategories: Category[] = [
      {
        id: "cat-1",
        name: "Design",
        color: "#6366f1",
        userId: "default-user",
        createdAt: new Date(),
      },
      {
        id: "cat-2",
        name: "Development",
        color: "#f59e0b",
        userId: "default-user",
        createdAt: new Date(),
      },
      {
        id: "cat-3",
        name: "Marketing",
        color: "#10b981",
        userId: "default-user",
        createdAt: new Date(),
      },
    ];
    defaultCategories.forEach(cat => this.categories.set(cat.id, cat));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id,
      avatar: insertUser.avatar || null,
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async getProjects(userId: string): Promise<Project[]> {
    return Array.from(this.projects.values()).filter(
      project => project.userId === userId
    );
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(project: InsertProject): Promise<Project> {
    const id = randomUUID();
    const newProject: Project = {
      ...project,
      id,
      description: project.description || null,
      status: project.status || "active",
      startDate: project.startDate ? new Date(project.startDate) : null,
      dueDate: project.dueDate ? new Date(project.dueDate) : null,
      completedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.projects.set(id, newProject);
    return newProject;
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;

    const updatedProject: Project = {
      ...project,
      ...updates,
      id,
      updatedAt: new Date(),
    };
    this.projects.set(id, updatedProject);
    return updatedProject;
  }

  async deleteProject(id: string): Promise<boolean> {
    // Also delete associated tasks
    const tasks = Array.from(this.tasks.values()).filter(task => task.projectId === id);
    tasks.forEach(task => this.tasks.delete(task.id));
    
    return this.projects.delete(id);
  }

  async getTasks(projectId: string): Promise<Task[]> {
    return Array.from(this.tasks.values()).filter(
      task => task.projectId === projectId
    );
  }

  async getTask(id: string): Promise<Task | undefined> {
    return this.tasks.get(id);
  }

  async createTask(task: InsertTask): Promise<Task> {
    const id = randomUUID();
    const newTask: Task = {
      ...task,
      id,
      description: task.description || null,
      priority: task.priority || "medium",
      status: task.status || "pending",
      dueDate: task.dueDate ? new Date(task.dueDate) : null,
      completedAt: null,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.tasks.set(id, newTask);
    return newTask;
  }

  async updateTask(id: string, updates: Partial<Task>): Promise<Task | undefined> {
    const task = this.tasks.get(id);
    if (!task) return undefined;

    const updatedTask: Task = {
      ...task,
      ...updates,
      id,
      updatedAt: new Date(),
    };
    this.tasks.set(id, updatedTask);
    return updatedTask;
  }

  async deleteTask(id: string): Promise<boolean> {
    return this.tasks.delete(id);
  }

  async getCategories(userId: string): Promise<Category[]> {
    return Array.from(this.categories.values()).filter(
      category => category.userId === userId
    );
  }

  async createCategory(category: InsertCategory): Promise<Category> {
    const id = randomUUID();
    const newCategory: Category = {
      ...category,
      id,
      createdAt: new Date(),
    };
    this.categories.set(id, newCategory);
    return newCategory;
  }

  async deleteCategory(id: string): Promise<boolean> {
    return this.categories.delete(id);
  }

  async getFocusSessions(userId: string): Promise<FocusSession[]> {
    return Array.from(this.focusSessions.values()).filter(
      session => session.userId === userId
    );
  }

  async createFocusSession(session: InsertFocusSession): Promise<FocusSession> {
    const id = randomUUID();
    const newSession: FocusSession = {
      ...session,
      id,
      type: session.type || "pomodoro",
      status: session.status || "active",
      projectId: session.projectId || null,
      startedAt: new Date(),
      completedAt: null,
    };
    this.focusSessions.set(id, newSession);
    return newSession;
  }

  async updateFocusSession(id: string, updates: Partial<FocusSession>): Promise<FocusSession | undefined> {
    const session = this.focusSessions.get(id);
    if (!session) return undefined;

    const updatedSession: FocusSession = {
      ...session,
      ...updates,
      id,
    };
    this.focusSessions.set(id, updatedSession);
    return updatedSession;
  }

  async getProjectStats(userId: string): Promise<{
    activeProjects: number;
    completedProjects: number;
    overdueTasks: number;
    completedTasks: number;
    totalFocusTime: number;
  }> {
    const projects = await this.getProjects(userId);
    const activeProjects = projects.filter(p => p.status === 'active').length;
    const completedProjects = projects.filter(p => p.status === 'completed').length;

    const allTasks = Array.from(this.tasks.values()).filter(task => 
      projects.some(p => p.id === task.projectId)
    );
    
    const now = new Date();
    const overdueTasks = allTasks.filter(task => 
      task.status === 'pending' && task.dueDate && task.dueDate < now
    ).length;
    
    const completedTasks = allTasks.filter(task => task.status === 'completed').length;

    const focusSessions = await this.getFocusSessions(userId);
    const totalFocusTime = focusSessions
      .filter(s => s.status === 'completed')
      .reduce((total, session) => total + session.duration, 0);

    return {
      activeProjects,
      completedProjects,
      overdueTasks,
      completedTasks,
      totalFocusTime,
    };
  }
}

export const storage = new MemStorage();
