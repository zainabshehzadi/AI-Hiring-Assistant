import { NextResponse } from "next/server";
import { runAgent } from "@/agent/graph";

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const response = await runAgent(message);

    return NextResponse.json(response);

  } catch (error) {

    return NextResponse.json(
      {
        error: error instanceof Error
          ? error.message
          : "Unknown Error",
      },
      {
        status: 500,
      }
    );
  }
}