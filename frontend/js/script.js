const API_BASE_URL = "http://localhost:5000";

const messagesEl = document.getElementById("messages");
const formEl = document.getElementById("chat-form");
const inputEl = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const clearBtn = document.getElementById("clear-btn");
const chips = document.querySelectorAll(".chip");

// Conversation history sent to the backend on every request.
let conversation = [];

function scrollToBottom() {
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function appendMessage(role, text, options = {}) {
  const wrapper = document.createElement("div");
  wrapper.className = `message ${role}`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "user" ? "You" : "RI";

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  if (options.loading) bubble.classList.add("loading");
  if (options.error) bubble.classList.add("error");
  bubble.textContent = text;

  wrapper.appendChild(avatar);
  wrapper.appendChild(bubble);
  messagesEl.appendChild(wrapper);
  scrollToBottom();

  return bubble;
}

async function sendMessage(text) {
  appendMessage("user", text);
  conversation.push({ role: "user", content: text });

  const loadingBubble = appendMessage("assistant", "Thinking rationally…", { loading: true });

  sendBtn.disabled = true;

  try {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: conversation })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Something went wrong.");
    }

    loadingBubble.classList.remove("loading");
    loadingBubble.textContent = data.reply;
    conversation.push({ role: "assistant", content: data.reply });
  } catch (err) {
    loadingBubble.classList.remove("loading");
    loadingBubble.classList.add("error");
    loadingBubble.textContent = `⚠ ${err.message}`;
  } finally {
    sendBtn.disabled = false;
    scrollToBottom();
  }
}

formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = inputEl.value.trim();
  if (!text) return;
  inputEl.value = "";
  inputEl.style.height = "auto";
  sendMessage(text);
});

// Auto-grow the textarea as the user types.
inputEl.addEventListener("input", () => {
  inputEl.style.height = "auto";
  inputEl.style.height = `${Math.min(inputEl.scrollHeight, 140)}px`;
});

// Submit on Enter, allow Shift+Enter for a new line.
inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    formEl.requestSubmit();
  }
});

// Quick-prompt chips.
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    inputEl.value = chip.dataset.prompt;
    formEl.requestSubmit();
  });
});

// Clear conversation.
clearBtn.addEventListener("click", () => {
  conversation = [];
  messagesEl.innerHTML = "";
  appendMessage(
    "assistant",
    "Conversation cleared. What would you like to think through next?"
  );
});
