# CampusPilot AI — College Internship Project

A responsive AI student-agent website with a Vercel serverless API. The agent can help with study planning, explanations, quizzes, assignment planning, and internship/project report structure.

## Deploy with Vercel

1. Extract this ZIP file.
2. Open the Vercel dashboard and choose **Add New → Project**.
3. Import the extracted project from a Git repository, or use Vercel CLI from this folder (`vercel`).
4. In **Project Settings → Environment Variables**, add:
   - `OPENAI_API_KEY` = your OpenAI API key
   - Optional `OPENAI_MODEL` = model available to your API account (default: `gpt-6.3-astra`)
5. Redeploy. Open the deployment URL and test the chat.

The website files and API route are in the same project. Vercel serves `index.html` and runs `api/chat.js` as a serverless function.

## Important

- The AI agent requires an OpenAI API key and API billing/credits. The key is only read by the serverless function; do not paste it into the website.
- Do not share your API key or commit it to a public repository.
- If your account does not have access to the default model, set `OPENAI_MODEL` to a model available to your account.
- This is an educational assistant, not an autonomous agent that can submit college work or access your college systems.
- Review AI-generated content and personalize it before submitting academic work.

## Project overview

- Front end: HTML, CSS, vanilla JavaScript
- Backend: Vercel Serverless Function (`/api/chat`)
- AI: OpenAI Responses API
- Features: multi-turn chat, task presets, study planner, topic explainer, quiz maker, project assistant, assignment planner
