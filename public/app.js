async function run() {
  const prompt = document.getElementById('prompt').value;

  const res = await fetch('/run-test', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt })
  });

  const data = await res.json();

  document.getElementById('result').innerText =
    JSON.stringify(data, null, 2);
}
