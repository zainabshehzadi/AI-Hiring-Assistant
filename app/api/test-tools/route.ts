import { NextResponse } from "next/server";
import { runAgent } from "@/agent/graph";

export async function POST(req: Request) {
  const { message } = await req.json();

  const response = await runAgent(message);

  return NextResponse.json(response);
}