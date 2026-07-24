// import { HumanMessage, ToolMessage } from "@langchain/core/messages";

// import { llm } from "@/lib/llm";

// import {
//   tools,
//   searchCandidatesTool,
//   interviewQuestionsTool,
//   saveChat,
// } from "./tools";

// const modelWithTools = llm.bindTools(tools);

// export async function runAgent(message: string) {
//   // First LLM Call
//   const aiMessage = await modelWithTools.invoke([
//     new HumanMessage(message),
//   ]);

//   // If no tool is needed
//   if (!aiMessage.tool_calls?.length) {
//     const answer = aiMessage.content as string;

//     await saveChat(message, answer);

//     return {
//       summary: answer,
//       candidates: [],
//       interviewQuestions: [],
//     };
//   }

//   const toolMessages: ToolMessage[] = [];

//   let candidates: any[] = [];
//   let interviewQuestions: string[] = [];

//   // Execute requested tools
//   for (const toolCall of aiMessage.tool_calls) {
//     switch (toolCall.name) {
//       case "search_candidates": {
//         const result = await searchCandidatesTool.invoke(toolCall.args);

//         try {
//           candidates = JSON.parse(result);
//         } catch {
//           candidates = [];
//         }

//         toolMessages.push(
//           new ToolMessage({
//             tool_call_id: toolCall.id!,
//             content: result,
//           })
//         );

//         break;
//       }

//       case "generate_interview_questions": {
//         const result = await interviewQuestionsTool.invoke(toolCall.args);

//         interviewQuestions = result
//           .split("\n")
//           .map((q) => q.trim())
//           .filter(Boolean);

//         toolMessages.push(
//           new ToolMessage({
//             tool_call_id: toolCall.id!,
//             content: result,
//           })
//         );

//         break;
//       }

//       default: {
//         toolMessages.push(
//           new ToolMessage({
//             tool_call_id: toolCall.id!,
//             content: "Unknown Tool",
//           })
//         );
//       }
//     }
//   }

//   // Final LLM Call
//   const finalResponse = await modelWithTools.invoke([
//     new HumanMessage(message),
//     aiMessage,
//     ...toolMessages,
//   ]);

//   const answer = finalResponse.content as string;

//   await saveChat(message, answer);

//   return {
//     summary: answer,
//     candidates,
//     interviewQuestions,
//   };
// }

import {
  AIMessage,
  HumanMessage,
  ToolMessage,
} from "@langchain/core/messages";

import { llm } from "@/lib/llm";

import {
  tools,
  searchCandidatesTool,
  interviewQuestionsTool,
  saveChat,
} from "./tools";

const modelWithTools = llm.bindTools(tools);

interface Candidate {
  id: string;
  name: string;
  email: string;
  skills: string;
  experience: number;
  summary: string;
}

interface RunAgentResponse {
  summary: string;
  candidates: Candidate[];
  interviewQuestions: string[];
}

function getMessageContent(message: AIMessage): string {
  if (typeof message.content === "string") {
    return message.content;
  }

  return message.content
    .map((item) => {
      if (typeof item === "string") {
        return item;
      }

      if ("text" in item) {
        return item.text;
      }

      return "";
    })
    .join("\n");
}

export async function runAgent(
  message: string
): Promise<RunAgentResponse> {
  // First LLM Call
  const aiMessage = await modelWithTools.invoke([
    new HumanMessage(message),
  ]);

  // No tool call required
  if (!aiMessage.tool_calls?.length) {
    const answer = getMessageContent(aiMessage);

    await saveChat(message, answer);

    return {
      summary: answer,
      candidates: [],
      interviewQuestions: [],
    };
  }

  const toolMessages: ToolMessage[] = [];

  let candidates: Candidate[] = [];
  let interviewQuestions: string[] = [];

  // Execute Tools
  for (const toolCall of aiMessage.tool_calls) {
    switch (toolCall.name) {
      case "search_candidates": {
        const result = await searchCandidatesTool.invoke(toolCall);

        try {
          const parsed = JSON.parse(String(result));

          if (Array.isArray(parsed)) {
            candidates = parsed;
          }
        } catch (error) {
          console.error("Candidate parsing error:", error);
          candidates = [];
        }

        toolMessages.push(
          new ToolMessage({
            tool_call_id: toolCall.id ?? crypto.randomUUID(),
            content: String(result),
          })
        );

        break;
      }

      case "generate_interview_questions": {
        const result = await interviewQuestionsTool.invoke(toolCall);

        interviewQuestions = String(result)
          .split("\n")
          .map((q) => q.trim())
          .filter(Boolean);

        toolMessages.push(
          new ToolMessage({
            tool_call_id: toolCall.id ?? crypto.randomUUID(),
            content: String(result),
          })
        );

        break;
      }

      default: {
        toolMessages.push(
          new ToolMessage({
            tool_call_id: toolCall.id ?? crypto.randomUUID(),
            content: "Unknown Tool",
          })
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

  const answer = getMessageContent(finalResponse);

  await saveChat(message, answer);

  return {
    summary: answer,
    candidates,
    interviewQuestions,
  };
}