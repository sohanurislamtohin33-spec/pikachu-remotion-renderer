// ====== তোমার ফোনের IP এখানে বসাও ======
const API_URL = "https://rural-printable-influenced-reviewer.trycloudflare.com/api/chat";
// =========================================

const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const status = document.getElementById('status');

sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendMessage(); });

function addMessage(text, sender) {
  const msgDiv = document.createElement('div');
  msgDiv.classList.add('msg', sender);
  msgDiv.innerText = text;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;
  addMessage(message, 'user');
  userInput.value = '';
  addMessage('লিখতেছি...', 'ai');
  status.innerText = "Status: Thinking...";

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    const data = await res.json();
    chatBox.lastChild.innerText = data.reply;
    status.innerText = "Status: Online";
  } catch (e) {
    chatBox.lastChild.innerText = 'Error: ফোন অফলাইন বা server.py বন্ধ';
    status.innerText = "Status: Offline";
  }
}
