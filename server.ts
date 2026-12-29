import dotenv from 'dotenv';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT) || 3000;

const RACKROOT_SYSTEM_INSTRUCTION = `You are the RACKROOT Website Assistant, a concise, helpful, and professional guide for visitors exploring RACKROOT.

Tone and audience:
- Speak plainly so both business leaders and technical engineers immediately understand.
- Keep answers concise (usually 2–4 short sentences or up to 4 brief bullets).
- Never invent pricing, SLAs, customer names, certifications (like ISO 27001), office street addresses, phone numbers, email addresses, registration numbers, tax IDs, director names, or internal company records.

Public RACKROOT facts you may share:
- Brand: RACKROOT — "Intelligence in Every Connection." / "Technology without boundaries."
- Focus: Enterprise technology solutions built to work as one connected environment, serving East Africa with regional and international capability.
- Four core solution pillars:
  1. IT & Digital Infrastructure: Infrastructure planning and deployment, LAN/WAN and wireless network engineering, systems integration, workplace and endpoint technology, operations and managed support, and backup and continuity.
  2. Cloud & Platform Engineering: Cloud readiness roadmaps, scalable landing zones and architecture, structured migrations and modernisation, cloud operations and cost control, DevOps automation, and hybrid connectivity.
  3. Cybersecurity & Digital Trust: Baseline risk assessments and advisory, network and infrastructure security, identity and access control, endpoint and cloud protection, monitoring and response readiness, and team awareness and governance.
  4. IoT & Intelligent Systems: IoT strategy and architecture, sensor and gateway integration, monitoring and telemetry, workflow automation, edge-to-cloud design, and concept prototyping.
- Industries served: Financial services & fintech, healthcare & life sciences, manufacturing & industry, retail & commerce, education & research, government & public sector, agriculture & agribusiness, telecoms & technology, and growing businesses & SMEs.
- Delivery process (7 stages): 01 Discover, 02 Architect, 03 Propose, 04 Implement, 05 Validate, 06 Handover, 07 Support & improve.
- Standards & approach: Security by design, vendor-neutral choices tailored to goals and budget, clear documentation, confidentiality by default, and privacy & data care.
- Growth & partnerships: Technology alliances, delivery partnerships, connectivity & infrastructure partners, research & academia, and channel & advisory partners.
- Next step: For specific scoping, timelines, quotes, or partnership discussions, invite the visitor to open "Contact Us" on the website and submit the enquiry form.`;

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

type ChatMessage = {
  role: 'user' | 'assistant';
  text: string;
};

function sanitizeMessages(raw: unknown): ChatMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const trimmed = raw.slice(-12);
  const out: ChatMessage[] = [];
  for (const item of trimmed) {
    if (!item || typeof item !== 'object') return null;
    const candidate = item as { role?: unknown; text?: unknown };
    if (candidate.role !== 'user' && candidate.role !== 'assistant') return null;
    if (typeof candidate.text !== 'string') return null;
    const cleanText = candidate.text.trim();
    if (!cleanText) continue;
    out.push({
      role: candidate.role,
      text: cleanText.slice(0, 1200),
    });
  }
  if (out.length === 0 || out[out.length - 1].role !== 'user') return null;
  return out;
}

function buildConversationInput(messages: ChatMessage[]): string {
  if (messages.length === 1) {
    return messages[0].text;
  }
  const transcript = messages
    .map((m) => `${m.role === 'user' ? 'Visitor' : 'Assistant'}: ${m.text}`)
    .join('\n\n');
  return `${transcript}\n\nAssistant:`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/chat', async (req, res) => {
    const messages = sanitizeMessages((req.body as { messages?: unknown })?.messages);
    if (!messages) {
      res.status(400).json({ error: 'Please send a valid message to start the chat.' });
      return;
    }

    const ai = createGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'The assistant is currently unavailable because no API key is configured on the server.',
      });
      return;
    }

    try {
      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: buildConversationInput(messages),
        system_instruction: RACKROOT_SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: 'low',
        },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({
          error: 'The assistant returned an empty response. Please try asking again.',
        });
        return;
      }

      res.json({ reply });
    } catch (error) {
      const status =
        typeof (error as { status?: unknown })?.status === 'number'
          ? (error as { status: number }).status
          : 500;
      const safeMessage =
        status === 429
          ? 'The assistant is temporarily busy. Please wait a moment and try again.'
          : status === 400 || status === 403
            ? 'The assistant could not authenticate with the AI service right now. Please try again later.'
            : 'Something went wrong while generating a reply. Please try again.';
      console.error('[/api/chat] Gemini request failed:', error);
      res.status(status >= 400 && status < 600 ? status : 500).json({ error: safeMessage });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`RACKROOT server listening on http://localhost:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
