"use client";

import { useState } from "react";

import ChatHeader from "@/components/chatbox/ChatHeader";
import ChatWindow from "@/components/chatbox/ChatWindow";
import ChatInput from "@/components/chatbox/ChatInput";
import MessageBubble from "@/components/chatbox/MessageBubble";
import CandidateCard from "@/components/chatbox/CandidateCard";
import SuggestionCard from "@/components/chatbox/SuggestionCard";

type Candidate = {
  id: number;
  name: string;
  email: string;
  experience: number;
  skills: string;
  summary: string;
};

type ChatMessage = {
  role: "user" | "assistant";
  message: string;
  candidates?: Candidate[];
  interviewQuestions?: string[];
};

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      message:
        "👋 Welcome! I'm your AI Hiring Assistant. I can search candidates, compare skills, and generate interview questions.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  async function sendMessage(message: string) {
    if (!message.trim()) return;

    // User Message
    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        message,
      },
    ]);

    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
        }),
      });

      if (!res.ok) {
        throw new Error("Something went wrong.");
      }

      const data = await res.json();

      // Assistant Message
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          message: data.summary,
          candidates: data.candidates || [],
          interviewQuestions: data.interviewQuestions || [],
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          message:
            error instanceof Error
              ? error.message
              : "Unexpected Error",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex h-screen flex-col bg-slate-950 text-white">
      <ChatHeader />

      <ChatWindow>
        {/* Suggestions */}

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <SuggestionCard
            text="Find React developers with 4 years experience"
            onClick={sendMessage}
          />

          <SuggestionCard
            text="Find Node.js developers"
            onClick={sendMessage}
          />

          <SuggestionCard
            text="Generate React interview questions"
            onClick={sendMessage}
          />
        </div>

        {/* Chat History */}

        {messages.map((msg, index) => (
          <div key={index} className="space-y-5">

            <MessageBubble
              role={msg.role}
              message={msg.message}
            />

            {/* Candidate Cards */}

            {msg.candidates &&
              msg.candidates.length > 0 && (
                <div className="space-y-5">

                  <h2 className="text-xl font-bold">
                    Matching Candidates
                  </h2>

                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

                    {msg.candidates.map((candidate) => (
                      <CandidateCard
                        key={candidate.id}
                        name={candidate.name}
                        experience={`${candidate.experience} Years`}
                        skills={candidate.skills
                          .split(",")
                          .map((item) => item.trim())}
                        summary={candidate.summary}
                      />
                    ))}

                  </div>

                </div>
              )}

            {/* Interview Questions */}

            {msg.interviewQuestions &&
              msg.interviewQuestions.length > 0 && (
                <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6">

                  <h2 className="mb-5 text-xl font-bold text-cyan-400">
                    Interview Questions
                  </h2>

                  <div className="space-y-3">

                    {msg.interviewQuestions.map(
                      (question, i) => (
                        <div
                          key={i}
                          className="rounded-xl border border-slate-700 bg-slate-800 p-4"
                        >
                          <p>{question}</p>
                        </div>
                      )
                    )}

                  </div>

                </div>
              )}

          </div>
        ))}

        {loading && (
          <MessageBubble
            role="assistant"
            message="Searching candidates..."
          />
        )}
      </ChatWindow>

      <ChatInput onSend={sendMessage} />
    </main>
  );
}