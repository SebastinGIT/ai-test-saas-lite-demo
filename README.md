# 🚀 AI Playwright Test Generator (AI Automation Starter Template)

Download Link : https://github.com/SebastinGIT/AI_SaaS/releases/latest

Buy full template : https://sabasebastin.gumroad.com/l/AI

![Node](https://img.shields.io/badge/node-18+-green)
![Playwright](https://img.shields.io/badge/playwright-supported-blue)
![License](https://img.shields.io/badge/license-MIT-purple)

Generate browser automation tests using plain English prompts.

Type what you want → AI creates steps → Playwright runs the browser automatically.

Example:
Login with valid user


![Demo](assets/demo.gif)

---

## ✨ Features

- AI-generated steps using local LLM
- Prompt → Automation execution
- Multi-browser support (Chromium, Firefox, WebKit, Edge)
- Headed / Headless toggle
- Parallel execution
- Screenshot reports
- Simple UI dashboard
- Works offline (no paid APIs required)

---

## 🧠 Tech Stack

- Playwright
- Node.js
- TypeScript
- Express
- Ollama + Mistral

---

## 📁 Structure

ai-test-saas/
  server.ts
  ai/agent.ts
  ai/executor.ts
  public/index.html
  public/app.js
  reports/

---

## ⚡ Setup

1. Install Node.js
2. Install Ollama
3. Run: ollama run mistral
4. Run: npm install
5. Run: npm start
6. Open http://localhost:3000

---

## ▶ Usage

Enter prompt → select browser → run test.

Example prompts:
- login with valid user

---

## 📸 Output

Screenshots saved to:
reports/

---

## License

MIT

Happy Testing 🚀
