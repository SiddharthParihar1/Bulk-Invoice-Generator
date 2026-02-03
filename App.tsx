import React, { useState, useCallback, createRef, useEffect } from 'react';
import { parseCsv } from './services/csvService';
import type { InvoiceData } from './types';
import InvoiceTemplateA from './components/InvoiceTemplateA';
import { UploadIcon, FileIcon, DownloadIcon, SpinnerIcon, AlertIcon } from './components/Icons';

// This is required for jspdf and html2canvas to be available from the window object
declare const jspdf: any;
declare const html2canvas: any;

const App: React.FC = () => {
    const [file, setFile] = useState<File | null>(null);
    const [invoices, setInvoices] = useState<InvoiceData[]>([]);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [isParsing, setIsParsing] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [invoiceRefs, setInvoiceRefs] = useState<React.RefObject<HTMLDivElement>[]>([]);

    useEffect(() => {
        setInvoiceRefs(invoices.map(() => createRef<HTMLDivElement>()));
    }, [invoices]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFile(e.target.files[0]);
            setInvoices([]);
            setError(null);
        }
    };

    const handleParseCsv = useCallback(async () => {
        if (!file) {
            setError("Please select a CSV file first.");
            return;
        }

        setIsParsing(true);
        setError(null);
        try {
            const reader = new FileReader();
            reader.onload = async (event) => {
                try {
                    const csvText = event.target?.result as string;
                    if (!csvText) {
                        throw new Error("Could not read the file content.");
                    }
                    // Use local parser
                    const parsedData = parseCsv(csvText);

                    if (parsedData.length === 0) {
                        throw new Error("No valid data found in CSV. Please ensure it follows the format: Name, Mobile, Address, Invoice No, Date, Product, GSTIN, Qty, Amount");
                    }

                    setInvoices(parsedData);
                } catch (err: any) {
                    setError(err.message || "An error occurred during CSV parsing.");
                } finally {
                    setIsParsing(false);
                }
            };
            reader.onerror = () => {
                setError("Error reading file.");
                setIsParsing(false);
            };
            reader.readAsText(file);
        } catch (err) {
            setError("An error occurred. Please check the file format.");
            console.error(err);
            setIsParsing(false);
        }
    }, [file]);

    const handleGenerateAndDownloadPdf = useCallback(async () => {
        if (invoiceRefs.length === 0) {
            setError("No invoices to generate. Please upload and parse a CSV file.");
            return;
        }
        setIsLoading(true);
        setError(null);
        try {
            const { jsPDF } = jspdf;
            const doc = new jsPDF({
                orientation: 'p',
                unit: 'mm',
                format: 'a4',
            });

            for (let i = 0; i < invoiceRefs.length; i++) {
                const invoiceElement = invoiceRefs[i].current;
                if (invoiceElement) {
                    const canvas = await html2canvas(invoiceElement, { scale: 2 });
                    const imgData = canvas.toDataURL('image/jpeg', 0.9); // Use JPEG for smaller size
                    const pdfWidth = doc.internal.pageSize.getWidth();
                    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

                    if (i > 0) {
                        doc.addPage();
                    }
                    doc.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
                }
            }
            doc.save('merged-invoices.pdf');
        } catch (err) {
            setError("An error occurred while generating the PDF.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [invoiceRefs]);

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 bg-gray-50">
            <div className="w-full max-w-2xl bg-white shadow-lg rounded-xl border border-gray-200 p-6 sm:p-8">
                <header className="text-center mb-8">
                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-800">Invoice Generator</h1>
                    <p className="text-gray-500 mt-2">Upload a CSV to generate invoices PDF.</p>
                </header>

                <main>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mb-6 transition hover:border-indigo-500 hover:bg-indigo-50">
                        <input type="file" id="csv-upload" accept=".csv" onChange={handleFileChange} className="hidden" />
                        <label htmlFor="csv-upload" className="cursor-pointer flex flex-col items-center">
                            <UploadIcon className="w-12 h-12 text-gray-400 mb-2" />
                            <span className="text-indigo-600 font-semibold">Click to upload a file</span>
                            <span className="text-gray-500 text-sm mt-1">or drag and drop</span>
                        </label>
                    </div>

                    {file && (
                        <>
                            <div className="bg-gray-100 p-3 rounded-lg flex items-center justify-between mb-4">
                                <div className="flex items-center gap-3">
                                    <FileIcon className="w-6 h-6 text-gray-500" />
                                    <span className="font-medium text-gray-700">{file.name}</span>
                                </div>
                                <button onClick={() => { setFile(null); setInvoices([]); }} className="text-gray-500 hover:text-red-500 text-sm font-semibold">REMOVE</button>
                            </div>

                            {invoices.length === 0 && (
                                <button
                                    onClick={handleParseCsv}
                                    disabled={isParsing}
                                    className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition hover:bg-indigo-700 disabled:bg-indigo-300"
                                >
                                    {isParsing ? <SpinnerIcon className="animate-spin w-5 h-5" /> : null}
                                    {isParsing ? 'Parsing CSV...' : `Parse and Prepare Invoices`}
                                </button>
                            )}
                        </>
                    )}

                    {invoices.length > 0 && (
                        <div className="text-center p-4 bg-green-50 border border-green-200 rounded-lg mb-6">
                            <p className="font-semibold text-green-800">{invoices.length} invoices ready to be generated.</p>
                        </div>
                    )}

                    {error && (
                        <div className="flex items-center gap-3 text-sm text-red-700 bg-red-100 p-3 rounded-lg mb-6">
                            <AlertIcon className="w-5 h-5" />
                            <span>{error}</span>
                        </div>
                    )}

                    <div className="mt-4">
                        <button
                            onClick={handleGenerateAndDownloadPdf}
                            disabled={invoices.length === 0 || isLoading}
                            className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                        >
                            {isLoading ? <SpinnerIcon className="animate-spin w-5 h-5" /> : <DownloadIcon className="w-5 h-5" />}
                            {isLoading ? 'Generating PDF...' : 'Generate & Download PDF'}
                        </button>
                    </div>
                </main>
            </div>

            <div style={{ position: 'absolute', left: '-9999px', top: '0', width: '210mm' }}>
                {invoices.map((invoice, index) => (
                    <InvoiceTemplateA key={index} ref={invoiceRefs[index]} data={invoice} />
                ))}
            </div>

            <footer className="text-center mt-8 text-gray-500 text-sm">
                <p>CSV Format: Name, Mobile, Address, Invoice No, Date, Product, GSTIN, Qty, Amount</p>
            </footer>
        </div>
    );
};

export default App;
