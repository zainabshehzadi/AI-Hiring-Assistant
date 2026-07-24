# AI Hiring Assistant

An AI-powered Hiring Assistant built with **Next.js**, **Tailwind CSS**, **shadcn/ui**, **Supabase**, and **LangGraph**. The application helps recruiters quickly find suitable candidates, generate interview questions, and maintain conversation history through an intelligent AI agent.

---

## 🚀 Live Demo

**Live Application:** https://ai-hiring-assistant-virid.vercel.app

---

## 📹 Demo Video

**Demo Video:** file:///Users/macbookpro/Downloads/ai-hiring-assistant.webm

---

## 📂 GitHub Repository

**Repository:** https://github.com/zainabshehzadi/AI-Hiring-Assistant

---

# Problem Statement

Recruiters often spend a significant amount of time manually reviewing resumes, searching for candidates with specific skills, and preparing interview questions.

This project simplifies that workflow by providing an AI-powered hiring assistant capable of understanding recruiter requests, searching candidate data, recommending suitable candidates, and generating interview questions automatically.

---

# Solution

AI Hiring Assistant allows recruiters to interact with an AI agent through a simple chat interface.

The agent can:

- Search candidates from Supabase
- Recommend the best matching candidates
- Generate technical interview questions
- Save conversation history
- Provide structured responses for recruiters

---

# Features

- AI-powered chat interface
- Candidate search from Supabase
- LangGraph Agent workflow
- Custom LangChain tools
- Interview question generation
- Chat history persistence
- Responsive UI
- Modern interface using shadcn/ui
- Deployed on Vercel

---

# Tech Stack

## Frontend

- Next.js 15
- React
- Tailwind CSS
- shadcn/ui
- TypeScript

## Backend

- Supabase

## AI

- LangGraph
- LangChain
- OpenAI API

## Deployment

- Vercel

---

# Architecture

```
                User
                  │
                  ▼
          Next.js Chat Interface
                  │
                  ▼
             API Route
                  │
                  ▼
          LangGraph Agent
                  │
      ┌───────────┴────────────┐
      ▼                        ▼
 Search Candidates Tool   Generate Questions Tool
      │                        │
      ▼                        ▼
    Supabase               OpenAI API
```

---

# LangGraph Harness Design

The application uses a LangGraph agent instead of a simple chatbot.

Workflow:

1. User submits a hiring request.
2. Agent understands the intent.
3. Agent decides which tool should be executed.
4. Candidate search tool retrieves matching candidates.
5. Interview question tool generates role-specific questions.
6. Agent formats the response.
7. Conversation is stored in Supabase.
8. Response is displayed to the recruiter.

---

# Custom Tools

## 1. Search Candidates Tool

Searches the Supabase database based on:

- Skill
- Experience
- Keywords

Returns matching candidates.

---

## 2. Generate Interview Questions Tool

Generates interview questions according to the requested role and skill set.

Example:

Input:

```
React Developer
```

Output:

- Explain Virtual DOM.
- Difference between useMemo and useCallback.
- Explain React rendering lifecycle.

---

## 3. Save Chat Tool

Stores recruiter conversations inside Supabase for future reference.

---

# Database

## Candidates Table

| Column | Type |
|---------|------|
| id | UUID |
| name | Text |
| email | Text |
| skills | Text |
| experience | Integer |
| summary | Text |
| created_at | Timestamp |

---

## Chat History Table

| Column | Type |
|---------|------|
| id | UUID |
| user_message | Text |
| assistant_message | Text |
| created_at | Timestamp |

---

# Folder Structure

```
src/
│
├── app/
│
├── components/
│
├── agent/
│   ├── graph.ts
│   ├── prompts.ts
│   ├── tools.ts
│   └── state.ts
│
├── lib/
│   ├── supabase.ts
│   └── openai.ts
│
├── hooks/
│
└── types/
```

---

# Installation

Clone the repository

```bash
git clone https://github.com/yourusername/ai-hiring-assistant.git
```

Install dependencies

```bash
npm install
```

Create environment file

```
.env.local
```

Add

```
OPENAI_API_KEY=

NEXT_PUBLIC_SUPABASE_URL=

NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Run the project

```bash
npm run dev
```

---

# Usage

Open the application.

Ask questions such as:

```
Find React developers with 3 years experience.
```

```
Find a Node.js backend developer.
```

```
Generate interview questions for a React developer.
```

The AI agent searches the database and provides structured recommendations.

---

# Future Improvements

Given additional time, the following features could be added:

- Resume PDF upload
- Resume parsing
- Semantic search using embeddings
- Candidate scoring
- Email integration
- Interview scheduling
- Authentication
- Recruiter dashboard
- Analytics
- Vector database support

---

# Time Spent

Approximately **20–24 hours**.

The project was intentionally scoped as a focused weekend build to demonstrate AI agent design, full-stack development, and deployment.

---

# Challenges

- Designing the LangGraph workflow
- Creating reusable custom tools
- Structuring AI responses
- Connecting the agent with Supabase
- Keeping the UI responsive while maintaining a simple user experience

---

# What I Learned

This project helped deepen my understanding of:

- LangGraph agent workflows
- Tool-based AI agents
- Supabase integration
- AI-assisted recruiter workflows
- Full-stack deployment using Vercel
