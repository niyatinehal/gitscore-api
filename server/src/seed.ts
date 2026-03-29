import "dotenv/config";
import mongoose from "mongoose";
import { Company } from "./models/Company";
import { CodingTest } from "./models/CodingTest";

const companies = [
  {
    name: "Vercel",
    description: "Frontend cloud platform for deploying web applications instantly.",
    industry: "DevTools",
    size: "medium" as const,
    techStack: ["TypeScript", "Next.js", "React", "Go"],
    openRoles: [
      { title: "Senior Frontend Engineer", level: "Senior", location: "Remote" },
      { title: "Staff Platform Engineer", level: "Staff", location: "San Francisco, CA" },
    ],
    website: "https://vercel.com",
  },
  {
    name: "Stripe",
    description: "Financial infrastructure for the internet. Build payments, payouts, and financial services.",
    industry: "Fintech",
    size: "large" as const,
    techStack: ["Ruby", "TypeScript", "Go", "Python"],
    openRoles: [
      { title: "Backend Engineer", level: "Mid", location: "San Francisco, CA" },
      { title: "Full Stack Engineer", level: "Senior", location: "Remote" },
    ],
    website: "https://stripe.com",
  },
  {
    name: "Linear",
    description: "The issue tracking tool you'll enjoy using. Streamline software projects, sprints, tasks, and bug tracking.",
    industry: "DevTools",
    size: "startup" as const,
    techStack: ["TypeScript", "React", "Node.js", "PostgreSQL"],
    openRoles: [
      { title: "Full Stack Engineer", level: "Senior", location: "Remote" },
    ],
    website: "https://linear.app",
  },
  {
    name: "Figma",
    description: "Collaborative design tool for building meaningful products together.",
    industry: "Design",
    size: "large" as const,
    techStack: ["TypeScript", "C++", "WebAssembly", "React"],
    openRoles: [
      { title: "Software Engineer, Rendering", level: "Senior", location: "San Francisco, CA" },
      { title: "Frontend Engineer", level: "Mid", location: "New York, NY" },
    ],
    website: "https://figma.com",
  },
  {
    name: "PlanetScale",
    description: "The world's most advanced serverless MySQL platform.",
    industry: "Infrastructure",
    size: "small" as const,
    techStack: ["Go", "Vitess", "TypeScript", "MySQL"],
    openRoles: [
      { title: "Database Engineer", level: "Senior", location: "Remote" },
    ],
    website: "https://planetscale.com",
  },
  {
    name: "Datadog",
    description: "Cloud-scale monitoring and security platform for modern infrastructure and applications.",
    industry: "DevTools",
    size: "enterprise" as const,
    techStack: ["Go", "Python", "TypeScript", "Java"],
    openRoles: [
      { title: "Software Engineer, Platform", level: "Mid", location: "New York, NY" },
      { title: "Senior SRE", level: "Senior", location: "Remote" },
      { title: "Backend Engineer", level: "Junior", location: "Paris, France" },
    ],
    website: "https://datadoghq.com",
  },
  {
    name: "Notion",
    description: "All-in-one workspace for notes, docs, wikis, projects, and collaboration.",
    industry: "Productivity",
    size: "medium" as const,
    techStack: ["TypeScript", "React", "Kotlin", "PostgreSQL"],
    openRoles: [
      { title: "Frontend Engineer", level: "Senior", location: "San Francisco, CA" },
      { title: "Mobile Engineer (iOS)", level: "Mid", location: "New York, NY" },
    ],
    website: "https://notion.so",
  },
  {
    name: "Supabase",
    description: "The open source Firebase alternative. Build production apps with a Postgres database.",
    industry: "Infrastructure",
    size: "small" as const,
    techStack: ["TypeScript", "PostgreSQL", "Elixir", "Go"],
    openRoles: [
      { title: "Full Stack Engineer", level: "Senior", location: "Remote" },
      { title: "Developer Advocate", level: "Mid", location: "Remote" },
    ],
    website: "https://supabase.com",
  },
  {
    name: "Anthropic",
    description: "AI safety company building reliable, interpretable, and steerable AI systems.",
    industry: "AI/ML",
    size: "medium" as const,
    techStack: ["Python", "Rust", "TypeScript", "C++"],
    openRoles: [
      { title: "Research Engineer", level: "Senior", location: "San Francisco, CA" },
      { title: "Full Stack Engineer", level: "Mid", location: "San Francisco, CA" },
      { title: "Systems Engineer", level: "Senior", location: "Remote" },
    ],
    website: "https://anthropic.com",
  },
  {
    name: "Cloudflare",
    description: "Global cloud platform delivering security, performance, and reliability for web infrastructure.",
    industry: "Infrastructure",
    size: "enterprise" as const,
    techStack: ["Rust", "Go", "TypeScript", "C"],
    openRoles: [
      { title: "Systems Engineer", level: "Senior", location: "Austin, TX" },
      { title: "Frontend Engineer", level: "Mid", location: "London, UK" },
    ],
    website: "https://cloudflare.com",
  },
  {
    name: "Resend",
    description: "Email API for developers. Build, test, and send transactional emails at scale.",
    industry: "DevTools",
    size: "startup" as const,
    techStack: ["TypeScript", "React", "Next.js", "PostgreSQL"],
    openRoles: [
      { title: "Founding Engineer", level: "Senior", location: "Remote" },
    ],
    website: "https://resend.com",
  },
  {
    name: "Wiz",
    description: "Cloud security platform providing full-stack visibility and risk assessment.",
    industry: "Security",
    size: "large" as const,
    techStack: ["Python", "Go", "TypeScript", "React"],
    openRoles: [
      { title: "Backend Engineer", level: "Senior", location: "New York, NY" },
      { title: "Security Engineer", level: "Mid", location: "Tel Aviv, Israel" },
    ],
    website: "https://wiz.io",
  },
];

