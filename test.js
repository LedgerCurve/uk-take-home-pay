'use strict';
const assert = require('assert');
const { takeHomePay, incomeTax } = require('./index.js');

// England, Wales, NI — no pension, no student loan (matches the table on the website)
const table = [
  [25000, 2486, 994, 21520, 1793], [30000, 3486, 1394, 25120, 2093], [35000, 4486, 1794, 28720, 2393],
  [40000, 5486, 2194, 32320, 2693], [50000, 7486, 2994, 39520, 3293], [60000, 11432, 3211, 45357, 3780],
  [75000, 17432, 3511, 54057, 4505], [100000, 27432, 4011, 68557, 5713], [110000, 33432, 4211, 72357, 6030],
  [150000, 53703, 5011, 91286, 7607]
];
for (const [salary, tax, ni, net, month] of table) {
  const r = takeHomePay({ salary });
  assert.deepStrictEqual([r.incomeTax, r.nationalInsurance, r.takeHome, r.takeHomeMonthly], [tax, ni, net, month], 'salary ' + salary);
}

// Scotland vs rest of UK
assert.strictEqual(takeHomePay({ salary: 30000, scotland: true }).takeHome, 25155);
assert.strictEqual(takeHomePay({ salary: 50000, scotland: true }).takeHome, 38024);
assert.strictEqual(takeHomePay({ salary: 75000, scotland: true }).takeHome, 52007);

// Plan 2 student loan: 9% x (35,000 - 29,385) = 505.35
const sl = takeHomePay({ salary: 35000, studentLoanPlan: 2 });
assert.strictEqual(sl.studentLoan, 505);
assert.strictEqual(sl.takeHome, 28214); // 35,000 - 4,486 tax - 1,794.40 NI - 505.35 loan
// 5% pension on 40,000: net pay vs salary sacrifice
assert.strictEqual(takeHomePay({ salary: 40000, pensionPercent: 5 }).takeHome, 30720);
assert.strictEqual(takeHomePay({ salary: 40000, pensionPercent: 5, pensionType: 'sacrifice' }).takeHome, 30880);

// 60% band: £10,000 more pay over £100k costs £6,000 more income tax
assert.strictEqual(Math.round(incomeTax(110000) - incomeTax(100000)), 6000);

console.log('All tests passed');
