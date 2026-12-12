import { describe, expect, it } from 'vitest';
import { shipping } from '@/lib/catalog';

describe('Shipping includes management without an additional charge', () => {
  it('keeps the Peninsula charge at 3.95 EUR including management', () => {
    expect(shipping(1200, 'peninsula')).toBe(395);
  });
  it('keeps the Balearic charge at 5.95 EUR including management', () => {
    expect(shipping(1200, 'baleares')).toBe(595);
  });
  it('keeps the other destinations at 8.95 EUR including management', () => {
    expect(shipping(1200, 'other')).toBe(895);
  });
  it('charges shipping at exactly 40 EUR in the Peninsula', () => {
    expect(shipping(4000, 'peninsula')).toBe(395);
  });
  it('charges no separate management fee on free Peninsula shipping', () => {
    expect(shipping(4001, 'peninsula')).toBe(0);
  });
});