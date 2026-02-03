import { InvoiceData, InvoiceType } from "../types";

export const parseCsv = (csvText: string): InvoiceData[] => {
    // Split by newline to get rows
    const rows = csvText.split(/\r?\n/).filter(row => row.trim() !== '');

    const parsedData: InvoiceData[] = [];

    rows.forEach((row, index) => {
        // Expected columns: Name, Mobile, Address, Invoice No, Date, Product, GSTIN, Qty, Amount
        // Handling comma inside quotes if necessary is better, but for now simple split as per requirements
        // We will assume simple CSV for now.
        const columns = row.split(',').map(col => col.trim());

        // Skip header if it looks like a header
        if (index === 0 && columns[0].toLowerCase() === 'name') return;

        if (columns.length >= 9) {
            const [name, mobileNumber, address, invoiceNo, date, product, gstin, quantityStr, amountStr] = columns;

            parsedData.push({
                name: name || '',
                mobileNumber: mobileNumber || '',
                address: address || '',
                invoiceNo: invoiceNo || '',
                date: date || '',
                product: product || '',
                gstin: gstin || '',
                quantity: parseInt(quantityStr) || 1,
                amount: parseFloat(amountStr) || 0,
                stateName: 'Maharashtra', // Default, kept for template compatibility
                stateCode: '27',        // Default
                invoiceType: InvoiceType.A
            });
        }
    });

    return parsedData;
};
