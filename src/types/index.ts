export interface User {
  name: string;
  email: string;
  password?: string;
  country: string;
}

export interface Reminder {
  id: string;
  title: string;
  module: "business" | "family" | "finance" | "all";
  category: string;
  amount: number;
  dueDate: string; // ISO date string
  recurrence: "none" | "daily" | "weekly" | "monthly" | "yearly";
  schedule: number[]; // Days in advance e.g., [0, 1, 3, 7]
  channels: ("push" | "email" | "whatsapp" | "sms")[];
  completed: boolean;
}
