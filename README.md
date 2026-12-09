# EMI Calculator

A responsive EMI (Equated Monthly Instalment) Calculator built using React and Vite. It helps users calculate their monthly loan payments based on the loan amount, annual interest rate, and loan tenure.

## Features

- Calculate monthly EMI instantly.
- Enter values manually using number inputs.
- Adjust values using interactive range sliders.
- Synchronized number inputs and sliders.
- Display principal amount, total interest, and total payment.
- Indian Rupee (₹) currency formatting.
- Responsive design for desktop and mobile devices.
- Handles zero-interest calculations.

## Tech Stack

- **Frontend:** React.js
- **Build Tool:** Vite
- **Styling:** CSS
- **Language:** JavaScript

## EMI Formula

The calculator uses the standard EMI formula:

\[
EMI = \frac{P \times R \times (1+R)^N}{(1+R)^N-1}
\]

Where:

- **P** = Principal loan amount
- **R** = Monthly interest rate (annual rate / 12 / 100)
- **N** = Total number of monthly instalments (years × 12)

For a zero-interest loan, EMI is calculated as:

\[
EMI = \frac{P}{N}
\]

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd emi_calculator
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to use the application.

## Project Structure

```text
emi_calculator/
│
├── public/
├── src/
│   ├── components/
│   │   ├── Calculator.jsx
│   │   └── Result.jsx
│   │
│   ├── utils/
│   │   └── emiCalculator.js
│   │
│   ├── App.jsx
│   ├── App.css
│   └── index.css
│
├── index.html
├── package.json
└── README.md
```

## Calculation Example

| Parameter | Value |
|---|---:|
| Loan Amount | ₹5,00,000 |
| Annual Interest Rate | 10% |
| Loan Tenure | 5 Years |
| Monthly EMI | Approximately ₹10,624.70 |

*Values are estimates and actual lender calculations may vary.*

## Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Author

**Kaushal Taware**

