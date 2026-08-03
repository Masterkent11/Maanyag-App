import { useState, useCallback } from 'react';

export function formatPhilippinePeso(rawVal: string | number): string {
  if (rawVal === '' || rawVal === null || rawVal === undefined) return '';
  const num = typeof rawVal === 'number' ? rawVal : parseFloat(rawVal.toString().replace(/[^0-9.]/g, ''));
  if (isNaN(num)) return '';
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
}

export function useCurrencyInput(initialValue = '') {
  const [rawAmount, setRawAmount] = useState<string>(initialValue);

  const handleTextChange = useCallback((text: string, onChangeField?: (val: string) => void) => {
    // Keep only numbers and a single decimal point
    const cleaned = text.replace(/[^0-9.]/g, '');
    const parts = cleaned.split('.');
    if (parts.length > 2) return; // Ignore multiple dots

    setRawAmount(cleaned);
    if (onChangeField) {
      onChangeField(cleaned);
    }
  }, []);

  const formattedValue = rawAmount ? formatPhilippinePeso(rawAmount) : '';

  return {
    rawAmount,
    formattedValue,
    setRawAmount,
    handleTextChange,
  };
}
