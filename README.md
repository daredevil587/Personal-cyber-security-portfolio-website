# Uttam Yadav's portfolio

**[Open the site](https://daredevil587.github.io/Personal-cyber-security-portfolio-website/)**

The page opens with a working phishing detector. Pick an example or write your own email, and it highlights the evidence and explains the score. Everything runs in the browser, so nothing you type is sent anywhere.

## How it is built

Plain HTML, CSS and JavaScript, bundled with Vite. There is no framework, no tracking and no third-party script.

| File | Job |
|---|---|
| `index.html` | All the page content, readable without JavaScript |
| `src/checker/engine.js` | The detector's rules and model, rewritten from Python |
| `src/checker/examples.js` | The example emails |
| `src/main.js` | Connects the detector to the page |
| `public/model.json` | The trained model, exported from [ai-soc-phishing-detector](https://github.com/daredevil587/ai-soc-phishing-detector) |
| `public/cv.html` | The CV. Print it to PDF to update `public/Uttam-Yadav-CV.pdf` |

## Checking the two versions agree

`tests/python-scores.json` holds scores written by the original Python detector. The tests run the same emails through the JavaScript version and fail if any score differs by a single point.

## Run it

You need Node.js 22.

```bash
npm install
npm run dev       # work on the site
npm test          # check the detector
npm run deploy    # test, build and publish to GitHub Pages
```