const codingTests = [
  {
    title: "Two Sum",
    description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers that add up to `target`. You may assume each input has exactly one solution.",
    category: "algorithms",
    difficulty: "easy" as const,
    timeLimit: 15,
    starterCode: "function twoSum(nums: number[], target: number): number[] {\n  // Your code here\n}",
    testCases: [
      { input: "[2,7,11,15], 9", expectedOutput: "[0,1]", hidden: false },
      { input: "[3,2,4], 6", expectedOutput: "[1,2]", hidden: false },
      { input: "[3,3], 6", expectedOutput: "[0,1]", hidden: true },
    ],
  },
  {
    title: "Valid Parentheses",
    description: "Given a string `s` containing just the characters `(`, `)`, `{`, `}`, `[` and `]`, determine if the input string is valid. A string is valid if open brackets are closed by the same type and in the correct order.",
    category: "algorithms",
    difficulty: "easy" as const,
    timeLimit: 15,
    starterCode: "function isValid(s: string): boolean {\n  // Your code here\n}",
    testCases: [
      { input: '"()"', expectedOutput: "true", hidden: false },
      { input: '"()[]{}"', expectedOutput: "true", hidden: false },
      { input: '"(]"', expectedOutput: "false", hidden: false },
      { input: '"{[]}"', expectedOutput: "true", hidden: true },
    ],
  },
  {
    title: "Reverse Linked List",
    description: "Given the head of a singly linked list, reverse the list, and return the reversed list. Each node has a `val` and `next` property.",
    category: "algorithms",
    difficulty: "medium" as const,
    timeLimit: 20,
    starterCode: "class ListNode {\n  val: number;\n  next: ListNode | null;\n  constructor(val = 0, next: ListNode | null = null) {\n    this.val = val;\n    this.next = next;\n  }\n}\n\nfunction reverseList(head: ListNode | null): ListNode | null {\n  // Your code here\n}",
    testCases: [
      { input: "[1,2,3,4,5]", expectedOutput: "[5,4,3,2,1]", hidden: false },
      { input: "[1,2]", expectedOutput: "[2,1]", hidden: false },
      { input: "[]", expectedOutput: "[]", hidden: true },
    ],
  },
  {
    title: "LRU Cache",
    description: "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement `get(key)` and `put(key, value)` in O(1) time.",
    category: "system-design",
    difficulty: "hard" as const,
    timeLimit: 40,
    starterCode: "class LRUCache {\n  constructor(capacity: number) {\n    // Initialize\n  }\n\n  get(key: number): number {\n    // Return value or -1\n  }\n\n  put(key: number, value: number): void {\n    // Insert/update key-value pair\n  }\n}",
    testCases: [
      { input: "capacity=2, put(1,1), put(2,2), get(1)", expectedOutput: "1", hidden: false },
      { input: "capacity=2, put(1,1), put(2,2), put(3,3), get(2)", expectedOutput: "-1", hidden: false },
      { input: "capacity=1, put(1,1), put(2,2), get(1)", expectedOutput: "-1", hidden: true },
    ],
  },
  {
    title: "Promise.all Implementation",
    description: "Implement a function `promiseAll` that takes an array of promises and returns a single promise that resolves with an array of results when all input promises resolve, or rejects with the first rejection reason.",
    category: "javascript",
    difficulty: "medium" as const,
    timeLimit: 25,
    starterCode: "function promiseAll<T>(promises: Promise<T>[]): Promise<T[]> {\n  // Your code here\n}",
    testCases: [
      { input: "[Promise.resolve(1), Promise.resolve(2)]", expectedOutput: "[1,2]", hidden: false },
      { input: "[]", expectedOutput: "[]", hidden: false },
      { input: "[Promise.resolve(1), Promise.reject('err')]", expectedOutput: "Rejects with 'err'", hidden: true },
    ],
  },
  {
    title: "Debounce Function",
    description: "Implement a `debounce` function that delays invoking `func` until after `wait` milliseconds have elapsed since the last time it was called.",
    category: "javascript",
    difficulty: "easy" as const,
    timeLimit: 15,
    starterCode: "function debounce<T extends (...args: any[]) => any>(func: T, wait: number): T {\n  // Your code here\n}",
    testCases: [
      { input: "call 3 times within 100ms, wait=200ms", expectedOutput: "func called once", hidden: false },
      { input: "call once, wait=0ms", expectedOutput: "func called once after tick", hidden: true },
    ],
  },
  {
    title: "Type-Safe Event Emitter",
    description: "Create a type-safe event emitter class in TypeScript. It should support `on(event, handler)`, `off(event, handler)`, and `emit(event, ...args)` methods with proper type inference.",
    category: "typescript",
    difficulty: "medium" as const,
    timeLimit: 30,
    starterCode: "type EventMap = Record<string, any[]>;\n\nclass TypedEmitter<Events extends EventMap> {\n  // Your code here\n\n  on<K extends keyof Events>(event: K, handler: (...args: Events[K]) => void): void {\n    // Subscribe\n  }\n\n  off<K extends keyof Events>(event: K, handler: (...args: Events[K]) => void): void {\n    // Unsubscribe\n  }\n\n  emit<K extends keyof Events>(event: K, ...args: Events[K]): void {\n    // Emit\n  }\n}",
    testCases: [
      { input: "on('click', handler), emit('click', x, y)", expectedOutput: "handler called with (x, y)", hidden: false },
      { input: "on('click', h), off('click', h), emit('click')", expectedOutput: "handler not called", hidden: true },
    ],
  },
  {
    title: "Binary Tree Maximum Path Sum",
    description: "Given the root of a binary tree, return the maximum path sum. A path is any sequence of nodes where each pair of adjacent nodes has an edge. The path does not need to pass through the root.",
    category: "algorithms",
    difficulty: "hard" as const,
    timeLimit: 35,
    starterCode: "class TreeNode {\n  val: number;\n  left: TreeNode | null;\n  right: TreeNode | null;\n  constructor(val = 0, left: TreeNode | null = null, right: TreeNode | null = null) {\n    this.val = val;\n    this.left = left;\n    this.right = right;\n  }\n}\n\nfunction maxPathSum(root: TreeNode | null): number {\n  // Your code here\n}",
    testCases: [
      { input: "[1,2,3]", expectedOutput: "6", hidden: false },
      { input: "[-10,9,20,null,null,15,7]", expectedOutput: "42", hidden: false },
      { input: "[-3]", expectedOutput: "-3", hidden: true },
    ],
  },
  {
    title: "REST API Design",
    description: "Design a RESTful API for a task management system. Implement the Express route handlers for CRUD operations on tasks with proper error handling, validation, and status codes.",
    category: "system-design",
    difficulty: "medium" as const,
    timeLimit: 30,
    starterCode: "import { Router } from 'express';\n\nconst router = Router();\nconst tasks: { id: string; title: string; done: boolean }[] = [];\n\n// GET /tasks\n// POST /tasks\n// PUT /tasks/:id\n// DELETE /tasks/:id\n\n// Implement all routes below",
    testCases: [
      { input: "GET /tasks (empty)", expectedOutput: "200 []", hidden: false },
      { input: "POST /tasks {title: 'Test'}", expectedOutput: "201 {id, title, done: false}", hidden: false },
      { input: "PUT /tasks/nonexistent", expectedOutput: "404", hidden: true },
    ],
  },
  {
    title: "Rate Limiter",
    description: "Implement a token bucket rate limiter class. It should allow a configurable number of requests per time window and properly handle concurrent access.",
    category: "system-design",
    difficulty: "hard" as const,
    timeLimit: 35,
    starterCode: "class RateLimiter {\n  constructor(maxTokens: number, refillRate: number) {\n    // maxTokens: maximum requests allowed\n    // refillRate: tokens added per second\n  }\n\n  tryAcquire(): boolean {\n    // Returns true if request is allowed, false if rate limited\n  }\n}",
    testCases: [
      { input: "maxTokens=2, 2 calls immediately", expectedOutput: "true, true", hidden: false },
      { input: "maxTokens=1, 2 calls immediately", expectedOutput: "true, false", hidden: false },
      { input: "maxTokens=1, call, wait refill, call", expectedOutput: "true, true", hidden: true },
    ],
  },
];

async function seed() {
  const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/gitscore";
  await mongoose.connect(uri);
  console.log("Connected to MongoDB");

  await Company.deleteMany({});
  await CodingTest.deleteMany({});

  const insertedCompanies = await Company.insertMany(companies);
  console.log(`Seeded ${insertedCompanies.length} companies`);

  const insertedTests = await CodingTest.insertMany(codingTests);
  console.log(`Seeded ${insertedTests.length} coding tests`);

  await mongoose.disconnect();
  console.log("Done!");
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
