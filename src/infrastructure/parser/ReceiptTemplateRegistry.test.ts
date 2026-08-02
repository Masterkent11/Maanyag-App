import { describe, it, expect } from 'vitest';
import { ReceiptTemplateRegistry } from './ReceiptTemplateRegistry';
import { RuleEngine } from './ruleEngine';

describe('ReceiptTemplateRegistry Philippine Utilities Parsers', () => {
  it('should parse FIBECO electric bill correctly', () => {
    const rawText = `
      FIBECO ELECTRIC COOPERATIVE INC.
      ACCOUNT NO: 88472910
      TOTAL AMOUNT DUE: P 2,450.50
      BILL DATE: 08/01/2026
      DUE DATE: 08/15/2026
    `;

    const parsed = ReceiptTemplateRegistry.matchAndParse(rawText);

    expect(parsed).not.toBeNull();
    expect(parsed?.merchant).toBe('FIBECO');
    expect(parsed?.amount).toBe(2450.50);
    expect(parsed?.referenceNumber).toBe('88472910');
    expect(parsed?.dueDate).toBe('08/15/2026');
    expect(parsed?.category).toBe('Electricity');
  });

  it('should parse Bukidnon Water District bill correctly', () => {
    const rawText = `
      BUKIDNON WATER DISTRICT
      ACCOUNT NO: 004-9812
      AMOUNT DUE: P 480.00
      DUE DATE: 08/18/2026
    `;

    const parsed = ReceiptTemplateRegistry.matchAndParse(rawText);

    expect(parsed).not.toBeNull();
    expect(parsed?.merchant).toBe('Water District');
    expect(parsed?.amount).toBe(480.00);
    expect(parsed?.referenceNumber).toBe('004-9812');
    expect(parsed?.dueDate).toBe('08/18/2026');
    expect(parsed?.category).toBe('Water');
  });

  it('should parse PLDT Fiber bill correctly', () => {
    const rawText = `
      PLDT HOME FIBER
      ACCOUNT NUMBER: 1029384756
      TOTAL AMOUNT DUE: P 1,699.00
      DUE DATE: 08/20/2026
    `;

    const parsed = ReceiptTemplateRegistry.matchAndParse(rawText);

    expect(parsed).not.toBeNull();
    expect(parsed?.merchant).toBe('PLDT');
    expect(parsed?.amount).toBe(1699.00);
    expect(parsed?.accountNumber).toBe('1029384756');
    expect(parsed?.category).toBe('Internet');
  });

  it('should parse GCash transaction receipt correctly', () => {
    const rawText = `
      GCASH EXPRESS SEND
      AMOUNT: P 1,250.00
      REF NO: 204918239012
    `;

    const parsed = ReceiptTemplateRegistry.matchAndParse(rawText);

    expect(parsed).not.toBeNull();
    expect(parsed?.merchant).toBe('GCash');
    expect(parsed?.amount).toBe(1250.00);
    expect(parsed?.referenceNumber).toBe('204918239012');
  });

  it('should generate deterministic SHA256 fingerprints for duplicate detection', () => {
    const fp1 = RuleEngine.generateFingerprint('FIBECO', 2450.50, '88472910', '2026-08-01');
    const fp2 = RuleEngine.generateFingerprint('FIBECO', 2450.50, '88472910', '2026-08-01');
    const fp3 = RuleEngine.generateFingerprint('PLDT', 1699.00, '1029384756', '2026-08-01');

    expect(fp1).toBe(fp2);
    expect(fp1).not.toBe(fp3);
  });
});
