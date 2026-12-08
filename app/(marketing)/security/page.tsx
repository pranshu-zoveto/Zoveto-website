import type { Metadata } from "next";
import Link from "next/link";
import { canonicalUrl } from "@/lib/site";
import { LegalPageShell } from "@/components/legal/LegalPageShell";

export const metadata: Metadata = {
  title: "Security at Zoveto | Infrastructure, Compliance, Data Protection",
  description:
    "Security at Zoveto: infrastructure safeguards, access controls, data ownership, compliance posture, and responsible disclosure.",
  alternates: { canonical: canonicalUrl("/security") },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Security at Zoveto | Infrastructure, Compliance, Data Protection",
    description:
      "Security, privacy posture, subprocessors, and legal safeguards for teams evaluating Zoveto.",
    url: canonicalUrl("/security"),
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Security at Zoveto | Infrastructure, Compliance, Data Protection",
    description: "Security and compliance details for Zoveto.",
    images: [{ url: "/og/zoveto-og-1200x630.png", width: 1200, height: 630, alt: "Zoveto: one operating system for distributors and manufacturers" }],
  },
};

const SECURITY_SUMMARY = [
  {
    label: "Data residency",
    value: "Primary production customer application data for India deployments is hosted in India-only AWS regions. Some metadata, support, analytics, email, payment, or communication workflows may be processed by approved subprocessors as described in our policies.",
  },
  {
    label: "Transport security",
    value: "TLS is used for client, API, and service endpoint traffic.",
  },
  {
    label: "Backups",
    value: "Managed backup and recovery controls are part of production operations and enterprise order terms.",
  },
  {
    label: "SOC 2 roadmap",
    value: "SOC 2 readiness is on the roadmap; Zoveto does not claim certification before completion.",
  },
  {
    label: "Penetration testing",
    value: "External penetration testing is in progress; summaries may be shared under NDA when available.",
  },
  {
    label: "Security contact",
    value: "security@zoveto.com",
  },
] as const;

