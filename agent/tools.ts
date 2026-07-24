
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { supabase } from "@/lib/supabase";
import { llm } from "@/lib/llm";

// -----------------------------
// Search Candidates Tool
// -----------------------------
export const searchCandidatesTool = tool(
  async ({ skill, experience }) => {
    let query = supabase.from("candidates").select("*");

    if (skill) {
      query = query.ilike("skills", `%${skill}%`);
    }

    if (experience) {
      query = query.gte("experience", experience);
    }

    const { data, error } = await query;

    if (error) {
      throw new Error(error.message);
    }

    return JSON.stringify(data, null, 2);
  },
  {
    name: "search_candidates",
    description:
      "Search candidates by skill and minimum years of experience.",
    schema: z.object({
      skill: z.string(),
      experience: z.number().optional(),
    }),
  }
);

// -----------------------------
// Interview Questions Tool
// -----------------------------
export const interviewQuestionsTool = tool(
  async ({ skill }) => {
    const response = await llm.invoke(`
Generate 5 professional interview questions for a ${skill} developer.

Return only numbered questions.
`);

    return response.content as string;
  },
  {
    name: "generate_interview_questions",
    description: "Generate interview questions for a technology.",
    schema: z.object({
      skill: z.string(),
    }),
  }
);

// -----------------------------
// Save Chat Helper
// -----------------------------
export async function saveChat(
  userMessage: string,
  assistantMessage: string
) {
  const { error } = await supabase.from("chat_history").insert({
    user_message: userMessage,
    assistant_message: assistantMessage,
  });

  if (error) {
    throw new Error(error.message);
  }
}

export const tools = [
  searchCandidatesTool,
  interviewQuestionsTool,
];