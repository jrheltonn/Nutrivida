import { describe, expect, it } from 'vitest';
import { horariosSeSobrepoem } from './consulta.service.js';

describe('horariosSeSobrepoem', () => {
  it('detects an appointment at the exact same time', () => {
    expect(horariosSeSobrepoem('09:00', '10:00', '09:00', '10:00')).toBe(true);
  });

  it('detects partially overlapping appointments', () => {
    expect(horariosSeSobrepoem('09:30', '10:30', '09:00', '10:00')).toBe(true);
  });

  it('allows appointments that start when the previous one ends', () => {
    expect(horariosSeSobrepoem('10:00', '11:00', '09:00', '10:00')).toBe(false);
  });
});
