// /app/blog/_posts/cosmetic-formulation-management.tsx

import React from "react";
import Link from "next/link";

export default function CosmeticFormulationManagement() {
  return (
    <article className="blog-prose">
      <p className="blog-lead">
        <strong>
          Cosmetic formulation management means keeping one approved version of every formula, with
          each ingredient&apos;s cost, unit and density on it, and making sure samples, orders and
          production read only that approved version.
        </strong>{" "}
        When it works, a batch costs what the quote said it would. When it doesn&apos;t, the chemist,
        the planner and the accountant each have a different formula open.
      </p>

      <hr className="blog-rule" />

      <h2>Why formulas drift</h2>
      <p>
        Most small and mid-size cosmetic plants start with a spreadsheet per formula. That is fine for
        the first ten products. Then three things happen:
      </p>
      <ul>
        <li>
          <strong>Trials multiply.</strong> A brand asks for a lighter texture, so the chemist saves
          &quot;Face cream v3 final (2)&quot;. Production may now pick the wrong file.
        </li>
        <li>
          <strong>Costs go stale.</strong> The ingredient prices in the sheet are from the last time
          someone updated them, not what the purchase team paid last week.
        </li>
        <li>
          <strong>Units don&apos;t match.</strong> The formula is written in percentages by weight, but
          some ingredients are bought by volume. Without density, the litres-to-kilograms conversion
          is guesswork, and so is the batch cost.
        </li>
      </ul>
      <p>
        The result is familiar: the quote is built on one version, the batch on another, and the
        margin is discovered only after the goods ship.
      </p>

      <h2>What a good formula record holds</h2>
      <p>Whatever tool you use, every formula record should carry:</p>
      <div className="blog-table-wrapper">
        <table className="blog-table">
          <thead>
            <tr>
              <th>Field</th>
              <th>Why it matters</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ingredient list with percentage or quantity</td>
              <td>The recipe itself</td>
            </tr>
            <tr>
              <td>Unit for each ingredient (kg, g, L, mL)</td>
              <td>So purchase and production read the same quantities</td>
            </tr>
            <tr>
              <td>Density for ingredients bought by volume</td>
              <td>Converts litres to kilograms for costing and issue</td>
            </tr>
            <tr>
              <td>Current cost per unit</td>
              <td>So the batch cost reflects today&apos;s prices</td>
            </tr>
            <tr>
              <td>Version and status (trial, approved, retired)</td>
              <td>So only one version is &quot;the&quot; formula</td>
            </tr>
            <tr>
              <td>Who approved it, and when</td>
              <td>So there is an owner when a batch is questioned</td>
            </tr>
            <tr>
              <td>Linked samples and stability studies</td>
              <td>So anyone can see what was tested on this version</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>How to cost a batch before you quote</h2>
      <p>The arithmetic is simple once the record is right:</p>
      <ol>
        <li>Take the batch size, for example 200 kg of cream.</li>
        <li>For each ingredient, multiply its percentage by the batch size to get its quantity.</li>
        <li>Convert any volume-priced ingredient to weight using its density.</li>
        <li>Multiply each quantity by its current cost and add them up.</li>
        <li>
          Add packaging from the packaging bill of materials (bottle, cap, carton, label) for the
          number of units the batch fills.
        </li>
        <li>Add your conversion cost and margin.</li>
      </ol>
      <p>
        The step most teams skip is step 3, and it is where errors hide. An ingredient priced per
        litre but entered as if it were per kilogram quietly shifts the batch cost by the difference
        in density.
      </p>

      <h2>Five rules that stop formula mistakes</h2>
      <ol>
        <li>
          <strong>One approved version at a time.</strong> Older versions stay for history, marked
          retired.
        </li>
        <li>
          <strong>Reuse only approved formulas.</strong> A new sample or order should start from an
          approved formula, never from a trial.
        </li>
        <li>
          <strong>Change means a new version.</strong> Even a small change to a preservative
          percentage gets a new version and a new approval.
        </li>
        <li>
          <strong>Link tests to the version.</strong> A stability study belongs to the exact version it
          tested.
        </li>
        <li>
          <strong>Costs come from purchase, not memory.</strong> Ingredient cost should update from
          what you actually paid.
        </li>
      </ol>

      <hr className="blog-rule" />

      <h2>How Zoveto handles formulation</h2>
      <p>
        Zoveto keeps an ingredient master with unit, cost and density, and a formula master where
        reuse paths for samples and orders read only approved formulas. Stability studies are linked
        to the formula under test, and artwork moves through a maker-checker step before production.
        Because the formula sits on the same record as the order, packaging BOM, production and GST
        invoice, the cost you quote is built from the approved formula rather than a post-batch
        estimate. Zoveto does not include regulatory dossier templates out of the box; it keeps the
        records that regulatory work draws on.
      </p>
      <p>
        See how this fits a whole plant on the{" "}
        <Link href="/industries/cosmetics-fmcg">cosmetics and FMCG page</Link>, or how approved
        formulas feed planning in <Link href="/ppic-software">Zoveto PPIC</Link>.
      </p>

      <h2>Frequently asked questions</h2>
      <div className="blog-faq">
        <details className="blog-faq__item">
          <summary className="blog-faq__question">What is cosmetic formulation software?</summary>
          <p className="blog-faq__answer">
            Software that stores formulas as structured records (ingredients, quantities, units, costs
            and versions) instead of separate spreadsheets, so production and costing use the approved
            version.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Why does density matter in cosmetic costing?</summary>
          <p className="blog-faq__answer">
            Many liquids are bought by volume but formulas are written by weight. Density converts one
            to the other; without it, quantities and costs are wrong.
          </p>
        </details>
        <details className="blog-faq__item">
          <summary className="blog-faq__question">Should every formula change create a new version?</summary>
          <p className="blog-faq__answer">
            Yes. Even small changes can affect stability and labelling, so each change should be
            approved and traceable.
          </p>
        </details>
      </div>
    </article>
  );
}
