import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Reminder } from "@/types";

function getOffsetDateStr(offsetDays: number) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split("T")[0];
}

function getInitialReminders(): Reminder[] {
  const todayStr = getOffsetDateStr(0);
  const tomorrowStr = getOffsetDateStr(1);
  const twoDaysLaterStr = getOffsetDateStr(2);

  return [
    {
      id: "rem-1",
      title: "HDFC Credit Card Bill",
      module: "finance",
      category: "credit_card",
      amount: 15300,
      dueDate: todayStr,
      recurrence: "monthly",
      schedule: [0, 1, 3, 7],
      channels: ["push"],
      completed: false,
    },
    {
      id: "rem-2",
      title: "GST Q1 Filing Due",
      module: "business",
      category: "gst",
      amount: 28400,
      dueDate: tomorrowStr,
      recurrence: "yearly",
      schedule: [0, 1, 7, 15, 30],
      channels: ["push", "email"],
      completed: false,
    },
    {
      id: "rem-3",
      title: "Netflix Premium Renewal",
      module: "family",
      category: "ott",
      amount: 649,
      dueDate: twoDaysLaterStr,
      recurrence: "monthly",
      schedule: [0, 1, 3],
      channels: ["push"],
      completed: false,
    },
    {
      id: "rem-4",
      title: "LIC Jeevan Anand Policy",
      module: "finance",
      category: "lic",
      amount: 8500,
      dueDate: tomorrowStr,
      recurrence: "yearly",
      schedule: [0, 1, 7, 15, 30],
      channels: ["push", "email"],
      completed: false,
    },
    {
      id: "rem-5",
      title: "Car loan HDFC EMI",
      module: "finance",
      category: "emi",
      amount: 12500,
      dueDate: getOffsetDateStr(6),
      recurrence: "monthly",
      schedule: [0, 1, 3, 7],
      channels: ["push"],
      completed: true,
    },
    {
      id: "rem-6",
      title: "BESCOM Electricity Bill",
      module: "family",
      category: "electricity",
      amount: 3200,
      dueDate: getOffsetDateStr(8),
      recurrence: "monthly",
      schedule: [0, 1, 3, 7],
      channels: ["push"],
      completed: true,
    },
    {
      id: "rem-7",
      title: "Vendor Invoice: Acma Corp",
      module: "business",
      category: "vendor_payment",
      amount: 45000,
      dueDate: getOffsetDateStr(14),
      recurrence: "none",
      schedule: [0, 1, 7, 15],
      channels: ["push"],
      completed: true,
    },
    {
      id: "rem-8",
      title: "Quarterly School Fees",
      module: "family",
      category: "school_fees",
      amount: 35000,
      dueDate: getOffsetDateStr(20),
      recurrence: "monthly",
      schedule: [0, 1, 7, 15, 30],
      channels: ["push"],
      completed: true,
    },
  ];
}

interface ReminderState {
  reminders: Reminder[];
  searchQuery: string;
  filterModule: string;
  filterSchedule: string;

  setSearchQuery: (query: string) => void;
  setFilterModule: (module: string) => void;
  setFilterSchedule: (schedule: string) => void;

  createReminder: (reminder: Reminder) => void;
  updateReminder: (id: string, updated: Partial<Reminder>) => void;
  deleteReminder: (id: string) => void;
  toggleReminder: (id: string) => void;

  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
  addReminder: (rem: Omit<Reminder, "id" | "completed" | "schedule">) => void;
}

export const useReminderStore = create<ReminderState>()(
  persist(
    (set) => ({
      reminders: getInitialReminders(),
      searchQuery: "",
      filterModule: "all",
      filterSchedule: "all",

      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setFilterModule: (filterModule) => set({ filterModule }),
      setFilterSchedule: (filterSchedule) => set({ filterSchedule }),

      createReminder: (reminder) =>
        set((state) => ({ reminders: [...state.reminders, reminder] })),
        
      updateReminder: (id, updated) =>
        set((state) => ({
          reminders: state.reminders.map((r) =>
            r.id === id ? { ...r, ...updated } : r
          ),
        })),
        
      deleteReminder: (id) =>
        set((state) => ({
          reminders: state.reminders.filter((r) => r.id !== id),
        })),
        
      toggleReminder: (id) =>
        set((state) => ({
          reminders: state.reminders.map((r) =>
            r.id === id ? { ...r, completed: !r.completed } : r
          ),
        })),

      isModalOpen: false,
      openModal: () => set({ isModalOpen: true }),
      closeModal: () => set({ isModalOpen: false }),
      addReminder: (rem) =>
        set((state) => {
          const newReminder: Reminder = {
            ...rem,
            id: "rem-" + Date.now(),
            completed: false,
            schedule: [0, 1, 3, 7],
          };
          return { reminders: [...state.reminders, newReminder] };
        }),
    }),
    {
      name: "alerthub-reminders-storage",
    }
  )
);
