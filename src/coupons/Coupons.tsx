const coupons = [
  {
    code: 'SAVE50',
    type: 'flat',
    discount: 50,
    minSubtotal: 0,
    expires: '2026-12-31T23:59:59Z',
  },
  {
    code: 'SAVE100',
    type: 'flat',
    discount: 100,
    minSubtotal: 500,
    expires: '2026-12-31T23:59:59Z',
  },
  {
    code: 'WELCOME10',
    type: 'percentage',
    discount: 10,
    minSubtotal: 0,
    expires: '2026-12-31T23:59:59Z',
  },
  {
    code: 'EXPIRED20',
    type: 'flat',
    discount: 20,
    minSubtotal: 0,
    expires: '2020-01-01T00:00:00Z',
  },
];
