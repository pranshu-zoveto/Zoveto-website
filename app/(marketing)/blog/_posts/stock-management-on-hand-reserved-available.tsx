// /app/blog/_posts/stock-management-on-hand-reserved-available.tsx

import React from "react";
import Link from "next/link";

export default function StockManagementOnHandReservedAvailable() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">"How much stock do we have?" sounds like a simple question. For a distributor, the useful question is different: "How much of this can I promise to a customer today?"</p>
      <p>The two answers are often not the same.</p>
      <h2>Three numbers that get mixed up</h2>
      <p><strong>On hand</strong> is the quantity physically in the godown or warehouse.</p>
      <p><strong>Reserved</strong> is the part of that quantity already promised to confirmed orders that have not yet been dispatched.</p>
      <p><strong>Available</strong> is what is left to promise: on hand minus reserved.</p>
      <p>Take a real example from a Zoveto demo screen. One item, a 30 ml serum, shows 40 pieces on hand. 22 pieces are reserved for open orders. 18 pieces are available.</p>
      <p>If a salesperson looks only at the 40, they may confirm an order the godown cannot fill without taking stock away from an earlier customer. If nobody is sure what is free, the opposite happens: stock sits untouched because the team is afraid to promise it.</p>
      <h2>Why the numbers drift apart</h2>
      <ul>
        <li><strong>Orders are confirmed before stock is checked.</strong> The order is accepted on a call or in a chat, and the stock question is answered later.</li>
        <li><strong>Goods received are entered late.</strong> Stock has arrived, but the receipt is not recorded yet, so the system shows less than the shelf.</li>
        <li><strong>Dispatches are recorded late.</strong> Goods have left, but the entry happens at the end of the day or later.</li>
        <li><strong>Returns and damaged goods are not logged.</strong> The shelf count changes, but no record explains why.</li>
        <li><strong>Several locations are counted as one.</strong> Stock in a second godown or in transit is mixed into one total.</li>
      </ul>
      <p>Each of these is small on its own. Together they make the team stop trusting the system, and once that happens, every stock question goes back to a phone call to the godown.</p>
      <h2>A simple routine that keeps them honest</h2>
      <ol>
        <li><strong>Record goods received when they arrive.</strong> The goods receipt should be the moment stock is updated, linked to its purchase order.</li>
        <li><strong>Reserve stock when an order is confirmed.</strong> From that moment, the reserved quantity should not be available to anyone else.</li>
        <li><strong>Release or reduce the reservation when the order is dispatched or cancelled.</strong></li>
        <li><strong>Log returns, damage and adjustments with a reason.</strong></li>
        <li><strong>Count regularly and compare.</strong> Use a books-versus-godown reconciliation so differences are found and explained, not just corrected.</li>
      </ol>
      <p>The free <Link href="/templates">Books vs Godown Stock Reconciliation Sheet</Link> on our templates page is a practical way to start step 5 without changing any software.</p>
      <h2>Questions to ask before choosing stock management software</h2>
      <ul>
        <li>Does it show on hand, reserved and available separately for each item?</li>
        <li>Is stock updated when the goods receipt is posted, and reduced when dispatch happens?</li>
        <li>Can it show stock by warehouse or location?</li>
        <li>Does the sales order link to the stock it reserved?</li>
        <li>Can you see the history of why a quantity changed?</li>
      </ul>
      <p>If a tool only shows one stock number, the team will keep calling the godown to find out what can be promised.</p>
      <h2>How Zoveto shows it</h2>
      <p>In Zoveto, each item shows on hand, reserved, available, WIP, in transit and quarantine, so the person confirming an order can see what is actually free. Goods receipts, orders and dispatches stay linked to the same item record, and the stock list can be filtered to items at or below their reorder level.</p>
      <p>For spare parts dealers, the same discipline applies to look-alike part numbers; our <Link href="/blog/spare-parts-inventory-management">spare parts inventory management guide</Link> covers numbering, bins and reorder rules in more detail.</p>
      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Is available stock the same as free stock?</summary>
          <p className="blog-faq__answer">Yes, in most businesses the terms mean the same thing: on hand minus what is already reserved for confirmed orders.</p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Should stock in transit count as available?</summary>
          <p className="blog-faq__answer">Usually it is shown separately. It may arrive in time for a future order, but it is not on the shelf today.</p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">How often should we count stock?</summary>
          <p className="blog-faq__answer">Often enough to catch drift early. Many distributors count fast-moving items more often than slow ones, and reconcile the count with the books each time.</p>
        </details>
      </div>

      <hr className="blog-rule" />
      <p>Related: <Link href="/blog/spare-parts-inventory-management">spare parts inventory management guide</Link>,{" "}<Link href="/erp-software-distributors-india">ERP software for distributors in India</Link>,{" "}<Link href="/templates">free Excel templates for distributors</Link></p>
      <p>Want to see on hand, reserved and available for your kind of items? <Link href="/contact#demo">Book a 20-minute demo</Link>. Every plan starts with a 14-day free trial.</p>
    </article>
  );
}
