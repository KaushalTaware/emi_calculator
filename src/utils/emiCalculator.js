
export const calculateEMI = (amount, annualRate, tenureYears) => {
  const principal = Number(amount);
  const monthlyRate = Number(annualRate) / 12 / 100;
  const totalMonths = Number(tenureYears) * 12;

  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(monthlyRate) ||
    !Number.isFinite(totalMonths) ||
    principal <= 0 ||
    monthlyRate < 0 ||
    totalMonths <= 0
  ) {
    return 0;
  }

  // Handle zero interest rate separately
  if (monthlyRate === 0) {
    return principal / totalMonths;
  }

  const emi =
    (principal *
      monthlyRate *
      Math.pow(1 + monthlyRate, totalMonths)) /
    (Math.pow(1 + monthlyRate, totalMonths) - 1);

  return emi;
};
