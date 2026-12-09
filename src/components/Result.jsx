
const Result = ({ amount, emi, tenure }) => {
  const principal = Number(amount);
  const monthlyEMI = Number(emi);
  const totalMonths = Number(tenure) * 12;

  const totalPayment = monthlyEMI * totalMonths;
  const totalInterest = totalPayment - principal;

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(value);

  const interestPercentage =
    totalPayment > 0
      ? (totalInterest / totalPayment) * 100
      : 0;

  return (
    <div className="result-card">
      <p className="result-label">YOUR MONTHLY EMI</p>

      <h2>{formatCurrency(monthlyEMI)}</h2>

      <p className="result-subtitle">
        Your estimated monthly payment
      </p>

      <div className="result-divider"></div>

      <div className="result-row">
        <span>Principal Amount</span>
        <strong>{formatCurrency(principal)}</strong>
      </div>

      <div className="result-row">
        <span>Total Interest</span>
        <strong>{formatCurrency(totalInterest)}</strong>
      </div>

      <div className="result-row">
        <span>Total Payment</span>
        <strong>{formatCurrency(totalPayment)}</strong>
      </div>

      <div className="payment-bar">
        <div
          className="principal-bar"
          style={{ width: `${100 - interestPercentage}%` }}
        ></div>
        <div
          className="interest-bar"
          style={{ width: `${interestPercentage}%` }}
        ></div>
      </div>

      <div className="bar-labels">
        <span>Principal</span>
        <span>Interest</span>
      </div>

      <p className="result-note">
        *This is an estimated EMI. Actual amounts may vary
        depending on lender terms.
      </p>
    </div>
  );
};

export default Result;
