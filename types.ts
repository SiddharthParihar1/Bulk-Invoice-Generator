
export enum InvoiceType {
    A = 'A',
    B = 'B',
}

export interface InvoiceData {
    name: string;
    mobileNumber: string;
    address: string;
    invoiceNo: string;
    date: string;
    product: string;
    gstin: string;
    quantity: number;
    amount: number;
    // Computed or default fields we might still use internally
    stateName: string;
    stateCode: string;
    invoiceType: InvoiceType;
}
