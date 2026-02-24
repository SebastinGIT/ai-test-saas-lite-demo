export async function generateSteps(requirement: string): Promise<string[]> {

  const prompt = `Return ONLY valid JSON array of steps.
Example: ["goto login","type username","type password","click login","enter email"]
Requirement: ${requirement}`;

  const res = await fetch('http://localhost:11434/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: 'mistral',
      prompt,
      stream: false
    })
  });

  const data = await res.json();
  const text = data.response.trim();

  const match = text.match(/\[[\s\S]*?\]/);

  if (!match) throw new Error("Invalid AI JSON");

  return JSON.parse(match[0]);
}
