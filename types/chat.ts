export interface Candidate {
  name: string;
  experience: number;
  skills: string[];
  summary: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  message: string;
  candidates?: Candidate[];
}