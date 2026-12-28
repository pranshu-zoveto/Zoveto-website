// /app/blog/_posts/erp-implementation-90-day-plan.tsx

import React from "react";
import Link from "next/link";

export default function ErpImplementation90DayPlan() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">
        <strong>
          Most small-company ERP projects fail for the same reason: they try to switch everything on at once.
        </strong>{" "}
        A safer plan is to pick one operating loop, such as enquiry to dispatch or stock control, get it live and
        trusted within about 90 days, and only then add the next one. The 90 days below are a planning frame, not a
        promise: a two-person trading firm may move faster, a multi-plant manufacturer slower.
      </p>

      <hr className="blog-rule" />

      <h2>Before day 1: decide what &quot;done&quot; means</h2>
      <p>Write down three things on one page:</p>
      <ul>
        <li>
          <strong>The first loop.</strong> One flow, start to finish. For a distributor that is often order to dispatch
          to invoice. For a plant, raw material issue to production to dispatch.
        </li>
        <li>
          <strong>The owner.</strong> One person inside the company who can make decisions without waiting for the
          founder.
        </li>
        <li>
          <strong>The test of success.</strong> A plain sentence, such as &quot;stock on the screen matches the godown
          for the top 100 items&quot; or &quot;every dispatch has an invoice the same day&quot;.
        </li>
      </ul>

      <h2>Days 1 to 30: map and clean</h2>
      <ol>
        <li>
          <strong>Map the flow as it really runs.</strong> Sit with the people who do the work. Note every sheet,
          WhatsApp group and register they use.
        </li>
        <li>
          <strong>List your masters.</strong> Items, customers, suppliers, warehouses, price lists, ledgers, employees.
          Decide which are needed for the first loop and leave the rest.
        </li>
        <li>
          <strong>Clean before you import.</strong> Merge duplicate items, fix units, close dead customers. Importing a
          messy sheet only moves the mess.
        </li>
        <li>
          <strong>Set roles and access.</strong> Who can create an order, approve a discount, post stock, see costs.
        </li>
      </ol>

      <h2>Days 31 to 60: configure and pilot</h2>
      <ol>
        <li>
          <strong>Configure only what the first loop needs.</strong> Extra modules can wait.
        </li>
        <li>
          <strong>Import the cleaned masters and opening stock.</strong> Count the stock you import; an opening balance
          nobody believes ruins trust on day one.
        </li>
        <li>
          <strong>Run a parallel pilot.</strong> For two to four weeks, a small team runs real transactions in the new
          system while the old way continues. Compare the two every day.
        </li>
        <li>
          <strong>Train by role, on real screens.</strong> The warehouse learns the warehouse screen, sales learns
          quotations and orders. Generic training sessions are forgotten by the next week.
        </li>
      </ol>

      <h2>Days 61 to 90: go live and stabilise</h2>
      <ol>
        <li>
          <strong>Pick a cut-over date</strong> at a quiet point, often the start of a month or after a stock count.
        </li>
        <li>
          <strong>Stop the old way for that loop.</strong> If the old sheet stays open, people will keep using it.
        </li>
        <li>
          <strong>Hold a short daily review</strong> for the first two weeks: what broke, what was confusing, what data
          was wrong.
        </li>
        <li>
          <strong>Check your success test.</strong> Only when it holds do you plan the next loop.
        </li>
      </ol>

      <h2>Common mistakes</h2>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Mistake</th>
              <th>What to do instead</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Big-bang go-live of every module</td>
              <td>One loop at a time</td>
            </tr>
            <tr>
              <td>Importing data as it is</td>
              <td>Clean masters first</td>
            </tr>
            <tr>
              <td>The founder as the only decision maker</td>
              <td>Name an internal owner</td>
            </tr>
            <tr>
              <td>Training everyone on everything</td>
              <td>Train by role on daily screens</td>
            </tr>
            <tr>
              <td>Keeping the old sheet &quot;just in case&quot;</td>
              <td>Retire it for the live loop</td>
            </tr>
          </tbody>
        </table>
      </div>

      <hr className="blog-rule" />

      <h2>How Zoveto approaches implementation</h2>
      <p>
        Zoveto implementation is founder-led. It starts with a demo that maps your current tools, branch count, team
        roles and the first operating loop worth fixing. The team then configures the core modules, access roles and
        masters needed for a useful pilot, gives you templates and review support for items, customers, stock, ledgers
        or employee data, and trains owners, sales, warehouse, finance and admins on their daily views. The first
        workflows are checked before a broader rollout. If you are coming from spreadsheets or Tally, see the guides
        for <Link href="/migrate-from-excel">moving from Excel</Link> and{" "}
        <Link href="/migrate-from-tally">moving from Tally</Link>. A first stock count against the books can start with
        the free <Link href="/templates">stock reconciliation template</Link>.
      </p>
      <p>
        Read the full <Link href="/implementation">implementation approach</Link>, or{" "}
        <Link href="/contact?intent=demo#demo">book a demo</Link> with your first loop in mind.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">How long does ERP implementation take for a small business?</summary>
          <p className="blog-faq__answer">
            It depends on the number of workflows, locations and the state of your data. Planning one loop in about 90
            days is a sensible frame; adding loops one at a time keeps risk low.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Should we run the old and new systems in parallel?</summary>
          <p className="blog-faq__answer">
            Yes, for a short pilot of a few weeks on a small team. Long parallel runs double the work and delay the
            switch.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What data should we migrate first?</summary>
          <p className="blog-faq__answer">
            Only the masters and opening balances the first loop needs, cleaned before import.
          </p>
        </details>
      </div>
    </article>
  );
}
