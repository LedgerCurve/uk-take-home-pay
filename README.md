# uk-take-home-pay

How much is my salary after tax in the UK? A small, dependency-free JavaScript function that works out **2026/27 take-home pay**: income tax (England, Wales, Northern Ireland or Scotland), employee Class 1 National Insurance, student loan and postgraduate loan repayments, and workplace pension (net pay arrangement or salary sacrifice).

Use it in the browser, no install: **[UK Take-Home Pay Calculator 2026/27 (English / 中文)](https://ledgercurve.github.io/uk-take-home-pay-calculator/)** — this repo is the same method as open source.

## Usage

```js
const { takeHomePay } = require('./index.js');

takeHomePay({ salary: 50000 });
// { salary: 50000, pension: 0, incomeTax: 7486, nationalInsurance: 2994,
//   studentLoan: 0, postgraduateLoan: 0, takeHome: 39520, takeHomeMonthly: 3293 }

takeHomePay({ salary: 40000, pensionPercent: 5, pensionType: 'sacrifice' }).takeHome; // 30880
takeHomePay({ salary: 35000, studentLoanPlan: 2 }).studentLoan;                     // 505
takeHomePay({ salary: 50000, scotland: true }).takeHome;                             // 38024
```

Options: `salary`, `scotland` (default `false`), `pensionPercent`, `pensionType` (`'net'` or `'sacrifice'`), `studentLoanPlan` (`0`, `1`, `2`, `4`, `5`), `postgraduateLoan`.

Run the tests with `node test.js`.

## Take-home pay 2026/27 (England, Wales, NI)

Standard 1257L tax code, no pension, no student loan, category A National Insurance.

| Salary | Income tax | National Insurance | Take-home per year | Per month |
|---|---|---|---|---|
| £25,000 | £2,486 | £994 | £21,520 | £1,793 |
| £30,000 | £3,486 | £1,394 | £25,120 | £2,093 |
| £40,000 | £5,486 | £2,194 | £32,320 | £2,693 |
| £50,000 | £7,486 | £2,994 | £39,520 | £3,293 |
| £60,000 | £11,432 | £3,211 | £45,357 | £3,780 |
| £75,000 | £17,432 | £3,511 | £54,057 | £4,505 |
| £100,000 | £27,432 | £4,011 | £68,557 | £5,713 |
| £150,000 | £53,703 | £5,011 | £91,286 | £7,607 |

## 2026/27 rates used

| Item | 2026/27 |
|---|---|
| Personal allowance | £12,570, reduced by £1 for every £2 of income over £100,000 (gone at £125,140) |
| England, Wales, NI | 20% on the first £37,700 of taxable income, 40% up to £125,140, 45% above |
| Scotland | 19% (first £3,967 above the allowance), 20% to £16,956, 21% to £31,092, 42% to £62,430, 45% to £125,140, 48% above |
| Employee Class 1 NI (category A) | 8% on earnings £12,570–£50,270, 2% above |
| Student loans (9%) | Plan 1 £26,900 · Plan 2 £29,385 · Plan 4 £33,795 · Plan 5 £25,000 |
| Postgraduate loan | 6% above £21,000 |

Between £100,000 and £125,140 the personal allowance taper gives an effective 60% income tax rate (62% with NI).

Source: HMRC, [Rates and thresholds for employers 2026 to 2027](https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027).

## Not modelled

Non-standard tax codes, benefits in kind, the High Income Child Benefit Charge, Marriage Allowance, relief-at-source pensions, dividends, savings and self-employed income, and pay-period (non-annual) NI calculation. This is an estimate, not tax advice.

## More free calculators

- [UK Side Hustle Tax Calculator 2026/27](https://ledgercurve.github.io/uk-side-hustle-tax-calculator/) — source: [uk-side-hustle-tax](https://github.com/LedgerCurve/uk-side-hustle-tax)
- [IFTA Fuel Tax Calculator 2026](https://ledgercurve.github.io/ifta-calculator/) — source: [ifta-fuel-tax](https://github.com/LedgerCurve/ifta-fuel-tax)
- [State Corporate Income Tax Calculator 2026](https://ledgercurve.github.io/state-corporate-tax-calculator/) — data: [state-corporate-tax](https://github.com/LedgerCurve/state-corporate-tax)
- [Bond DV01, Duration & Convexity Calculator](https://ledgercurve.github.io/bond-dv01-duration-calculator/) — source: [bond-math](https://github.com/LedgerCurve/bond-math)

Maintained by [Ledger & Curve](https://ledgercurve.github.io/). MIT licensed.
