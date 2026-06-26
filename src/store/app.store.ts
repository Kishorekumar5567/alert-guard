import { create } from "zustand";
import { persist } from "zustand/middleware";
import { User } from "@/types";

export interface AppState {
  plan: "free" | "personal" | "family" | "business";
  simAccountBalance: number;
  user: User | null;
  registeredUsers: User[];
  isAuthenticated: boolean;
  
  setPlan: (plan: "free" | "personal" | "family" | "business") => void;
  setSimAccountBalance: (balance: number) => void;
  setUser: (user: User | null) => void;
  registerUser: (user: User) => void;
  setIsAuthenticated: (status: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      plan: "free",
      simAccountBalance: 75000,
      user: null,
      isAuthenticated: false,
      registeredUsers: [
        {
          name: "Dr. Balaji",
          email: "dr.balaji@alerthub.com",
          password: "password123",
          country: "India",
        },
      ],
      setPlan: (plan) => set({ plan }),
      setSimAccountBalance: (balance) => set({ simAccountBalance: balance }),
      setUser: (user) => set({ user }),
      registerUser: (user) =>
        set((state) => ({
          registeredUsers: [...state.registeredUsers, user],
        })),
      setIsAuthenticated: (status) => set({ isAuthenticated: status }),
    }),
    {
      name: "alerthub-app-storage",
    }
  )
);
