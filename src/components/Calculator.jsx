
import { useState } from "react";
import { calculateEMI } from "../utils/emiCalculator";
import Result from "./Result";

const LIMITS = {
  amount: { min: 10000, max: 5000000 },
  rate: { min: 0, max: 20 },
  tenure: { min: 1, max: 30 },
};

const Calculator = () => {
  // Keep input values as strings so users can temporarily clear a field.
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("10");
  const [tenure, setTenure] = useState("5");

  const validate = (value, field) => {
    if (value.trim() === "") return false;

    const number = Number(value);
    const { min, max } = LIMITS[field];

    return (
      Number.isFinite(number) &&
      number >= min &&
      number <= max
    );
  };

  const normalize = (value, field) => {
    const { min, max } = LIMITS[field];

    let number = Number(value);

    if (value.trim() === "" || !Number.isFinite(number)) {
      number = min;
    }

    number = Math.min(max, Math.max(min, number));

    if (field === "rate") {
      number = Math.round(number * 10) / 10;
    } else {
      number = Math.round(number);
    }

    return String(number);
  };

  const getSliderValue = (value, field) => {
    const { min, max } = LIMITS[field];
    const number = Number(value);

    if (!Number.isFinite(number)) return min;

    return Math.min(max, Math.max(min, number));
  };

  const isAmountValid = validate(amount, "amount");
  const isRateValid = validate(rate, "rate");
  const isTenureValid = validate(tenure, "tenure");

  const isFormValid =
    isAmountValid && isRateValid && isTenureValid;

  const emi = isFormValid
    ? calculateEMI(amount, rate, tenure)
    : null;

  return (
    <div className="calculator-card">
      <div className="calculator-header">
        <span className="eyebrow">FINANCIAL PLANNING</span>
        <h1>EMI Calculator</h1>
        <p>Calculate your monthly loan payments with ease.</p>
      </div>

      <div className="calculator-body">
        <div className="input-section">

          {/* Loan Amount */}
          <div className="form-group">
            <div className="label-row">
              <label>Loan Amount</label>

              <input
                type="number"
                className="number-input"
                min="10000"
                max="5000000"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                onBlur={() =>
                  setAmount(normalize(amount, "amount"))
                }
              />
            </div>

            <input
              type="range"
              min="10000"
              max="5000000"
              step="10000"
              value={getSliderValue(amount, "amount")}
              onChange={(e) => setAmount(e.target.value)}
            />

            <div className="range-labels">
              <span>₹10,000</span>
              <span>₹50,00,000</span>
            </div>

            {!isAmountValid && (
              <p className="error-message">
                Enter an amount between ₹10,000 and ₹50,00,000.
              </p>
            )}
          </div>

          {/* Interest Rate */}
          <div className="form-group">
            <div className="label-row">
              <label>Interest Rate (% p.a.)</label>

              <div className="input-suffix">
                <input
                  type="number"
                  className="number-input"
                  min="0"
                  max="20"
                  step="0.1"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                  onBlur={() =>
                    setRate(normalize(rate, "rate"))
                  }
                />
                <span>%</span>
              </div>
            </div>

            <input
              type="range"
              min="0"
              max="20"
              step="0.1"
              value={getSliderValue(rate, "rate")}
              onChange={(e) => setRate(e.target.value)}
            />

            <div className="range-labels">
              <span>0%</span>
              <span>20%</span>
            </div>

            {!isRateValid && (
              <p className="error-message">
                Enter an interest rate between 0% and 20%.
              </p>
            )}
          </div>

          {/* Loan Tenure */}
          <div className="form-group">
            <div className="label-row">
              <label>Loan Tenure</label>

              <div className="input-suffix">
                <input
                  type="number"
                  className="number-input"
                  min="1"
                  max="30"
                  step="1"
                  value={tenure}
                  onChange={(e) => setTenure(e.target.value)}
                  onBlur={() =>
                    setTenure(normalize(tenure, "tenure"))
                  }
                />
                <span>Years</span>
              </div>
            </div>

            <input
              type="range"
              min="1"
              max="30"
              step="1"
              value={getSliderValue(tenure, "tenure")}
              onChange={(e) => setTenure(e.target.value)}
            />

            <div className="range-labels">
              <span>1 Year</span>
              <span>30 Years</span>
            </div>

            {!isTenureValid && (
              <p className="error-message">
                Enter a tenure between 1 and 30 years.
              </p>
            )}
          </div>
        </div>

        {isFormValid ? (
          <Result
            amount={amount}
            emi={emi}
            tenure={tenure}
          />
        ) : (
          <div className="result-placeholder">
            <h2>EMI Calculation</h2>
            <p>Correct the invalid values to see your EMI result.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Calculator;
