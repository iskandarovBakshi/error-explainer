import { NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
});

export async function POST(req: Request) {
  try {
    const { errorText, framework } = await req.json();

    const systemPrompt = `
You are an expert developer and debugging assistant.
User will paste an error message or stack trace.
Explain what it means in simple terms, list possible causes, and suggest fixes.
If a framework is provided (${framework || "none"}), tailor the explanation to it.
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // fast + cheap
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: errorText },
      ],
    });

    return NextResponse.json({
      explanation: completion.choices[0].message.content,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to explain error." }, { status: 500 });
  }
}
