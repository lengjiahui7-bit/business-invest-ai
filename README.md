# RationalInvest AI — Stock Investment Management Chat Assistant

A full-stack AI chat application focused on **rational stock investment
management**. The backend connects to the **DeepSeek API**, and the frontend
provides a clean chat interface. The entire project (code, comments, and UI
copy) is written in English.

```
stock-invest-ai-chat/
├── backend/
│   ├── routes/
│   │   └── chat.js        # DeepSeek API call + system prompt
│   ├── server.js          # Express server entry point
│   ├── package.json
│   └── .env.example       # Copy to .env and add your API key
└── frontend/
    ├── index.html
    ├── css/style.css
    └── js/script.js
```

## 1. Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- [Visual Studio Code](https://code.visualstudio.com/)
- A DeepSeek API key from https://platform.deepseek.com

## 2. Open the project in VSCode

1. Unzip the project folder.
2. In VSCode: **File → Open Folder…** → select `stock-invest-ai-chat`.
3. Open a terminal inside VSCode: **Terminal → New Terminal**.

## 3. Configure the backend

```bash
cd backend
cp .env.example .env
```

Open `.env` and set your key:

```
DEEPSEEK_API_KEY=sk-your-real-key-here
```

## 4. Install dependencies

```bash
npm install
```

## 5. Run the server

```bash
npm start
```

You should see:

```
Rational Stock Investment AI Chat backend running on http://localhost:5000
```

## 6. Open the chat

Visit **http://localhost:5000** in your browser — the backend also serves
the frontend directly, so no separate frontend server is needed.

(Alternatively, you can open `frontend/index.html` directly with the VSCode
"Live Server" extension; the frontend already points to
`http://localhost:5000` for API calls.)

## How it works

- The frontend (`script.js`) keeps the running conversation in memory and
  sends the full message history to `POST /api/chat` on the backend.
- The backend (`routes/chat.js`) prepends a **system prompt** that instructs
  the model to act as a disciplined, educational assistant focused on:
  - Long-term thinking and diversification
  - Risk management and position sizing
  - Behavioral biases (FOMO, loss aversion, overconfidence, herd mentality)
  - Avoiding specific buy/sell predictions or guaranteed-return claims
- The backend then calls the DeepSeek `chat/completions` endpoint and returns
  the reply to the frontend.

## Customizing

- **Change the model / temperature**: edit `backend/routes/chat.js`.
- **Change the assistant's tone or rules**: edit the `SYSTEM_PROMPT` constant
  in `backend/routes/chat.js`.
- **Change the visual design**: edit `frontend/css/style.css`.

## Disclaimer

This assistant is for **educational purposes only** and does not constitute
financial advice. Always consider your own circumstances or consult a
licensed financial professional before making investment decisions.
