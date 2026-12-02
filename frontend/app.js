const API_URL = "http://localhost:8000"; // change to the deployed backend URL
const chat = document.getElementById("chat");
const form = document.getElementById("form");
const input = document.getElementById("q");
const send = document.getElementById("send");
const starters = document.getElementById("starters");

const sessionId = localStorage.getItem("kv_sid") || crypto.randomUUID();
localStorage.setItem("kv_sid", sessionId);

function addMsg(role) {
  const div = document.createElement("div");
  div.className = "msg " + role;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
  return div;
}

function renderBot(div, data, question) {
  div.textContent = "";
  const p = document.createElement("p");
  p.textContent = data.answer;
  div.appendChild(p);

  if (data.sources && data.sources.length) {
    const chips = document.createElement("div");
    chips.className = "chips";
    data.sources.forEach((s) => {
      const c = document.createElement("span");
      c.className = "chip";
      c.textContent = "Source: " + s;
      chips.appendChild(c);
    });
    div.appendChild(chips);
  }

  const fb = document.createElement("div");
  fb.className = "fb";
  [["up", "\u{1F44D}"], ["down", "\u{1F44E}"]].forEach(([val, label]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.setAttribute("aria-label", "Rate answer " + val);
    b.onclick = () => {
      fb.querySelectorAll("button").forEach((x) => (x.disabled = true));
      fetch(API_URL + "/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: sessionId, question, rating: val }),
      }).catch(() => {});
    };
    fb.appendChild(b);
  });
  div.appendChild(fb);
}

async function ask(question) {
  starters.style.display = "none";
  addMsg("user").textContent = question;
  const bot = addMsg("bot");
  bot.innerHTML = '<span class="typing">Thinking...</span>';
  send.disabled = true;
  try {
    const res = await fetch(API_URL + "/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, session_id: sessionId }),
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    renderBot(bot, await res.json(), question);
  } catch (e) {
    bot.textContent = "I couldn't reach the assistant. Please try again, or follow @groovkulcha on Instagram.";
  } finally {
    send.disabled = false;
    chat.scrollTop = chat.scrollHeight;
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = input.value.trim();
  if (!q) return;
  input.value = "";
  ask(q);
});

starters.querySelectorAll("button").forEach((b) =>
  b.addEventListener("click", () => ask(b.textContent))
);
