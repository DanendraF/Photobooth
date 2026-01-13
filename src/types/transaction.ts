export interface CreateTransactionInput {
  packageId: string;
  boothId: string;
  customerName: string;
  customerWhatsapp: string;
  paymentMethod: string;
  createdById: string;

  // optional
  discountId?: string;
  voucherCode?: string;
}
