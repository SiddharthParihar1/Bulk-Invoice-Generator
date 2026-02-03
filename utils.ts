
export const incrementInvoiceNumber = (invoiceNo: string): string => {
    // This regex finds the sequence of digits at the end of the string.
    const match = invoiceNo.match(/(\d+)$/);

    if (match) {
        const numPart = match[1];
        const prefix = invoiceNo.substring(0, invoiceNo.length - numPart.length);
        const nextNum = parseInt(numPart, 10) + 1;
        // No padding is assumed based on example, but one could be added here if needed.
        return `${prefix}${nextNum}`;
    }
    
    // Fallback if no number is found at the end
    return invoiceNo;
};

const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function numToWords(n: number): string {
    if (n < 10) return ones[n];
    if (n < 20) return teens[n - 10];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 !== 0 ? ' ' + ones[n % 10] : '');
    if (n < 1000) return ones[Math.floor(n / 100)] + ' Hundred' + (n % 100 !== 0 ? ' ' + numToWords(n % 100) : '');
    if (n < 100000) return numToWords(Math.floor(n / 1000)) + ' Thousand' + (n % 1000 !== 0 ? ' ' + numToWords(n % 1000) : '');
    if (n < 10000000) return numToWords(Math.floor(n / 100000)) + ' Lakh' + (n % 100000 !== 0 ? ' ' + numToWords(n % 100000) : '');
    return 'Number too large';
}

export const numberToWords = (num: number): string => {
    if (num === 0) return 'INR Zero Only';
    const wholePart = Math.floor(num);
    // Replace multiple spaces with a single space for clean output
    const words = `INR ${numToWords(wholePart)} Only`.replace(/\s+/g, ' ');
    return words;
};
