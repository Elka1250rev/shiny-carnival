// The decision applies to the exact loss computed from the 2025 movements.
// Keep the fraction as text so a CSV round trip cannot round the comparison.
export function validLossDecision(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).length === 2 && Object.hasOwn(value, 'decision') && Object.hasOwn(value, 'basis')
    && ['include', 'exclude'].includes(value.decision)
    && typeof value.basis === 'string' && /^[1-9]\d*\/[1-9]\d*$/.test(value.basis);
}

export const euroValueError = 'Controvalore EUR mancante o nullo per un movimento in euro. Usa «Rettifica dati fiscali» sul CSV della piattaforma e indica il totale verificato.';

export function missingEuroValue(values, total) {
  const side = values?.type === 'Buy' ? 'sent' : values?.type === 'Sell' ? 'received' : null;
  return side && values[side + '_currency'] === 'EUR' && /[1-9]/.test(values[side + '_amount'] ?? '')
    && !/[1-9]/.test(total ?? '');
}

// The original exchange ID survives the truncation used to form the fee row ID.
// Never infer a relationship from an ID suffix or a file line number alone.
export function feeGroupId(row) {
  return row?.source?.decisions?.feePolicy === 'separate_taxable_disposal'
    ? row.source.values?.id : undefined;
}
