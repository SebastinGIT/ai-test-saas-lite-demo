async function run() {
  const prompt = document.getElementById('prompt').value;
  const browser = document.getElementById('browser').value;
  const headless = document.getElementById('headless').checked;

  const res = await fetch('/run-test', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt, browser, headless }),
  });

  const data = await res.json();

  document.getElementById('result').innerText =
    JSON.stringify(data, null, 2);
}
