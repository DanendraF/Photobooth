export const generateInvoiceCode = () => {
  return `INV-${Date.now()}`;
};

export const generateTokenCode = () => {
  return `TK-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
};
