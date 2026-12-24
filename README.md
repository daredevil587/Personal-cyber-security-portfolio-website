# Uttam Yadav's portfolio

[![Uttam Yadav’s cybersecurity portfolio](public/img/share.png)](https://daredevil587.github.io/Personal-cyber-security-portfolio-website/)

**[Explore my projects](https://daredevil587.github.io/Personal-cyber-security-portfolio-website/#projects) · [Ask about my work](https://daredevil587.github.io/Personal-cyber-security-portfolio-website/#ask) · [Download my CV](https://daredevil587.github.io/Personal-cyber-security-portfolio-website/Uttam-Yadav-CV.pdf)**

Four case studies cover database recovery, Linux administration, Windows networking and monitoring. The diagrams illustrate workflows. The MySQL dissertation is in progress.

The [phishing detector](https://daredevil587.github.io/Personal-cyber-security-portfolio-website/demo.html) highlights evidence and explains the score for a sample or a custom email. It processes the text locally in the browser.

The [interactive risk matrix](https://daredevil587.github.io/Personal-cyber-security-portfolio-website/risks.html) explores a snapshot of the ten scenarios in [NexaCloud](https://github.com/daredevil587/nexacloud-grc-project/blob/main/risk_register_output.csv). The sliders run locally and leave the original scores unchanged. The tests compare each entry in `src/register.json` with the scoring bands in `src/rating.js`.

## How it is built

Plain HTML, CSS and JavaScript, bundled with Vite. There is no framework, no tracking and no third-party script.

| File | Job |
|---|---|
| `index.html` | Portfolio, project details and contact information |
| `src/portfolio.js` and `src/portfolio.css` | Case study dialogs, mobile menu and responsive layout |
| `demo.html` | Standalone phishing checker |
| `src/checker/engine.js` | The detector's rules and model, rewritten from Python |
| `src/checker/examples.js` | The example emails |
| `src/main.js` | Connects the detector to the page |
| `public/model.json` | The trained model, exported from [ai-soc-phishing-detector](https://github.com/daredevil587/ai-soc-phishing-detector) |
| `public/cv.html` | The CV. Print it to PDF to update `public/Uttam-Yadav-CV.pdf` |

## Checking the two versions agree

`tests/python-scores.json` holds scores written by the original Python detector. The tests run the same emails through the JavaScript version and fail if any score differs by a single point.

## Run it

Use Node.js 22.12+ or 24 and npm.

```bash
npm ci
npm run dev       # work on the site
npm test          # check the detector, risk register and guide
npm run deploy    # test, build and publish to GitHub Pages
```

## Portfolio guide

The homepage opens the local Q&A panel at `#ask`. Edit the curated facts and matching rules in `src/answers.js` and run `npm test` to check them. The guide uses no API, browser storage or chat analytics. Messages remain in the open page until cleared or refreshed. Only include public information in this file and in the downloadable CV.
