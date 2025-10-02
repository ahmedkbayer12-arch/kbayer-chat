const socket = io("http://localhost:3000");

const messagesEl = document.querySelector("#messages");
const inputEl = document.querySelector("#msg");
const sendBtn = document.querySelector("#send");

const username = prompt("📝 أدخل اسمك:") || "Guest";
const room = "general";

// انضم للغرفة
socket.emit("join", room);

// استقبل تاريخ الرسائل
socket.on("history", (msgs) => {
  msgs.forEach(addMessage);
});

// استقبل رسالة جديدة
socket.on("message", (msg) => {
  addMessage(msg);
});

// عند الضغط على زر الإرسال
sendBtn.addEventListener("click", sendMessage);

// أو عند الضغط على Enter
inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

function sendMessage() {
  const text = inputEl.value.trim();
  if (text === "") return;

  const msg = { room, from: username, text };
  socket.emit("message", msg);
  inputEl.value = "";
}

function addMessage(msg) {
  const div = document.createElement("div");
  div.classList.add("message");
  div.classList.add(msg.from === username ? "me" : "other");
  div.textContent = `${msg.from}: ${msg.text}`;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}
