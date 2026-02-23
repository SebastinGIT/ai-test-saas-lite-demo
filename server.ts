import express from 'express';
import cors from 'cors';
import { generateSteps } from './ai/agent';
import { executeSteps } from './ai/executor';
import { chromium, firefox, webkit } from 'playwright';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.post('/run-test', async (req, res) => {
  const { prompt, browser } = req.body;

  let browserInstance;

  try {
    // Browser selection logic
    if (browser === 'firefox') {
      browserInstance = await firefox.launch({ headless: false });

    } else if (browser === 'webkit') {
      browserInstance = await webkit.launch({ headless: false });

    } else if (browser === 'edge') {
      // EDGE SUPPORT
      browserInstance = await chromium.launch({
        headless: false,
        channel: 'msedge'
      });

    } else {
      // default chromium
      browserInstance = await chromium.launch({ headless: false });
    }

    // Create page with baseURL
    const page = await browserInstance.newPage({
      baseURL: 'https://practicetestautomation.com'
    });

    const steps = await generateSteps(prompt);

    await executeSteps(page, steps);

    await page.screenshot({ path: 'reports/result.png' });

    res.json({
      status: 'passed',
      screenshot: 'reports/result.png'
    });

  } catch (err: any) {
    res.json({
      status: 'failed',
      error: err.message
    });

  } finally {
    if (browserInstance) await browserInstance.close();
  }
});

app.listen(3000, () =>
  console.log('SaaS running → http://localhost:3000')
);