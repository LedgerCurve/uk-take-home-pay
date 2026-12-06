'use strict';
// UK take-home pay 2026/27: income tax (rUK or Scotland), employee Class 1 NI (category A),
// student loan / postgraduate loan, workplace pension (net pay or salary sacrifice).
// Same method as https://ledgercurve.github.io/uk-take-home-pay-calculator/

const RATES_2026_27 = {
  personalAllowance: 12570,
  taperStart: 100000,
  rUK: [[37700, 0.20], [125140, 0.40], [Infinity, 0.45]],
  scotland: [[3967, 0.19], [16956, 0.20], [31092, 0.21], [62430, 0.42], [125140, 0.45], [Infinity, 0.48]],
  ni: { primaryThreshold: 12570, upperEarningsLimit: 50270, main: 0.08, upper: 0.02 },
  studentLoan: { 1: 26900, 2: 29385, 4: 33795, 5: 25000 },
  studentLoanRate: 0.09,
  postgraduate: { threshold: 21000, rate: 0.06 }
};

function personalAllowance(income) {
  const r = RATES_2026_27;
  return Math.max(0, r.personalAllowance - Math.max(0, (income - r.taperStart) / 2));
}

function incomeTax(income, scotland = false) {
  const taxable = Math.max(0, income - personalAllowance(income));
  const bands = scotland ? RATES_2026_27.scotland : RATES_2026_27.rUK;
  let lo = 0, tax = 0;
  for (const [hi, rate] of bands) {
    tax += rate * Math.max(0, Math.min(taxable, hi) - lo);
    lo = hi;
  }
  return tax;
}

function nationalInsurance(earnings) {
  const n = RATES_2026_27.ni;
  return n.main * Math.max(0, Math.min(earnings, n.upperEarningsLimit) - n.primaryThreshold) +
    n.upper * Math.max(0, earnings - n.upperEarningsLimit);
}

/**
 * @param {object} o
 * @param {number} o.salary            gross annual salary (£)
 * @param {boolean} [o.scotland]        Scottish taxpayer
 * @param {number} [o.pensionPercent]  workplace pension, % of salary
 * @param {'net'|'sacrifice'} [o.pensionType] net pay arrangement (default) or salary sacrifice
 * @param {0|1|2|4|5} [o.studentLoanPlan]
 * @param {boolean} [o.postgraduateLoan]
 */
function takeHomePay({ salary, scotland = false, pensionPercent = 0, pensionType = 'net', studentLoanPlan = 0, postgraduateLoan = false }) {
  const r = RATES_2026_27;
  const pension = salary * pensionPercent / 100;
  const niEarnings = pensionType === 'sacrifice' ? salary - pension : salary;
  const taxableEarnings = salary - pension;
  const tax = incomeTax(taxableEarnings, scotland);
  const ni = nationalInsurance(niEarnings);
  const studentLoan = studentLoanPlan ? r.studentLoanRate * Math.max(0, niEarnings - r.studentLoan[studentLoanPlan]) : 0;
  const pgLoan = postgraduateLoan ? r.postgraduate.rate * Math.max(0, niEarnings - r.postgraduate.threshold) : 0;
  const net = salary - pension - tax - ni - studentLoan - pgLoan;
  const round = x => Math.round(x);
  return {
    salary, pension: round(pension), incomeTax: round(tax), nationalInsurance: round(ni),
    studentLoan: round(studentLoan), postgraduateLoan: round(pgLoan),
    takeHome: round(net), takeHomeMonthly: round(net / 12)
  };
}

module.exports = { takeHomePay, incomeTax, nationalInsurance, personalAllowance, RATES_2026_27 };
