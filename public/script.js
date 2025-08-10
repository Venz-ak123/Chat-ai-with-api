const apiKeyInput = document.getElementById('apikey');
const modelSelect = document.getElementById('modelSelect');
const chatEl = document.getElementById('chat');
const form = document.getElementById('form');
const input = document.getElementById('input');
const rawEl = document.getElementById('raw');
const testKeyBtn = document.getElementById('testKey');

let messages = [{ role: 'system', content: 'Anda adalah asisten yang ramah dan singkat.' }];

function append(role, text) {
  const div = document.createElement('div');
  div.className = 'message ' + (role === 'user' ? 'user' : 'assistant');
  div.innerHTML = text.replace(/\n/g, '<br/>');
  chatEl.appendChild(div);
  chatEl.scrollTop = chatEl.scrollHeight;
}

testKeyBtn.addEventListener('click', async () => {
  const key = apiKeyInput.value.trim();
  if (!key) { alert('Masukkan API key terlebih dahulu'); return; }
  testKeyBtn.disabled = true;
  testKeyBtn.textContent = 'Mengecek...';
  try {
    const res = await fetch('https://api.groq.com/openai/v1/models', {
      headers: { 'Authorization': `Bearer ${key}`, 'Content-Type': 'application/json' }
    });
    if (!res.ok) {
      const txt = await res.text();
      rawEl.hidden = false;
      rawEl.textContent = `Status: ${res.status} ${res.statusText}\n\n` + txt;
      alert('Key tidak valid / error. Lihat hasil di bawah.');
    } else {
      const data = await res.json();
      rawEl.hidden = false;
      rawEl.textContent = JSON.stringify(data, null, 2);
      alert('Key valid! Respons model tampil di bawah.');
    }
  } catch (err) {
    rawEl.hidden = false;
    rawEl.textContent = err.message;
    alert('Terjadi error: ' + err.message);
  } finally {
    testKeyBtn.disabled = false;
    testKeyBtn.textContent = 'Cek Key';
  }
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const key = apiKeyInput.value.trim();
  if (!key) { alert('Masukkan API key terlebih dahulu'); return; }
  const value = input.value.trim();
  if (!value) return;
  append('user', `<b>You:</b> ${value}`);
  messages.push({ role: 'user', content: value });
  input.value = '';
  // show loading bubble
  const loading = document.createElement('div');
  loading.className = 'message assistant';
  loading.textContent = '...';
  chatEl.appendChild(loading);
  chatEl.scrollTop = chatEl.scrollHeight;

  try {
    const payload = {
      model: modelSelect.value,
      messages,
      max_tokens: 1024
    };
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`
      },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    loading.remove();
    const content = data?.choices?.[0]?.message?.content ?? JSON.stringify(data);
    append('assistant', `<b>AI:</b> ${content}`);
    messages.push({ role: 'assistant', content });
    rawEl.hidden = false;
    rawEl.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    loading.remove();
    append('assistant', `<b>AI:</b> Error: ${err.message}`);
    rawEl.hidden = false;
    rawEl.textContent = err.message;
  }
});
