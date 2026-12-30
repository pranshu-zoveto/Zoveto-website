// /app/blog/_posts/distributor-software-india-buyers-checklist.tsx

import React from "react";
import Link from "next/link";

export default function DistributorSoftwareIndiaBuyersChecklist() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">Distributors rarely search for "warehouse management system" or "ERP". They usually search for something closer to "distributor software", and then spend weeks comparing tools that describe themselves in very different ways.</p>
      <p>This checklist is written for owners and managers of distribution and trading businesses. It focuses on what to check, in the order the work actually happens.</p>
      <h2>1. Orders</h2>
      <ul>
        <li>Can an order be recorded once, with customer, items, quantities and agreed prices?</li>
        <li>Can changes to an order be recorded, so the dispatch and invoice follow the latest version?</li>
        <li>Can the team see which orders are confirmed but not yet dispatched, and why?</li>
      </ul>
      <h2>2. Stock</h2>
      <ul>
        <li>Does the software show on hand, reserved and available separately?</li>
        <li>Is stock updated when goods are received and when goods are dispatched?</li>
        <li>Can stock be seen by warehouse or location?</li>
        <li>Can you list items at or below their reorder level?</li>
      </ul>
      <h2>3. Dispatch</h2>
      <ul>
        <li>Does the godown work from a confirmed list rather than forwarded messages?</li>
        <li>Is what was dispatched recorded against the order?</li>
        <li>Can delivery documents be traced back to the order?</li>
      </ul>
      <h2>4. GST billing and compliance</h2>
      <ul>
        <li>Is the GST invoice raised from the dispatch, without retyping items and quantities?</li>
        <li>Are e-invoicing and e-way bills handled in the same flow, where they apply to your business?</li>
        <li>Are returns and credit notes linked to the original invoice?</li>
      </ul>
      <h2>5. Collections</h2>
      <ul>
        <li>Can you see outstanding receivables by age, by customer?</li>
        <li>Is each payment receipt recorded against the invoice it pays?</li>
        <li>Can follow-ups be tracked, including those that happen on WhatsApp?</li>
      </ul>
      <h2>6. Purchases</h2>
      <ul>
        <li>Are purchase orders, goods receipts and supplier bills linked?</li>
        <li>Can you see which purchase orders are still pending?</li>
      </ul>
      <h2>7. People and access</h2>
      <ul>
        <li>Can each role see what it needs, without everyone seeing everything?</li>
        <li>Is there a record of who changed what?</li>
      </ul>
      <h2>8. Price and setup</h2>
      <ul>
        <li>Is the price clear, including GST and implementation?</li>
        <li>Is there a trial long enough to test your own workflow?</li>
        <li>Who sets it up, and how is your existing data brought in?</li>
      </ul>
      <p>Write down the answers for each tool you compare. A tool that is strong in billing but weak in stock, or strong in stock but separate from billing, will leave your team matching records by hand.</p>
      <h2>Where Zoveto fits</h2>
      <p>Zoveto is a Company Operating System for growing businesses. It is standalone, and it brings orders, stock, warehouse, dispatch, GST billing, finance, CRM and HR onto one record.</p>
      <p>Pricing per month, excluding 18% GST:</p>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Plan</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>HRMS</td>
              <td>₹5,999</td>
            </tr>
            <tr>
              <td>Intelligence</td>
              <td>₹5,999</td>
            </tr>
            <tr>
              <td>CRM</td>
              <td>₹6,999</td>
            </tr>
            <tr>
              <td>WMS</td>
              <td>₹7,999</td>
            </tr>
            <tr>
              <td>ERP</td>
              <td>₹9,999</td>
            </tr>
            <tr>
              <td>Operations Suite</td>
              <td>₹14,999</td>
            </tr>
            <tr>
              <td>Business OS (including the FMCG/cosmetics plan)</td>
              <td>₹45,000 per month, or ₹4,50,000 per year</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>Implementation is quoted separately. Every plan starts with a 14-day free trial.</p>
      <p>For a page focused on distribution businesses, see <Link href="/erp-software-distributors-india">ERP for distributors in India</Link>. For setup, see <Link href="/implementation">implementation</Link>.</p>
      <h2>How to use the 14-day trial well</h2>
      <ol>
        <li>Pick one real workflow, such as a regular customer's orders for a week.</li>
        <li>Enter or import the items and customers involved.</li>
        <li>Run the orders through confirmation, dispatch, invoice and payment receipt.</li>
        <li>At the end, check whether the team could answer stock, dispatch and payment questions without calling around.</li>
      </ol>
      <hr className="blog-rule" />
      <p>Related: <Link href="/erp-software-distributors-india">ERP software for distributors in India</Link>,{" "}<Link href="/pricing">Zoveto pricing</Link>,{" "}<Link href="/implementation">implementation</Link></p>
      <p>Bring your checklist to a 20-minute demo and test it on your own kind of orders. <Link href="/contact#demo">Book a demo</Link>.</p>
    </article>
  );
}
