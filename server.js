require("dotenv").config();
const express = require("express");
const OpenAI = require("openai");
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey:"" + process.env.OPENAI_API_KEY,
});

app.post("/website-template", async (req, res) => {
  try {
    console.log('Request body:', req.body);
    const body = req.body || {};

    const product_name = body.product_name || body.title || "My App";
    const tech = body.tech || "react-tailwind";
    const business_type = body.business_type || product_name;
    const pages = Number(body.pages) || 5;
    const requirements = body.requirements || `Modern ${tech} template for ${product_name}, premium UI, responsive`; 

    let page_names = body.page_names || ["Home", "About", "Services", "Contact", "Blog"];

    if (typeof page_names === "string") {
      try {
        page_names = JSON.parse(page_names);
      } catch (e) {
        page_names = page_names.split(",").map((p) => p.trim()).filter(Boolean);
      }
    }

    const totalPages = pages || page_names.length || 5;
    const normalizedPages = page_names.length
      ? page_names
      : ["Home", "About", "Services", "Contact", "Blog"].slice(0, totalPages);

    const prompt = `
You are an expert React developer and UI engineer.

Generate a complete, modern, responsive, multi-page business website based on the client's requirements.

Client Input:
- Website Title: ${product_name}
- Business Type: ${business_type}
- Required Pages Count: ${totalPages}
- Custom Page Names: ${normalizedPages.join(", ")}
- Extra Requirements: ${requirements}
- Tech Stack: React + Tailwind CSS

STRICT RULES:
1. Use ONLY React + Tailwind CSS.
2. Do NOT use plain HTML pages.
3. Do NOT use Vue, Angular, Next.js, Bootstrap, or vanilla JS websites.
4. Return ONLY valid JSON.
5. No markdown.
6. No backticks.
7. Output must start with { and end with }.
8. Return all pages inside a "pages" array.
9. Each page must contain complete React component code.
10. Each page must include realistic business content related to the business type.
11. The UI must be premium, modern, responsive, clean, and production-style.
12. Include a responsive navbar and footer in every page.
13. Navbar links must match the generated pages.
14. Do not use lorem ipsum, dummy text, placeholder text, or fake sections.
15. Each page should have a clear structure according to its purpose.
16. Components should use Tailwind CSS classes directly.
17. Use export default function ComponentName() for each page.
18. Use only one component per page output.
19. File names should be React-friendly, like Home.jsx, About.jsx, Services.jsx.
20. Every page must be complete enough to use directly in a React project.
21. Also include a "site_meta" object with title, business_type, tech, total_pages.
22. Also include a "routing" array with path and file_name for each page.

Required JSON structure:
{
  "site_meta": {
    "title": "string",
    "business_type": "string",
    "tech": "react-tailwind",
    "total_pages": number
  },
  "routing": [
    {
      "page_name": "Home",
      "path": "/",
      "file_name": "Home.jsx"
    }
  ],
  "pages": [
    {
      "name": "Home",
      "file_name": "Home.jsx",
      "route": "/",
      "code": "full React component code here"
    }
  ]
}

Generate all requested pages now.
`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.1,
    });

    const raw = response.choices[0].message.content.trim();

    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      return res.status(400).json({
        success: false,
        error: "Invalid JSON from AI",
        raw_output: raw.substring(0, 500) + '...',
      });
    }

    return res.json({
      success: true,
      ...parsed,
    });
  } catch (error) {
    console.error('Endpoint error:', error);
    return res.status(500).json({
      success: false,
      error: "Server error",
      details: error.message,
    });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', endpoint: '/website-template ready' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

