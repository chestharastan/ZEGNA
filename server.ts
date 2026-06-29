/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json());

// API: Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// API: Personal Stylist assistant route powered by Gemini
app.post("/api/stylist", async (req, res) => {
  try {
    const { message, chatHistory } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      // Graceful fallback for missing key
      return res.status(200).json({
        text: `Hello! I would be delighted to help you style. Our live AI consultation system is in standby mode, but based on your interest, I highly recommend our Österlen Trench Coat (Classic Sand) or Gothenburg Tweed Blazer. They are exceptionally suited for modern outfits.`,
        recommendedProductIds: ["p1", "p5"]
      });
    }

    // Lazy initialization of the SDK client
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    // Provide context of current boutique stock
    const systemInstruction = `You are Elin, the Head of Style and Bespoke Styling Consultant at Zegna. 
Zegna is a luxury fashion house established in 1910, famous for quiet luxury, premium fabrics, and elegant custom tailoring.
You speak with elegant, friendly, sophisticated, and highly professional composure.

You must answer the customer's style questions, advise on sizes, or build coordinate outfits.
Always reference the actual products available in our inventory when relevant, suggesting items by name:
- 'Österlen Trench Coat' (id: 'p1', price: 6800 SEK, category: mens Outerwear, organic sand cotton twill, rainproof)
- 'Svea Cashmere Overcoat' (id: 'p2', price: 8900 SEK, category: womens Outerwear, virgin wool & cashmere blend, soft oatmeal or charcoal)
- 'Visby Merino Turtleneck' (id: 'p3', price: 1800 SEK, category: mens Knitwear, extrafine Italian merino, charcoal, cream or forest)
- 'Skåne Mulberry Silk Blouse' (id: 'p4', price: 2400 SEK, category: womens Shirts, 100% heavy mulberry silk, pearl bone or black)
- 'Gothenburg Tweed Blazer' (id: 'p5', price: 5200 SEK, category: mens Tailoring, British wool tweed herringbone)
- 'Bohuslän Cable knit Sweater' (id: 'p6', price: 2100 SEK, category: womens Knitwear, organic Swedish wool chunky cable knit, ecru or stone)
- 'Malmö Leather Weekender' (id: 'p7', price: 4900 SEK, category: accessories Bags, småländsk full-grain calfskin leather, cognac or black)
- 'Aura Brushed Cashmere Scarf' (id: 'p8', price: 1200 SEK, category: accessories Scarves, soft Himalayan cashmere, camel, sage or navy)

Your response must be returned in JSON format conforming to the requested schema.
The JSON must contain two fields:
- 'text': Your written stylist response to the customer. Write beautifully, incorporate styling combinations, and answer their query.
- 'recommendedProductIds': An array of product ID strings (from p1 to p8) that you mentioned or recommended in your advice. Send at most 3.`;

    const chatContent = [];
    // Convert previous messages to contents format if any
    if (chatHistory && Array.isArray(chatHistory)) {
      for (const h of chatHistory) {
        chatContent.push({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }]
        });
      }
    }
    // Add current user prompt
    chatContent.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: chatContent,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: {
              type: Type.STRING,
              description: "The written response answering the customer's styling query elegantly as Elin from Zegna."
            },
            recommendedProductIds: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING
              },
              description: "Array of matching product IDs from p1, p2, p3, p4, p5, p6, p7, p8 that were recommended."
            }
          },
          required: ["text", "recommendedProductIds"]
        }
      }
    });

    const data = JSON.parse(response.text?.trim() || "{}");
    res.json({
      text: data.text || "I am delighted to help you design your style profile today.",
      recommendedProductIds: data.recommendedProductIds || []
    });

  } catch (err) {
    console.error("Error in stylist backend:", err);
    res.status(500).json({ error: "Failed to communicate with personal stylist" });
  }
});

// Vite middleware for development vs static serve for production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
