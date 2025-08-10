Groq Chat (Client-side)
----------------------

- This is a single-page client-side chat UI that sends requests directly to Groq's OpenAI-compatible endpoints.
- You must provide your GROQ API key manually in the input field (do NOT share the key).
- Usage:
  1. Extract the zip.
  2. Open public/index.html in a modern browser (Chrome/Edge/Firefox).
  3. Paste your GROQ API key and click 'Cek Key' to verify.
  4. Choose a model and start chatting.
- Note: Some browsers / networks may block cross-origin requests if Groq changes CORS policy. If requests fail with CORS errors, run a tiny local static server (example: `npx serve public`) and open via http://localhost:5000

