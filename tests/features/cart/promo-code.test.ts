import { describe, expect, it } from 'vitest';
import { checkPromoCode } from '@/features/cart/promo-code';

describe('checkPromoCode', () => {
  it('returns the promo for a known code', () => {
    expect(checkPromoCode('READ10')).toEqual({ code: 'READ10', discountPercent: 10 });
  });

  it('ignores  case and surrounding spaces', () => {
    expect(checkPromoCode('    read10 ')).toEqual({ code: 'READ10', discountPercent: 10 });
  });

  it('returns null when promo code is unknown or empty', () => {
    expect(checkPromoCode('bookCode15')).toBeNull();
    expect(checkPromoCode('     ')).toBeNull();
  });
});
