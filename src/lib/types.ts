export type Role = "student" | "mentor";

export type User = {
  name: string;
  email: string;
  role: Role;
  skill?: string;
};

export type Session = {
  id: string;
  mentor: string;
  topic: string;
  date: string;
  time: string;
  status: "Upcoming" | "Completed";
};

export type ChatMessage = {
  id: string;
  sender: string;
  message: string;
  createdAt: string;
};