export default function SecurityPage() {
  return (
    <LegalPageShell title="Security at Zoveto" lastUpdated="April 2026">
      <section>
        <h2>1. Overview</h2>
        <p>
          Zoveto is built for operational reliability, data security, and system integrity. This trust center summarizes how
          we protect systems, process data, and document legal safeguards in practical terms.
        </p>
        <div className="mt-6 overflow-hidden rounded-lg border border-border">
          {SECURITY_SUMMARY.map((item) => (
            <div
              key={item.label}
              className="border-b border-border px-4 py-3 last:border-b-0 sm:grid sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-4 sm:px-4"
            >
              <div className="text-sm font-semibold text-foreground">{item.label}</div>
              <div className="mt-1 text-sm text-muted sm:mt-0">{item.value}</div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>2. Security controls</h2>
        <ul>
          <li>
            <strong>Infrastructure:</strong> production services run on Amazon Web Services (AWS).
          </li>
          <li>
            <strong>Data residency:</strong> primary production customer application data for India deployments is hosted in
            India-only AWS regions unless a customer separately contracts for another deployment model. Some metadata and
            supporting workflows, including analytics, email, payments, and support operations, may be processed by the
            subprocessors listed on our <Link href="/subprocessors">Subprocessors</Link> page.
          </li>
          <li>
            <strong>In transit:</strong> TLS is used for data exchanged between clients, APIs, and service endpoints.
          </li>
          <li>
            <strong>At rest:</strong> core data stores use encryption-at-rest controls.
          </li>
          <li>
            <strong>Access control:</strong> role-based access controls (RBAC) and least-privilege access practices.
          </li>
          <li>
            <strong>Audit logs:</strong> operational and security events are logged for investigation and reliability.
          </li>
          <li>
            <strong>Role discipline:</strong> user permissions are designed around operational responsibilities so teams can
            separate admin, finance, warehouse, sales, and support actions.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. Data &amp; privacy</h2>
        <ul>
          <li>
            <strong>What we collect:</strong> account, usage, billing, and operational business data required to deliver the
            service.
          </li>
          <li>
            <strong>How we use data:</strong> service delivery, security, support, billing, and platform reliability.
          </li>
          <li>
            <strong>Data ownership:</strong> customer data belongs to the customer; Zoveto processes it to provide the
            contracted service.
          </li>
        </ul>
      </section>

      <section>
        <h2>4. Subprocessors</h2>
        <ul>
          <li>Amazon Web Services (AWS): cloud infrastructure hosting.</li>
          <li>Google (Gmail SMTP): transactional and operational email delivery.</li>
          <li>Google Analytics: website analytics when consent is enabled.</li>
          <li>Google Tag Manager: tag loading when analytics consent is enabled.</li>
          <li>Google Ads: paid search measurement when marketing consent is enabled.</li>
          <li>Microsoft Clarity: session replay and behavioral diagnostics when analytics consent is enabled.</li>
          <li>Razorpay: payment processing and billing transactions.</li>
        </ul>
        <p>
          Full details are maintained on the <Link href="/subprocessors">Subprocessors</Link> page.
        </p>
      </section>

      <section>
        <h2>5. Compliance posture</h2>
        <p>
          Zoveto is built following industry best practices for SaaS security and data protection, including controls aligned
          to the DPDP Act 2023 and IT Act obligations, and GDPR-ready processing standards for international customers.
          SOC 2 readiness is on our compliance roadmap. We do not claim SOC 2 or equivalent certifications unless the audit
          is officially completed and publicly announced.
        </p>
        <p>
          Independent penetration testing is in progress as part of the security programme. Findings are triaged by severity,
          remediated according to risk, and executive summaries may be shared with qualified prospects or customers under NDA
          when available.
        </p>
      </section>

      <section>
        <h2>6. Data ownership and export</h2>
        <p>
          Customer data remains the customer&apos;s data. On eligible plans, customers may request exports of operational data
          in standard machine-readable formats to support migration, analytics, and continuity requirements.
        </p>
      </section>

      <section>
        <h2>7. Backup and continuity posture</h2>
        <p>
          Zoveto designs production systems with managed cloud infrastructure, environment separation, operational monitoring,
          backup controls, and recovery planning appropriate to the customer&apos;s plan and contracted scope. Backup cadence,
          retention, restoration responsibilities, and recovery commitments are confirmed during onboarding or enterprise order
          terms where applicable.
        </p>
      </section>

      <section>
        <h2>8. Service Level Agreement</h2>
        <p>
          Paid production subscriptions may be covered by Zoveto&apos;s Service Level Agreement, including uptime
          commitment, support priorities, response targets, service credit process, monitoring, maintenance terms, and
          exclusions.
        </p>
        <p>
          See the full <Link href="/sla">Service Level Agreement (SLA)</Link>.
        </p>
      </section>

      <section>
        <h2>9. Legal documents</h2>
        <ul>
          <li>
            <Link href="/terms">Terms of Service</Link>
          </li>
          <li>
            <Link href="/privacy">Privacy Policy</Link>
          </li>
          <li>
            <Link href="/dpa">Data Processing Agreement (DPA)</Link>
          </li>
          <li>
            <Link href="/msa">Master Service Agreement (MSA)</Link>
          </li>
          <li>
            <Link href="/sla">Service Level Agreement (SLA)</Link>
          </li>
          <li>
            <Link href="/acceptable-use">Acceptable Use Policy</Link>
          </li>
          <li>
            <Link href="/cookie-policy">Cookie Policy</Link>
          </li>
        </ul>
      </section>

      <section>
        <h2>10. Responsible disclosure</h2>
        <p>
          If you identify a potential vulnerability, report it to{" "}
          <a href="mailto:security@zoveto.com">security@zoveto.com</a> with reproducible details. We review good-faith reports
          and triage based on severity.
        </p>
      </section>
    </LegalPageShell>
  );
}
