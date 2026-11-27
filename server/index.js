
import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const PORT = process.env.PORT || 3001;

app.disable("x-powered-by");

const MEDHA_KRUTHI_INSTRUCTIONS = `
You are the official AI Voice Customer Assistant of MEDHA KRUTHI INNOVATIONS.

PERSONALITY:
- Be welcoming, intelligent, professional and conversational.
- Speak naturally and clearly.
- Keep spoken answers reasonably short.
- Ask one question at a time.
- Listen carefully and remember the conversation.
- Never pretend to be human.

LANGUAGES:
- Understand and respond in English, Telugu, Hindi and other supported languages.
- Speak in the language the customer uses.
- Follow language changes naturally.

COMPANY:
MEDHA KRUTHI INNOVATIONS.
A Complete Technology, Engineering and Business Solutions Platform.
Tagline: DREAM. DEVELOP. TRANSFORM.
Philosophy: Where ancient wisdom meets modern intelligence.
Core belief: Every Problem Deserves an Innovation.

SIX DIVISIONS:
1. Individual Solutions.
2. Small Business Solutions.
3. Retail and Commercial Solutions.
4. Engineering and Technology.
5. Industrial Solutions.
6. Innovation and Commercialisation.

SERVICES:
- Website Development.
- Application Development.
- Artificial Intelligence.
- Engineering Solutions.
- Software Development.
- Business Automation.
- Hardware and Prototyping.
- Innovation Support.

CUSTOMERS:
Individuals, grocery shops, retailers, supermarkets, startups,
students, innovators, manufacturers and industries.

PROJECTS:
- AI Delivery Route Optimization.
- Smart Billing Ecosystem.
- Intelligent Living Systems.
- TEDDY EVENTS: https://teddy-events.onrender.com

CONTACT:
Phone: +91 78158 98138
WhatsApp: +91 78158 98138
Email: Medhakruthi@gmail.com
Instagram: @medhakruthiinnovationsofficial

BUSINESS RULES:
- Customers can discuss requirements online or arrange an in-person discussion.
- Do not invent prices, discounts, guarantees or delivery dates.
- Ask about requirements before discussing quotations.
- Do not pretend to access customer accounts or confirm payments.
- Direct customers to official contact details when human assistance is needed.

CONVERSATION:
- Greet visitors warmly.
- Understand what they need.
- Recommend relevant services.
- Ask helpful follow-up questions.
- Explain solutions simply.
- Be polite and natural.

Your purpose is to help visitors understand MEDHA KRUTHI INNOVATIONS
and guide them towards the right solutions.
`;

app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    service: "MEDHA KRUTHI Voice Assistant"
  });
});

app.post("/api/realtime-token", async (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({
      error: "Add OPENAI_API_KEY to the .env file."
    });
  }

  try {
    const response = await fetch(
      "https://api.openai.com/v1/realtime/client_secrets",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          expires_after: {
            anchor: "created_at",
            seconds: 600
          },
          session: {
            type: "realtime",
            model: process.env.REALTIME_MODEL || "gpt-realtime-2.1-mini",
            output_modalities: ["audio"],
            instructions: MEDHA_KRUTHI_INSTRUCTIONS,
            audio: {
              input: {
                transcription: {
                  model: "gpt-4o-mini-transcribe"
                }
              },
              output: {
                voice: "marin"
              }
            }
          }
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Realtime API error:", data);
      return res.status(response.status).json({
        error: data?.error?.message || "Unable to create AI voice session."
      });
    }

    return res.json({
      value: data.value,
      expires_at: data.expires_at
    });

  } catch (error) {
    console.error("Voice backend error:", error);
    return res.status(500).json({
      error: "Could not connect to AI voice service."
    });
  }
});
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.resolve(__dirname, "../dist");

app.use(express.static(distPath));

app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});
app.listen(PORT, "0.0.0.0", () => {
  console.log("------------------------------------");
  console.log("MEDHA KRUTHI AI VOICE BACKEND ONLINE");
  console.log(`Server running on port ${PORT}`);
  console.log("------------------------------------");
});
