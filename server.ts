import express from 'express';
import cors from 'cors';
import { generateSteps } from './ai/agent';
import { executeSteps } from './ai/executor';
import { chromium, firefox, webkit } from 'playwright';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const BASE_URL = 'https://practicetestautomation.com';

async function runTest(browserName: string, headless: boolean, steps: string[]) {
  let browser;

  if (browserName === 'firefox')
    browser = await firefox.launch({ headless });

  else if (browserName === 'webkit')
    browser = await webkit.launch({ headless });

  else if (browserName === 'edge')
    browser = await chromium.launch({ headless, channel: 'msedge' });

  else
    browser = await chromium.launch({ headless });

  const page = await browser.newPage({ baseURL: BASE_URL });

  await executeSteps(page, steps);

  const path = `reports/${browserName}.png`;
  await page.screenshot({ path });

  await browser.close();

  return path;
}

app.post('/run-test', async (req, res) => {
  const { prompt, browser, headless } = req.body;

  try {
    const steps = await generateSteps(prompt);

    // RUN ALL BROWSERS
    if (browser === 'all') {
      const browsers = ['chromium', 'firefox', 'webkit', 'edge'];

      const results = await Promise.all(
        browsers.map(b => runTest(b, headless, steps))
      );

      return res.json({
        status: 'passed',
        screenshots: results
      });
    }

    // SINGLE BROWSER
    const result = await runTest(browser || 'chromium', headless, steps);

    res.json({
      status: 'passed',
      screenshot: result
    });

  } catch (err: any) {
    res.json({
      status: 'failed',
      error: err.message
    });
  }
});

app.listen(3000, () =>
  console.log('SaaS running → http://localhost:3000')
);