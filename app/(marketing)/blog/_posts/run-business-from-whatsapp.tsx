// /app/blog/_posts/run-business-from-whatsapp.tsx

import React from "react";
import Link from "next/link";

const SAFEGUARDS = [
  ["Verified number linked to a person", "Stops anyone with your phone, or a spoofed number, from asking for data"],
  ["Role-based answers", "A sales manager should not see payroll"],
  ["Confirm before acting", "Every change shows what will happen and waits for YES"],
  ["Numbers from posted records", "The answer matches what the accounts and stock say"],
  ["A trail in the system", "Tasks and approvals made on chat appear in the main software"],
] as const;

export default function RunBusinessFromWhatsapp() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">
        <strong>
          Owners already run half their company on WhatsApp: orders, approvals, payment follow-ups and staff
          instructions.
        </strong>{" "}
        The question is not whether to use chat but which actions are safe there. Asking questions and approving
        clearly described actions are safe when the answers come from your real records and every change is confirmed
        before it happens. Anything without an audit trail, such as numbers typed from memory or instructions lost in a
        group, is the risk.
      </p>

      <hr className="blog-rule" />

      <h2>What works well on chat</h2>
      <ul>
        <li>
          <strong>Questions with a single answer:</strong> today&apos;s sales, dues over 60 days, stock of one item.
        </li>
        <li>
          <strong>Approvals:</strong> a discount, a purchase request, a credit hold release, when the request shows
          exactly what is being approved.
        </li>
        <li>
          <strong>Giving work:</strong> assigning a task to a named person with a due time.
        </li>
        <li>
          <strong>Daily summaries:</strong> a short morning plan or an evening team report.
        </li>
        <li>
          <strong>Reminders:</strong> a payment reminder to a customer, once you have checked the wording.
        </li>
      </ul>

      <h2>What should stay off chat</h2>
      <ul>
        <li>Editing records directly from a message without a confirmation step.</li>
        <li>Sharing sensitive numbers in group chats where staff or outsiders can see them.</li>
        <li>Instructions that never reach a system, so nobody can check later whether the work was done.</li>
        <li>Answers that come from someone&apos;s memory instead of the books.</li>
      </ul>

      <h2>Five safeguards to insist on</h2>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Safeguard</th>
              <th>Why</th>
            </tr>
          </thead>
          <tbody>
            {SAFEGUARDS.map(([safeguard, why]) => (
              <tr key={safeguard}>
                <td>{safeguard}</td>
                <td>{why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Where AI helps, and where it shouldn&apos;t</h2>
      <p>
        AI is good at understanding a loosely typed request or a voice note and turning it into a clear question or
        task. It should not invent numbers. A safe design lets AI read your request and write the explanation, while
        the figures come from your ledger, stock and orders.
      </p>

      <hr className="blog-rule" />

      <h2>How Zovi does it</h2>
      <p>
        Zovi is Zoveto&apos;s AI assistant on WhatsApp for owners and managers. A verified WhatsApp number is linked to
        a person and a company role, and answers are scoped to what that role may see. You can ask about sales,
        receivables, stock risk and open tasks by text or voice note (English or Hindi), and get answers in chat or as
        PDF reports. Zovi needs the WhatsApp Business Cloud API on your own business number: messages outside
        WhatsApp&apos;s 24-hour window go out as approved Meta templates, and voice notes work where transcription is
        switched on. Anything that changes work, such as creating a task or sending a customer reminder, asks for
        confirmation first.
      </p>
      <p>
        To give work, type GIVE WORK or simply say what needs doing, for example &quot;Ask Rahul to dispatch order
        SO-1042 by 5 pm today&quot;. Zovi shows the person, task and due time back to you and creates the task in
        Zoveto Tasks only after you reply YES. Every morning, the Daily Hustle List sends a short plan built from posted
        records. The figures come from the same records as the web{" "}
        <Link href="/command-center">Command Center</Link>, never from the model guessing.
      </p>
      <p>
        <Link href="/whatsapp">Meet Zovi</Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Is it safe to run business tasks on WhatsApp?</summary>
          <p className="blog-faq__answer">
            Questions and confirmed approvals are, when numbers come from your system, access is tied to verified people
            and roles, and every action leaves a record.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Can an AI assistant on WhatsApp make mistakes with numbers?</summary>
          <p className="blog-faq__answer">
            It can if the AI generates the figures. Choose a tool where figures come from your books and the AI only
            interprets the request.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Do my staff need the app?</summary>
          <p className="blog-faq__answer">
            Not for receiving tasks on Zoveto; they see them in Zoveto Tasks. Owners and managers use WhatsApp to ask
            and approve.
          </p>
        </details>
      </div>
    </article>
  );
}
