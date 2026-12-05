# Credit Samadhan — EMI Calculator

A simple, single-page EMI calculator built with React and Tailwind. Users enter a loan amount, annual interest rate, and tenure in years, and the app shows the monthly EMI in INR.

**Live demo:** https://emi-calculator-cs.vercel.app/

---

## What It Does

- Takes three inputs: loan amount, interest rate (% per annum), and tenure (years).
- Calculates the monthly EMI using the standard amortization formula.
- Formats the result as Indian Rupees with Indian numbering (`₹5,00,000` style, not `₹500,000`).

---

## Tech Stack

- **React** — UI
- **Vite** — dev server and build
- **Tailwind CSS** — styling

---

## The Math

EMI is calculated with the standard loan amortization formula:

```
EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1]
```

where:
- `P` = principal (loan amount)
- `r` = monthly interest rate = `annualRate / 12 / 100`
- `n` = total number of monthly installments = `tenureInYears × 12`

**Edge case:** if the interest rate is `0`, the formula divides by zero. In that case the EMI is just `P / n` (principal split evenly across months).

The implementation also guards against `Infinity` and `NaN` (e.g. when tenure is `0`), so the UI never shows `₹Infinity` or `₹NaN`.

---

## Getting Started

```bash
# install dependencies
npm install

# start the dev server
npm run dev

# build for production
npm run build
```

The app runs on `http://localhost:5173` by default.

---

## Project Structure

```
.
├── src/
│   ├── assets/
│   │   └── CS.png          # logo
│   ├── App.jsx             # the whole app
│   ├── main.jsx            # entry point
│   └── index.css           # tailwind directives
├── public/
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Design Decisions

A few notes on why things are the way they are, in case you're wondering.

**`step="any"` on the interest rate field.**
Rates are often decimal (`8.5%`, `9.75%`). Without `step="any"`, browsers can reject those values or step them in whole increments, which feels broken.

**Indian currency formatting.**
`Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" })` gives proper Indian lakh/crore grouping (`₹5,00,000`) instead of the Western `₹500,000`. The app is aimed at Indian users, so this matters.

**Single component.**
The whole thing is one `App.jsx` file. Could be split into `InputField`, `ResultCard`, etc., but for three inputs and one output that's overengineering. If the app grows (amortization schedule, principal/interest breakdown, charts), then it's worth breaking up.

**Tailwind instead of CSS modules.**
The styling is mostly utility classes with a few arbitrary values for the exact green used (`#b1f1c2`). For a project this small, Tailwind keeps everything in one place and avoids context-switching between JSX and CSS files.

**Green theme.**
Matches the Credit Samadhan brand color. The focus rings, borders, header, and result card all use shades of green so nothing feels off-theme.

---

## Deployment

The app is deployed on Vercel. The production build is just static files (`npm run build` outputs to `dist/`), so it works on any static host — Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.

## 
