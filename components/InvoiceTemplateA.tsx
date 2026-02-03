import React, { forwardRef } from "react";
import type { InvoiceData } from "../types";
import { COMPANY_INFO } from "../constants";
import { numberToWords } from "../utils";
import astrologerImage from "../assets/photo.png";

interface InvoiceTemplateProps {
  data: InvoiceData;
}

const InvoiceTemplateA = forwardRef<HTMLDivElement, InvoiceTemplateProps>(
  ({ data }, ref) => {
    const rate =
      data.quantity > 0 ? data.amount / data.quantity : 0;
    const total = data.amount;

    return (
      <div
        ref={ref}
        className="bg-white text-black font-sans text-xs"
        style={{
          width: "210mm",
          minHeight: "297mm",
          padding: "10mm",
          boxSizing: "border-box",
        }}
      >
        {/* TITLE */}
        <div className="border border-black text-center font-bold text-sm py-1">
          Tax Invoice
        </div>

        <div className="border border-t-0 border-black">
          {/* HEADER */}
          <div className="flex border-b border-black">
            {/* LEFT */}
            <div className="w-1/2 border-r border-black p-2">
              <div className="flex gap-2">
                <img
                  src={astrologerImage}
                  className="w-16 h-20 object-cover border"
                />
                <div>
                  <div className="font-bold uppercase">
                    {COMPANY_INFO.name}
                  </div>
                  <div className="text-[10px] leading-tight">
                    {COMPANY_INFO.address}
                  </div>
                  <div className="mt-1">
                    GSTIN/UIN : {COMPANY_INFO.gstin}
                  </div>
                  <div>
                    State Name : {COMPANY_INFO.stateName}, Code :{" "}
                    {COMPANY_INFO.stateCode}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="w-1/2">
              <table className="w-full border-collapse">
                <tbody>
                  <tr>
                    <td className="border-b border-r border-black p-1">
                      Invoice No.
                      <div className="font-bold">{data.invoiceNo}</div>
                    </td>
                    <td className="border-b border-black p-1">
                      Dated
                      <div className="font-bold">{data.date}</div>
                    </td>
                  </tr>
                  {[
                    "Delivery Note",
                    "Mode/Terms of Payment",
                    "Reference No. & Date",
                    "Other References",
                    "Buyer's Order No.",
                    "Dated",
                    "Dispatch Doc No.",
                    "Delivery Note Date",
                    "Dispatched through",
                    "Destination",
                  ].map((label, i) => (
                    <tr key={i}>
                      <td className="border-b border-r border-black p-1">
                        {label}
                      </td>
                      <td className="border-b border-black p-1"></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* BUYER */}
          <div className="border-b border-black p-2">
            <div>Buyer (Bill to)</div>
            <div className="font-bold">{data.name}</div>
            <div className="text-[10px] leading-tight">
              {data.address}
            </div>
            <div className="mt-1">
              State Name : {data.stateName}, Code : {data.stateCode}
            </div>
          </div>

          {/* ITEMS TABLE */}
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-black">
                {[
                  "Sl",
                  "Description of Goods",
                  "HSN/SAC",
                  "Quantity",
                  "Rate",
                  "per",
                  "Disc %",
                  "Amount",
                ].map((h, i) => (
                  <th
                    key={i}
                    className="border-r border-black p-1 font-normal text-center"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-black">
                <td className="border-r border-black p-1 text-center">1</td>
                <td className="border-r border-black p-1 font-bold">
                  {data.product}
                </td>
                <td className="border-r border-black p-1"></td>
                <td className="border-r border-black p-1 text-center font-bold">
                  {data.quantity} Nos
                </td>
                <td className="border-r border-black p-1 text-right">
                  {rate.toFixed(2)}
                </td>
                <td className="border-r border-black p-1 text-center">
                  Nos
                </td>
                <td className="border-r border-black p-1"></td>
                <td className="p-1 text-right font-bold">
                  {total.toFixed(2)}
                </td>
              </tr>

              {/* EMPTY ROWS */}
              {Array.from({ length: 8 }).map((_, i) => (
                <tr key={i} className="h-6 border-b border-black">
                  {Array.from({ length: 8 }).map((_, j) => (
                    <td
                      key={j}
                      className={
                        j !== 7
                          ? "border-r border-black"
                          : ""
                      }
                    />
                  ))}
                </tr>
              ))}
            </tbody>

            <tfoot>
              <tr>
                <td
                  colSpan={3}
                  className="border-r border-black p-1 text-right"
                >
                  Total
                </td>
                <td className="border-r border-black p-1 text-center font-bold">
                  {data.quantity} Nos
                </td>
                <td className="border-r border-black"></td>
                <td className="border-r border-black"></td>
                <td className="border-r border-black"></td>
                <td className="p-1 text-right font-bold">
                  ₹ {total.toFixed(2)}
                </td>
              </tr>
            </tfoot>
          </table>

          {/* FOOTER */}
          <div className="flex border-t border-black">
            <div className="w-3/4 border-r border-black">
              <div className="border-b border-black p-2">
                Amount Chargeable (in words)
                <div className="font-bold">
                  {numberToWords(total)}
                </div>
              </div>

              <div className="border-b border-black p-2">
                Tax Amount (in words) : <b>NIL</b>
              </div>

              <div className="p-2">
                <b>Declaration</b>
                <div className="text-[10px] leading-tight">
                  We declare that this invoice shows the actual
                  price of the goods described and that all
                  particulars are true and correct.
                </div>
              </div>
            </div>

            <div className="w-1/4 p-2 text-right">
              <div className="text-[10px]">E. & O.E</div>
              <div className="mt-12 text-center">
                <div className="font-bold text-[10px]">
                  for {COMPANY_INFO.name}
                </div>
                <div className="border-t border-black mt-8 text-[10px]">
                  Authorised Signatory
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center text-[10px] mt-2">
          This is a Computer Generated Invoice
        </div>
      </div>
    );
  }
);

InvoiceTemplateA.displayName = "InvoiceTemplateA";
export default InvoiceTemplateA;
