import { HumanMessage, ToolMessage } from "@langchain/core/messages";

import { llm } from "@/lib/llm";

import {
  tools,
  searchCandidatesTool,
  interviewQuestionsTool,
  saveChat,
} from "./tools";

const modelWithTools = llm.bindTools(tools);

export async function runAgent(message: string) {
  // First LLM Call
  const aiMessage = await modelWithTools.invoke([new HumanMessage(message)]);

  // If no tool is needed
  if (!aiMessage.tool_calls?.length) {
    const answer = aiMessage.content as string;

    await saveChat(message, answer);

    return {
      summary: answer,
      candidates: [],
      interviewQuestions: [],
    };
  }

  const toolMessages: ToolMessage[] = [];

  let candidates: unknown[] = [];
  let interviewQuestions: string[] = [];

  // Execute requested tools
  for (const toolCall of aiMessage.tool_calls) {
    switch (toolCall.name) {
      case "search_candidates": {
        const result = await searchCandidatesTool.invoke(toolCall);

        const content =
          typeof result.content === "string"
            ? result.content
            : JSON.stringify(result.content);

        try {
          candidates = JSON.parse(content);
        } catch {
          candidates = [];
        }

        toolMessages.push(
          new ToolMessage({
            tool_call_id: toolCall.id ?? crypto.randomUUID(),
            content,
          }),
        );

        break;
      }

      case "generate_interview_questions": {
        const result = await interviewQuestionsTool.invoke(toolCall);

        const content =
          typeof result.content === "string"
            ? result.content
            : JSON.stringify(result.content);

        interviewQuestions = content
          .split("\n")
          .map((q) => q.trim())
          .filter(Boolean);

        toolMessages.push(
          new ToolMessage({
            tool_call_id: toolCall.id ?? crypto.randomUUID(),
            content,
          }),
        );

        break;
      }

      default: {
        toolMessages.push(
          new ToolMessage({
            tool_call_id: toolCall.id!,
            content: "Unknown Tool",
          }),
        );
      }
    }
  }

  // Final LLM Call
  const finalResponse = await modelWithTools.invoke([
    new HumanMessage(message),
    aiMessage,
    ...toolMessages,
  ]);

  const answer = finalResponse.content as string;

  await saveChat(message, answer);

  return {
    summary: answer,
    candidates,
    interviewQuestions,
  };
}
