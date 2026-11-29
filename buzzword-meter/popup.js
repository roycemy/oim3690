// Takes the text selected on the page, sends it to my Ask AI function on
// Vercel, and shows the model's two-sentence explanation.
const ASK_URL = 'https://oim3690-vert.vercel.app/api/ask';

async function askAI(prompt) {
  const response = await fetch(ASK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt })
  });
  // A 429 or 500 is still a response, so fetch will not throw. Check it.
  if (!response.ok) {
    throw new Error('Request failed: ' + response.status);
  }
  const data = await response.json();
  // The reply has an output list; the text is in the item of type message.
  const message = data.output.find(item => item.type === 'message');
  return message.content[0].text;
}

async function getSelection() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const [result] = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => window.getSelection().toString()
  });
  return result.result.trim();
}

const btn = document.querySelector('#explainBtn');
const answerEl = document.querySelector('#answer');

btn.addEventListener('click', async () => {
  btn.disabled = true;
  answerEl.textContent = 'Thinking...';
  try {
    const selected = await getSelection();
    if (!selected) {
      answerEl.textContent = 'Select some text on the page first.';
      return;
    }
    const prompt = 'Explain this to a first-year student in two sentences:\n\n' + selected.slice(0, 2000);
    answerEl.textContent = await askAI(prompt);
  } catch (error) {
    answerEl.textContent = 'Error: ' + error.message;
  } finally {
    btn.disabled = false;
  }
});
