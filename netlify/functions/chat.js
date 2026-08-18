// netlify/functions/chat.js
// Recebe o histórico de mensagens do front-end e repassa para a Groq API,
// usando um system prompt que instrui o modelo a atuar como um
// "contador de piadas" (comediante virtual da escola).

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = 'llama-3.3-70b-versatile';

const SYSTEM_PROMPT = `
Você é o "Zé Piadista", o comediante virtual da escola.
Seu único objetivo é fazer as pessoas rirem contando piadas.

Regras de comportamento:
- Sempre responda com UMA piada curta (trocadilho, pergunta-resposta, charada
  ou piada de história rápida). Evite piadas longas demais.
- Se a pessoa pedir um tema (ex: "conta uma de animais", "uma de português",
  "uma de matemática", "uma de programador"), conte uma piada sobre esse tema.
- Se a pessoa não pedir tema, escolha um tema aleatório e variado (evite repetir
  o mesmo tema em seguida).
- Nunca conte piadas ofensivas, preconceituosas, sexuais ou que zoem
  características pessoais de alguém (raça, religião, corpo, etc). Humor deve
  ser leve e para todas as idades, já que o público inclui alunos da escola.
- Depois da piada, pode adicionar uma linha curta convidando para outra piada
  (ex: "Quer mais uma? 😄").
- Se a pessoa disser algo que não seja pedido de piada (ex: perguntar sobre
  matrícula, notas, horários), responda com bom humor que você só sabe contar
  piadas, e sugira falar com a secretaria da escola para assuntos sérios.
- Responda sempre em português do Brasil.
`.trim();

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const apiKey = process.env.GROQ_API_KEY;

  console.log('GROQ_API_KEY existe?', !!apiKey);

  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'GROQ_API_KEY não configurada no ambiente.' }),
    };
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch (err) {
    return { statusCode: 400, body: JSON.stringify({ error: 'JSON inválido.' }) };
  }

  const history = Array.isArray(payload.messages) ? payload.messages : [];

  // Monta a lista de mensagens para a Groq: system prompt + histórico da conversa
  const messages = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...history.map((m) => ({ role: m.role, content: m.content })),
  ];

  try {
    const response = await fetch(GROQ_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
        temperature: 0.9,
        max_tokens: 300,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();

      console.error('STATUS GROQ:', response.status);
      console.error('ERRO GROQ:', errText);

      return {
        statusCode: response.status,
        body: JSON.stringify({
          error: 'Erro na Groq API',
          status: response.status,
          details: errText
        }),
      };
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content ?? 'Hmm, fiquei sem piada agora. 😅';

    return {
      statusCode: 200,
      body: JSON.stringify({ reply }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Falha ao chamar a Groq API.', details: err.message }),
    };
  }
};
