export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed"
    });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({
      error: "API Key is missing. Please configure it in Vercel."
    });
  }

  try {
    const messages = req.body?.messages || [];

    const safeMessages = messages
      .filter(m =>
        ["user", "assistant"].includes(m.role) &&
        typeof m.content === "string"
      )
      .slice(-16);

    const response = await fetch(
      "https://api.openai.com/v1/responses",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-6.3-astra",
          instructions: `You are CampusPilot AI, a helpful college student assistant.
          Help students with study planning, explanations, quizzes,
          assignments and internship projects.
          Explain everything clearly and simply.
          Never invent facts or claim to perform actions you did not do.`,
          input: safeMessages
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json({
        error: data.error?.message || "AI service error"
      });
    }

    return res.status(200).json({
      reply: data.output_text || "Please try again."
    });

  } catch (error) {
    return res.status(500).json({
      error: "Something went wrong."
    });
  }
      }
