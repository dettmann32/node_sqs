const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const receiveBtn = document.getElementById("receiveBtn");
const purgeBtn = document.getElementById("purgeBtn");
const messagesList = document.getElementById("messagesList");

sendBtn.addEventListener("click", async () => {
  const raw = messageInput.value.trim();
  if (!raw) return;

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    body = raw;
  }

  const res = await fetch("/api/queue/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (res.ok) {
    messageInput.value = "";
    await loadMessages();
  }
});

receiveBtn.addEventListener("click", loadMessages);

purgeBtn.addEventListener("click", async () => {
  if (!confirm("Esvaziar toda a fila?")) return;

  await fetch("/api/queue/purge", { method: "POST" });
  await loadMessages();
});

async function loadMessages() {
  const res = await fetch("/api/queue/receive");
  const data = await res.json();
  renderMessages(data.messages);
}

function renderMessages(messages) {
  messagesList.innerHTML = "";

  if (messages.length === 0) {
    messagesList.innerHTML = "<li style='color:#888'>Nenhuma mensagem na fila.</li>";
    return;
  }

  for (const msg of messages) {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${escapeHtml(msg.Body)}</span>
      <button class="delete-btn" data-handle="${msg.ReceiptHandle}">Deletar</button>
    `;
    messagesList.appendChild(li);
  }

  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await fetch("/api/queue/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ receiptHandle: btn.dataset.handle }),
      });
      await loadMessages();
    });
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

loadMessages();
