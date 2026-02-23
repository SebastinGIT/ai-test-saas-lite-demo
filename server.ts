import express from 'express';
import cors from 'cors';
import { chromium } from 'playwright';
import { generateSteps } from './ai/agent';
import { executeSteps } from './ai/executor';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.post('/run-test', async (req, res) => {
  const { prompt } = req.body;

  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage({
    baseURL: 'https://practicetestautomation.com'
  });

  try {
    const steps = await generateSteps(prompt);

    await executeSteps(page, steps);

    const screenshotPath = 'reports/result.png';
    await page.screenshot({ path: screenshotPath });

    await browser.close();

    res.json({
      status: 'passed',
      screenshot: screenshotPath
    });

  } catch (err: any) {
    await browser.close();

    res.json({
      status: 'failed',
      error: err.message
    });
  }
});

app.listen(3000, () =>
  console.log('SaaS running → http://localhost:3000')
);
