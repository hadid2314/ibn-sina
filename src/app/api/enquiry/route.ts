import Anthropic from "@anthropic-ai/sdk";
import { connection } from "next/server";

/**
 * Optional brainstorm partner for the Ibn Sina enquiry.
 * Off unless the server has an ANTHROPIC_API_KEY. The page works fully without it.
 * Only the topic name, the level and the learner's own questions are sent:
 * never diary entries.
 */

const enabled = () => Boolean(process.env.ANTHROPIC_API_KEY);

export async function GET() {
  await connection();
  return Response.json({ enabled: enabled() });
}

const schema = {
  type: "object",
  additionalProperties: false,
  required: ["questions"],
  properties: {
    questions: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["question", "status", "howToFindOut", "dataToCollect"],
        properties: {
          question: { type: "string" },
          status: { type: "string", enum: ["established", "emerging", "debated", "unknown"] },
          howToFindOut: { type: "string" },
          dataToCollect: { type: "string" },
        },
      },
    },
  },
} as const;

const system = `You help a UK medical student brainstorm questions about a condition, in the spirit of open enquiry.
Rules:
- Suggest questions the learner has not already asked. Favour questions about mechanism, variation between patients, timing, and what nobody yet knows.
- For each question, say honestly whether the answer is established, emerging, debated or unknown. Never present a hypothesis as fact.
- For "howToFindOut", suggest a concrete route a student can take: what to read, whom to ask, which patients to observe, or what to compare.
- For "dataToCollect", name observations the student could record in an anonymous diary: no names, dates of birth, hospital or NHS numbers.
- Do not give individual diagnosis or prescribing advice. Do not invent studies, authors or statistics.
- British English, UK terms, generic medicine names. Keep each field under 40 words.`;

const clip = (s: unknown, n: number) => (typeof s === "string" ? s.slice(0, n) : "");

export async function POST(req: Request) {
  if (!enabled()) return Response.json({ enabled: false }, { status: 503 });
  let body: { topic?: unknown; level?: unknown; questions?: unknown };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Bad request" }, { status: 400 });
  }
  const topic = clip(body.topic, 120);
  const level = clip(body.level, 20) || "student";
  const mine = (Array.isArray(body.questions) ? body.questions : []).slice(0, 20).map((q) => clip(q, 300)).filter(Boolean);
  if (!topic) return Response.json({ error: "No topic" }, { status: 400 });

  const client = new Anthropic();
  try {
    const response = await client.messages.create({
      model: process.env.ENQUIRY_MODEL ?? "claude-opus-5-5",
      max_tokens: 4000,
      system,
      output_config: { effort: "low", format: { type: "json_schema", schema } },
      messages: [
        {
          role: "user",
          content: `Topic: ${topic}\nLearner level: ${level}\nQuestions the learner already has:\n${mine.length ? mine.map((q) => `- ${q}`).join("\n") : "(none yet)"}\n\nSuggest five new questions.`,
        },
      ],
    });
    if (response.stop_reason === "refusal") return Response.json({ error: "The partner could not answer that. Try rewording your questions." }, { status: 422 });
    const text = response.content.find((b) => b.type === "text");
    const parsed = text && text.type === "text" ? JSON.parse(text.text) : { questions: [] };
    return Response.json({ enabled: true, questions: parsed.questions ?? [] });
  } catch (error) {
    if (error instanceof Anthropic.RateLimitError) return Response.json({ error: "Busy. Try again in a minute." }, { status: 429 });
    if (error instanceof Anthropic.APIError) return Response.json({ error: "The brainstorm partner is unavailable." }, { status: 502 });
    return Response.json({ error: "The brainstorm partner is unavailable." }, { status: 502 });
  }
}
