import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;

async function getClient() {
  if (!_clientPromise) {
    _clientPromise = (async () => {
      const { default: OpenAI } = await import('openai');
      return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });
    })();
  }
  return _clientPromise;
}

export async function POST(req: NextRequest) {
  try {
    const { field1, field2, field3 } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: `You are a privacy researcher and ethicist. Navigate the paradox of privacy in the AI age.

Scenario: {field1}
Competing Values: {field2}
Risk Tolerance: {field3}

Analyze: 1) Map the data flows in the scenario — who collects, who aggregates, who profits, who is surveilled?, 2) Deconstruct the 'privacy paradox' — why do people say they care about privacy but behave otherwise?, 3) Analyze the specified competing values — what is genuinely in tension vs. false dichotomies?, 4) Risk assessment based on risk tolerance: worst-case scenarios (discrimination, manipulation, blackmail, state surveillance) vs. realistic harms, 5) Legal frameworks: GDPR, CCPA, HIPAA — do they help and where do they fail?, 6) Practical mitigation strategies for each risk level, 7) A principled framework for deciding when to share and when to protect. Be technically accurate and avoid both alarmism and dismissiveness.` }],
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}