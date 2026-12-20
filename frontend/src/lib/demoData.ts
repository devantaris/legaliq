import type {
  AuditLog,
  ChatMessage,
  Citation,
  Clause,
  ClauseDecision,
  CompareResult,
  DefinedTermsSummaryOut,
  DocumentContentOut,
  DocumentOut,
  EntailmentAuditOut,
  KeyTerms,
  LlmInfo,
  Organization,
  OrganizationMember,
  OrgUsage,
  Playbook,
  PlaybookReviewOut,
  PortfolioAnswerOut,
  PortfolioMatrixOut,
  User,
  Workspace,
} from "./types";

const DEMO_FLAG_KEY = "legaliq_demo_mode";

export function isDemoMode(): boolean {
  const env = (import.meta as { env?: Record<string, string> }).env;
  if (env?.VITE_DEMO_MODE === "true") return true;
  if (typeof window !== "undefined") {
    if (localStorage.getItem(DEMO_FLAG_KEY) === "1") return true;
  }
  return false;
}

export function enableDemoMode(): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(DEMO_FLAG_KEY, "1");
  }
}

const NOW = new Date().toISOString();
const daysAgo = (d: number) => new Date(Date.now() - d * 86_400_000).toISOString();

const DEMO_USER_ID = "user-demo-001";
const DEMO_ORG_ID = "org-apex-sovereign";
const DEMO_WS_GENERAL = "ws-general-matters";
const DEMO_WS_APOLLO = "ws-project-apollo";
const DEMO_WS_VENDOR = "ws-vendor-proc";

const DOC_SAAS = "12631c3e-2c72-4a47-a2e5-9fd58ece5188";
const DOC_OUTSOURCE = "2b8a41f0-9043-4d21-b811-7a913e204c11";
const DOC_SUPPLY = "3c91f2a4-5b61-4e92-8023-6d41f8c2a502";
const DOC_LOAN = "4d07b5c8-1a23-4f10-9c44-8e23b7d1f603";
const DOC_NDA = "5e18c6d9-3b34-4a21-ad55-9f34c8e2a704";

let currentUser: User = {
  id: DEMO_USER_ID,
  email: "demo@legaliq.dev",
  created_at: daysAgo(45),
};

const organizations: Organization[] = [
  {
    id: DEMO_ORG_ID,
    name: "Apex Sovereign Legal",
    slug: "apex-sovereign-legal",
    plan_tier: "sovereign_pro",
    role: "owner",
    member_count: 4,
    workspace_count: 3,
    created_at: daysAgo(90),
  },
];

let workspaces: Workspace[] = [
  {
    id: DEMO_WS_GENERAL,
    org_id: DEMO_ORG_ID,
    name: "General Matters",
    description: "Enterprise procurement agreements, SaaS terms, and corporate governance filings.",
    document_count: 5,
    created_at: daysAgo(85),
  },
  {
    id: DEMO_WS_APOLLO,
    org_id: DEMO_ORG_ID,
    name: "Project Apollo M&A",
    description: "Confidential buy-side due diligence data room and disclosure schedules.",
    document_count: 2,
    created_at: daysAgo(30),
  },
  {
    id: DEMO_WS_VENDOR,
    org_id: DEMO_ORG_ID,
    name: "Vendor Procurements",
    description: "Master service agreements, manufacturing supply contracts, and DPAs.",
    document_count: 3,
    created_at: daysAgo(18),
  },
];

let documents: DocumentOut[] = [
  {
    id: DOC_SAAS,
    org_id: DEMO_ORG_ID,
    workspace_id: DEMO_WS_GENERAL,
    filename: "SaaS_Subscription_Agreement.pdf",
    mime: "application/pdf",
    status: "ready",
    page_count: 6,
    size_bytes: 184320,
    error: null,
    has_summary: true,
    has_key_terms: true,
    clause_count: 14,
    chunk_count: 18,
    created_at: daysAgo(2),
  },
  {
    id: DOC_OUTSOURCE,
    org_id: DEMO_ORG_ID,
    workspace_id: DEMO_WS_GENERAL,
    filename: "Enterprise_IT_Outsourcing_MSA.pdf",
    mime: "application/pdf",
    status: "ready",
    page_count: 32,
    size_bytes: 642880,
    error: null,
    has_summary: true,
    has_key_terms: true,
    clause_count: 28,
    chunk_count: 76,
    created_at: daysAgo(5),
  },
  {
    id: DOC_SUPPLY,
    org_id: DEMO_ORG_ID,
    workspace_id: DEMO_WS_VENDOR,
    filename: "Vendor_Supply_Agreement.pdf",
    mime: "application/pdf",
    status: "ready",
    page_count: 14,
    size_bytes: 312400,
    error: null,
    has_summary: true,
    has_key_terms: true,
    clause_count: 19,
    chunk_count: 41,
    created_at: daysAgo(9),
  },
  {
    id: DOC_LOAN,
    org_id: DEMO_ORG_ID,
    workspace_id: DEMO_WS_APOLLO,
    filename: "Term_Loan_Facility_Agreement.pdf",
    mime: "application/pdf",
    status: "ready",
    page_count: 38,
    size_bytes: 894120,
    error: null,
    has_summary: true,
    has_key_terms: true,
    clause_count: 34,
    chunk_count: 92,
    created_at: daysAgo(12),
  },
  {
    id: DOC_NDA,
    org_id: DEMO_ORG_ID,
    workspace_id: DEMO_WS_APOLLO,
    filename: "Mutual_NDA_Project_Apollo.pdf",
    mime: "application/pdf",
    status: "ready",
    page_count: 5,
    size_bytes: 98400,
    error: null,
    has_summary: true,
    has_key_terms: true,
    clause_count: 9,
    chunk_count: 12,
    created_at: daysAgo(16),
  },
];

let members: OrganizationMember[] = [
  {
    id: "mem-1",
    user_id: DEMO_USER_ID,
    email: "counsel@legaliq.ai",
    full_name: "Devansh Kumar",
    role: "owner",
    status: "active",
    joined_at: daysAgo(90),
  },
  {
    id: "mem-2",
    user_id: "user-2",
    email: "maya.sharma@legaliq.ai",
    full_name: "Maya Sharma",
    role: "admin",
    status: "active",
    joined_at: daysAgo(60),
  },
  {
    id: "mem-3",
    user_id: "user-3",
    email: "arjun.mehta@legaliq.ai",
    full_name: "Arjun Mehta",
    role: "counsel",
    status: "active",
    joined_at: daysAgo(32),
  },
  {
    id: "mem-4",
    user_id: "user-4",
    email: "priya.nair@legaliq.ai",
    full_name: "Priya Nair",
    role: "reviewer",
    status: "active",
    joined_at: daysAgo(14),
  },
];

let playbooks: Playbook[] = [
  {
    id: "pb-enterprise-saas-2026",
    org_id: DEMO_ORG_ID,
    name: "Enterprise SaaS Procurement Standard (2026)",
    description:
      "Institutional fallback matrix for inbound SaaS subscriptions, cloud MSAs, and vendor DPAs.",
    is_default: true,
    rule_count: 4,
    created_at: daysAgo(60),
    updated_at: daysAgo(3),
    rules: {
      limitation_of_liability: {
        clause_type: "limitation_of_liability",
        name: "Limitation of Liability",
        preferred_position: "Mutual aggregate liability cap equal to 12 months of fees paid or payable.",
        unacceptable_triggers: ["3 months", "one month", "no liability", "sole remedy"],
        guidance: "Require mutual indirect damages waiver and carve-outs for IP indemnity and confidentiality.",
      },
      renewal: {
        clause_type: "renewal",
        name: "Auto-Renewal & Notice Window",
        preferred_position: "Written notice of non-renewal no more than 30 days prior to expiration.",
        unacceptable_triggers: ["60 days", "90 days", "120 days"],
        guidance: "Flag extended cancellation windows and silent price escalators.",
      },
      indemnification: {
        clause_type: "indemnification",
        name: "Indemnification",
        preferred_position: "Mutual third-party indemnification with vendor IP infringement defense.",
        unacceptable_triggers: ["customer shall indemnify", "solely at customer's expense"],
        guidance: "Ensure vendor assumes defense control and pays resulting damages.",
      },
      governing_law: {
        clause_type: "governing_law",
        name: "Governing Law & Venue",
        preferred_position: "Delaware, New York, or England & Wales with recognized commercial courts.",
        unacceptable_triggers: ["mandatory foreign arbitration"],
        guidance: "Prefer Delaware or New York law for US commercial agreements.",
      },
    },
  },
  {
    id: "pb-ma-diligence",
    org_id: DEMO_ORG_ID,
    name: "M&A Change-of-Control Review",
    description: "Highlights assignment restrictions, consent triggers, and termination rights for acquisitions.",
    is_default: false,
    rule_count: 2,
    created_at: daysAgo(28),
    updated_at: daysAgo(7),
    rules: {
      assignment: {
        clause_type: "assignment",
        name: "Assignment & Change of Control",
        preferred_position: "Permitted assignment in connection with merger or sale of substantially all assets.",
        unacceptable_triggers: ["void without consent", "immediate termination upon change"],
        guidance: "Verify whether closing triggers consent or termination fees.",
      },
      termination: {
        clause_type: "termination",
        name: "Termination Rights",
        preferred_position: "Mutual 30-day cure period for material breach.",
        unacceptable_triggers: ["immediate termination", "without cause"],
        guidance: "Check survival of post-termination transition assistance.",
      },
    },
  },
];

const auditLogs: AuditLog[] = [
  {
    id: "audit-1",
    org_id: DEMO_ORG_ID,
    user_id: DEMO_USER_ID,
    actor_email: "counsel@legaliq.ai",
    action: "document.playbook_review",
    resource_type: "document",
    resource_id: DOC_SAAS,
    details: { playbook: "Enterprise SaaS Procurement Standard (2026)", score: 68 },
    ip_address: "10.0.14.22",
    created_at: daysAgo(0),
  },
  {
    id: "audit-2",
    org_id: DEMO_ORG_ID,
    user_id: "user-3",
    actor_email: "arjun.mehta@legaliq.ai",
    action: "document.export_redline_docx",
    resource_type: "document",
    resource_id: DOC_SAAS,
    details: { format: "docx", tracked_changes: true },
    ip_address: "10.0.14.18",
    created_at: daysAgo(1),
  },
  {
    id: "audit-3",
    org_id: DEMO_ORG_ID,
    user_id: "user-2",
    actor_email: "maya.sharma@legaliq.ai",
    action: "document.upload",
    resource_type: "document",
    resource_id: DOC_OUTSOURCE,
    details: { filename: "Enterprise_IT_Outsourcing_MSA.pdf", pages: 32 },
    ip_address: "10.0.14.09",
    created_at: daysAgo(5),
  },
  {
    id: "audit-4",
    org_id: DEMO_ORG_ID,
    user_id: DEMO_USER_ID,
    actor_email: "counsel@legaliq.ai",
    action: "member.invite",
    resource_type: "member",
    resource_id: "mem-4",
    details: { email: "priya.nair@legaliq.ai", role: "reviewer" },
    ip_address: "10.0.14.22",
    created_at: daysAgo(14),
  },
];

const clauseDecisions: Record<string, Record<string, ClauseDecision>> = {};

function getSampleChunks(doc: DocumentOut): DocumentContentOut {
  return {
    id: doc.id,
    filename: doc.filename,
    page_count: doc.page_count,
    chunks: [
      {
        id: `${doc.id}-ch-1`,
        seq: 0,
        page_start: 1,
        page_end: 1,
        section_path: "1. Preamble & Definitions",
        text: `CLOUDLEDGER SUBSCRIPTION AGREEMENT — MASTER TERMS (Version 4.2, effective 1 June 2026).\n\nThese Master Terms govern subscriptions by businesses to the CloudLedger accounting platform (the "Service") provided by CloudLedger Technologies Inc., 2850 Delancey Street, San Francisco, CA ("Company", "we"). By executing an Order Form or using the Service, the entity you represent ("Customer") accepts these Terms.`,
      },
      {
        id: `${doc.id}-ch-2`,
        seq: 1,
        page_start: 1,
        page_end: 1,
        section_path: "1.1 Subscription and Access",
        text: `1.1 Access Grant. Subject to timely payment of Subscription Fees, Company grants Customer a non-exclusive, non-transferable right to access and use the Service during the Subscription Term for Customer's internal business operations up to the Authorized User seats specified in the Order Form.\n\n1.2 Auto-Renewal. Each Subscription Term renews automatically for successive 12-month periods unless either party delivers written notice of non-renewal at least sixty (60) days prior to the end of the current term.`,
      },
      {
        id: `${doc.id}-ch-3`,
        seq: 2,
        page_start: 2,
        page_end: 2,
        section_path: "4. Limitation of Liability",
        text: `4.1 Consequential Damages Waiver. NEITHER PARTY SHALL BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES.\n\n4.2 Aggregate Liability Cap. COMPANY'S AGGREGATE LIABILITY ARISING OUT OF THIS AGREEMENT SHALL NOT EXCEED THE FEES PAID BY CUSTOMER IN THE THREE (3) MONTHS PRECEDING THE EVENT GIVING RISE TO LIABILITY.`,
      },
      {
        id: `${doc.id}-ch-4`,
        seq: 3,
        page_start: 3,
        page_end: 3,
        section_path: "5. Indemnification",
        text: `5.1 Customer Indemnity. Customer shall defend, indemnify, and hold harmless Company from any third-party claim arising from Customer Data or Customer's violation of applicable law.\n\n5.2 IP Infringement Notice. Company shall promptly notify Customer of any intellectual property claim involving the Service.`,
      },
      {
        id: `${doc.id}-ch-5`,
        seq: 4,
        page_start: 5,
        page_end: 5,
        section_path: "9. Governing Law & Venue",
        text: `9.1 Governing Law. This Agreement is governed by the laws of the State of California, without regard to conflict-of-laws rules. Any dispute arising out of or relating to this Agreement shall be subject to the exclusive jurisdiction of the state and federal courts located in San Francisco County, California.`,
      },
    ],
  };
}

function getSampleDefinedTerms(docId: string): DefinedTermsSummaryOut {
  return {
    document_id: docId,
    total_terms: 4,
    terms: [
      {
        term: "Service",
        definition: "The CloudLedger cloud accounting platform and related documentation made available under an Order Form.",
        page_defined: 1,
        section_defined: "1. Preamble",
        frequency: 11,
        chunk_ids: [`${docId}-ch-1`, `${docId}-ch-2`],
      },
      {
        term: "Company",
        definition: "CloudLedger Technologies Inc., 2850 Delancey Street, San Francisco, CA.",
        page_defined: 1,
        section_defined: "1. Preamble",
        frequency: 8,
        chunk_ids: [`${docId}-ch-1`, `${docId}-ch-3`],
      },
      {
        term: "Customer",
        definition: "The legal entity executing an Order Form or accessing the Service.",
        page_defined: 1,
        section_defined: "1. Preamble",
        frequency: 14,
        chunk_ids: [`${docId}-ch-1`, `${docId}-ch-2`, `${docId}-ch-4`],
      },
      {
        term: "Subscription Term",
        definition: "The initial 12-month subscription period and each successive renewal period specified in the Order Form.",
        page_defined: 1,
        section_defined: "1.2 Auto-Renewal",
        frequency: 5,
        chunk_ids: [`${docId}-ch-2`],
      },
    ],
  };
}

function getSampleClauses(docId: string): Clause[] {
  return [
    {
      id: `${docId}-cl-1`,
      seq: 1,
      clause_type: "renewal",
      title: "1.2 Auto-Renewal",
      page_start: 1,
      page_end: 1,
      section_path: "1.1 Subscription and Access",
      text: "Each Subscription Term renews automatically for successive 12-month periods unless either party delivers written notice of non-renewal at least sixty (60) days prior to the end of the current term.",
    },
    {
      id: `${docId}-cl-2`,
      seq: 2,
      clause_type: "limitation_of_liability",
      title: "4.2 Aggregate Liability Cap (3 Months Fees)",
      page_start: 2,
      page_end: 2,
      section_path: "4. Limitation of Liability",
      text: "COMPANY'S AGGREGATE LIABILITY ARISING OUT OF THIS AGREEMENT SHALL NOT EXCEED THE FEES PAID BY CUSTOMER IN THE THREE (3) MONTHS PRECEDING THE EVENT GIVING RISE TO LIABILITY.",
    },
    {
      id: `${docId}-cl-3`,
      seq: 3,
      clause_type: "indemnification",
      title: "5.1 Customer Indemnity",
      page_start: 3,
      page_end: 3,
      section_path: "5. Indemnification",
      text: "Customer shall defend, indemnify, and hold harmless Company from any third-party claim arising from Customer Data or Customer's violation of applicable law.",
    },
    {
      id: `${docId}-cl-4`,
      seq: 4,
      clause_type: "governing_law",
      title: "9.1 Governing Law & Venue",
      page_start: 5,
      page_end: 5,
      section_path: "9. Governing Law & Venue",
      text: "This Agreement is governed by the laws of the State of California, with exclusive jurisdiction in the state and federal courts located in San Francisco County, California.",
    },
  ];
}

function getSampleKeyTerms(doc: DocumentOut): KeyTerms {
  const isOutsource = doc.id === DOC_OUTSOURCE;
  const isSupply = doc.id === DOC_SUPPLY;
  const isLoan = doc.id === DOC_LOAN;
  return {
    agreement_type: isOutsource
      ? "Enterprise IT Outsourcing MSA"
      : isSupply
        ? "Manufacturing Supply Agreement"
        : isLoan
          ? "Senior Term Loan Facility"
          : "SaaS Subscription MSA",
    parties: [
      {
        name: isOutsource
          ? "Meridian Cloud Systems Inc."
          : isSupply
            ? "Kestrel Precision Hardware Ltd."
            : isLoan
              ? "First Atlantic Bank N.A."
              : "CloudLedger Technologies Inc.",
        role: "Vendor / Counterparty",
      },
      { name: "Apex Sovereign Legal Holdings", role: "Customer" },
    ],
    effective_date: isOutsource ? "2026-08-15" : isSupply ? "2026-07-01" : isLoan ? "2026-05-20" : "2026-06-01",
    term: "12 months (auto-renewing)",
    governing_law: isOutsource || isLoan ? "New York" : isSupply ? "Delaware" : "California (San Francisco County)",
    payment_terms: isOutsource ? "Monthly milestone, Net 30" : isSupply ? "Net 15 (1.5% late fee)" : isLoan ? "Quarterly SOFR + 275 bps" : "Annual upfront, Net 30",
    termination: "Material breach with 30-day written cure period.",
    renewal: "Auto-renews for 12-month periods unless 60 days' prior written notice is given.",
    confidentiality: "Mutual confidentiality obligations surviving 3 years post-termination.",
    indemnification: "Customer indemnifies Company for Customer Data; reciprocal vendor IP indemnity missing.",
    dispute_resolution: "Exclusive venue in state and federal courts of San Francisco County, CA.",
    obligations: [
      "Maintain Authorized User seat counts within Order Form limits.",
      "Deliver non-renewal notice at least 60 days prior to expiration.",
      "Pay annual subscription invoices within 30 calendar days.",
    ],
    special_notes: [
      "Liability cap is asymmetric and capped at 3 months trailing fees (below 12-month institutional standard).",
      "Demo Mode: displaying pre-indexed contract analysis for preview.",
    ],
  };
}

function getSamplePlaybookReview(docId: string, playbookId?: string): PlaybookReviewOut {
  const pb = playbooks.find((p) => p.id === playbookId) || playbooks[0];
  const docDecisions = clauseDecisions[docId] || {};
  const findings = [
    {
      clause_id: `${docId}-cl-2`,
      clause_type: "limitation_of_liability",
      title: "4.2 Aggregate Liability Cap (3 Months Fees)",
      risk_level: "RED" as const,
      score: 25,
      page_start: 2,
      section_path: "4. Limitation of Liability",
      clause_text:
        "COMPANY'S AGGREGATE LIABILITY ARISING OUT OF THIS AGREEMENT SHALL NOT EXCEED THE FEES PAID BY CUSTOMER IN THE THREE (3) MONTHS PRECEDING THE EVENT GIVING RISE TO LIABILITY.",
      standard_rule: "Mutual aggregate liability cap equal to 12 months of fees paid or payable.",
      deviation_reason: "Capped at 3 months trailing fees (4x below institutional baseline) and drafted one-sidedly.",
      action_required: "Expand cap to mutual 12 months trailing fees and carve out IP indemnity & confidentiality.",
      fallbacks: {
        conservative: "Each party's aggregate liability shall not exceed twelve (12) months of fees paid or payable prior to the claim.",
        compromise: "Each party's aggregate liability shall not exceed the greater of $250,000 or twelve (12) months of fees paid.",
        aggressive: "Mutual cap of 24 months of fees with super-cap of 3x fees for data security breaches.",
      },
      decision: docDecisions["limitation_of_liability"]?.decision || "pending",
      decision_notes: docDecisions["limitation_of_liability"]?.notes ?? null,
    },
    {
      clause_id: `${docId}-cl-1`,
      clause_type: "renewal",
      title: "1.2 Auto-Renewal Notice Window (60 Days)",
      risk_level: "AMBER" as const,
      score: 62,
      page_start: 1,
      section_path: "1.1 Subscription and Access",
      clause_text:
        "Each Subscription Term renews automatically for successive 12-month periods unless either party delivers written notice of non-renewal at least sixty (60) days prior to the end of the current term.",
      standard_rule: "Non-renewal notice window of 30 days or less.",
      deviation_reason: "60-day notice window exceeds the 30-day procurement policy threshold.",
      action_required: "Shorten non-renewal notice to 30 days or require vendor reminder email 45 days prior.",
      fallbacks: {
        conservative: "Either party may opt out of renewal with at least thirty (30) days' written notice.",
        compromise: "45-day notice window contingent on written renewal reminder sent 60 days prior.",
        aggressive: "No automatic renewal; renewal requires a mutually executed Order Form.",
      },
      decision: docDecisions["renewal"]?.decision || "pending",
      decision_notes: docDecisions["renewal"]?.notes ?? null,
    },
    {
      clause_id: `${docId}-cl-3`,
      clause_type: "indemnification",
      title: "5.1 Indemnification Scope",
      risk_level: "GREEN" as const,
      score: 88,
      page_start: 3,
      section_path: "5. Indemnification",
      clause_text:
        "Customer shall defend, indemnify, and hold harmless Company from any third-party claim arising from Customer Data or Customer's violation of applicable law.",
      standard_rule: "Mutual third-party defense obligations with vendor IP indemnity.",
      deviation_reason: "Standard baseline satisfied; consider adding explicit vendor IP defense language.",
      action_required: "Optional enhancement: confirm vendor IP defense control.",
      fallbacks: {
        conservative: "Add mutual vendor defense for third-party IP infringement claims.",
        compromise: "Maintain existing clause with notice and cooperation requirements.",
        aggressive: "Unlimited vendor IP and data-breach indemnification.",
      },
      decision: docDecisions["indemnification"]?.decision || "accepted",
      decision_notes: docDecisions["indemnification"]?.notes ?? null,
    },
    {
      clause_id: `${docId}-cl-4`,
      clause_type: "governing_law",
      title: "9.1 Governing Law & Venue",
      risk_level: "GREEN" as const,
      score: 96,
      page_start: 5,
      section_path: "9. Governing Law & Venue",
      clause_text:
        "This Agreement is governed by the laws of the State of California with exclusive venue in state and federal courts located in San Francisco County, California.",
      standard_rule: "Recognized commercial jurisdiction (Delaware, New York, or California).",
      deviation_reason: "Aligned with institutional acceptable jurisdictions.",
      action_required: "No action required.",
      fallbacks: {
        conservative: "Retain California law and San Francisco County venue.",
        compromise: "Switch to Delaware law with federal courts in Wilmington.",
        aggressive: "Switch to New York law with AAA commercial arbitration.",
      },
      decision: docDecisions["governing_law"]?.decision || "accepted",
      decision_notes: docDecisions["governing_law"]?.notes ?? null,
    },
  ];

  return {
    document_id: docId,
    playbook_id: pb.id,
    playbook_name: pb.name,
    compliance_score: 68,
    overall_risk: "Moderate Risk",
    summary:
      "1 severe liability cap deviation (3-month cap vs. 12-month standard), 1 notice-window warning (60-day auto-renewal), and 2 compliant provisions.",
    red_count: 1,
    amber_count: 1,
    green_count: 2,
    total_evaluated: findings.length,
    findings,
  };
}

function getDemoCitations(doc: DocumentOut): Citation[] {
  return [
    {
      n: 1,
      chunk_id: `${doc.id}-ch-3`,
      document_id: doc.id,
      filename: doc.filename,
      page: 2,
      section_path: "4. Limitation of Liability",
      quote:
        "COMPANY'S AGGREGATE LIABILITY ARISING OUT OF THIS AGREEMENT SHALL NOT EXCEED THE FEES PAID BY CUSTOMER IN THE THREE (3) MONTHS PRECEDING THE EVENT GIVING RISE TO LIABILITY.",
    },
    {
      n: 2,
      chunk_id: `${doc.id}-ch-2`,
      document_id: doc.id,
      filename: doc.filename,
      page: 1,
      section_path: "1.2 Auto-Renewal",
      quote:
        "Each Subscription Term renews automatically for successive 12-month periods unless either party delivers written notice of non-renewal at least sixty (60) days prior to the end of the current term.",
    },
    {
      n: 3,
      chunk_id: `${doc.id}-ch-5`,
      document_id: doc.id,
      filename: doc.filename,
      page: 5,
      section_path: "9. Governing Law & Venue",
      quote:
        "This Agreement is governed by the laws of the State of California... exclusive jurisdiction of the state and federal courts located in San Francisco County, California.",
    },
  ];
}

const chatHistoryByDoc: Record<string, ChatMessage[]> = {};

function getDocChatHistory(doc: DocumentOut): ChatMessage[] {
  if (!chatHistoryByDoc[doc.id]) {
    const citations = getDemoCitations(doc);
    chatHistoryByDoc[doc.id] = [
      {
        id: `${doc.id}-msg-1`,
        role: "user",
        content: "What is the vendor's liability cap, renewal notice window, and governing law?",
        citations: null,
        created_at: daysAgo(0),
      },
      {
        id: `${doc.id}-msg-2`,
        role: "assistant",
        content:
          "**Liability Cap:** Company's aggregate liability is capped at **3 months of fees paid** preceding the claim [1].\n\n**Renewal Notice Window:** The Subscription Term renews automatically for 12-month periods unless written non-renewal notice is delivered at least **60 days** before expiration [2].\n\n**Governing Law & Venue:** Governed by **California law** with exclusive venue in state and federal courts in **San Francisco County** [3].",
        citations,
        created_at: daysAgo(0),
      },
    ];
  }
  return chatHistoryByDoc[doc.id];
}

function getSampleSummary(doc: DocumentOut): string {
  return `### Executive Brief — ${doc.filename}\n\n- **Contract Type:** Commercial SaaS Subscription / Master Services Agreement\n- **Overall Compliance:** **68/100 (Moderate Risk)** against *Enterprise SaaS Procurement Standard (2026)*\n- **Key Risk Highlight:** Section 4.2 caps Company liability at **3 months of trailing fees**, which is 4× below the 12-month institutional baseline.\n- **Operational Action:** Calendar a renewal alert at least **60 days** prior to term end (Section 1.2) or negotiate down to 30 days.\n- **Jurisdiction:** California law with exclusive venue in San Francisco County (Section 9.1).`;
}

function getSamplePortfolio(): PortfolioMatrixOut {
  return {
    total_documents: documents.length,
    documents: documents.map((d) => {
      const kt = getSampleKeyTerms(d);
      return {
        id: d.id,
        filename: d.filename,
        status: d.status,
        created_at: d.created_at,
        page_count: d.page_count,
        agreement_type: kt.agreement_type,
        parties: kt.parties.map((p) => p.name),
        effective_date: kt.effective_date,
        governing_law: kt.governing_law,
        payment_terms: kt.payment_terms,
        liability_cap:
          d.id === DOC_SAAS
            ? "3 Months Trailing Fees"
            : d.id === DOC_OUTSOURCE
              ? "12 Months Fees ($1.2M)"
              : d.id === DOC_SUPPLY
                ? "Unit Purchase Price"
                : d.id === DOC_LOAN
                  ? "Principal + Accrued Interest"
                  : "Uncapped (Mutual NDA)",
        compliance_score: d.id === DOC_SAAS ? 68 : d.id === DOC_OUTSOURCE ? 86 : 91,
        overall_risk: d.id === DOC_SAAS ? "Moderate Risk" : "Low Risk",
      };
    }),
  };
}

function getUsage(): OrgUsage {
  const pages = documents.reduce((acc, d) => acc + (d.page_count ?? 0), 0);
  const storage = documents.reduce((acc, d) => acc + d.size_bytes, 0);
  return {
    plan_tier: "sovereign_pro",
    plan_display: "Sovereign Pro (Demo Preview)",
    status_label: "Interactive Frontend Demo",
    members_count: members.length,
    workspaces_count: workspaces.length,
    documents_count: documents.length,
    pages_processed: pages,
    storage_bytes: storage,
    sovereign_inference: true,
    features: [
      "Dual-Pane Legal Workstation & Synchronized Citations",
      "Institutional Playbook Builder & Risk Grading",
      "Zero-Hallucination Entailment Guard Certificate",
      "Contract Vault Portfolio Due Diligence Matrix",
      "SOC 2-Ready Compliance Audit Trail",
    ],
  };
}

function getLlmInfo(): LlmInfo {
  return {
    provider: "demo-preview",
    llm_model: "llama3.1:8b (Simulated)",
    embed_model: "bge-m3 (Simulated)",
    embedding_dim: 1024,
    available: true,
    error: null,
  };
}

export async function mockRequest<T>(path: string, options: RequestInit = {}): Promise<T> {
  const method = (options.method || "GET").toUpperCase();
  const [rawPath, queryStr] = path.split("?");
  const params = new URLSearchParams(queryStr || "");
  const body =
    typeof options.body === "string" && options.body
      ? (JSON.parse(options.body) as Record<string, any>)
      : {};

  // Small realistic latency
  await new Promise((r) => setTimeout(r, 80));

  // --- Auth ---
  if (rawPath === "/auth/login" || rawPath === "/auth/register") {
    const email = (body.email as string) || "demo@legaliq.dev";
    currentUser = {
      id: DEMO_USER_ID,
      email,
      created_at: daysAgo(45),
    };
    enableDemoMode();
    return {
      access_token: "demo-access-token",
      refresh_token: "demo-refresh-token",
    } as T;
  }

  if (rawPath === "/auth/refresh") {
    return {
      access_token: "demo-access-token",
      refresh_token: "demo-refresh-token",
    } as T;
  }

  if (rawPath === "/auth/me") {
    return currentUser as T;
  }

  // --- Settings / LLM ---
  if (rawPath === "/settings/llm") {
    return getLlmInfo() as T;
  }

  // --- Organizations & Workspaces ---
  if (rawPath === "/organizations" && method === "GET") {
    return organizations as T;
  }
  if (rawPath === "/organizations" && method === "POST") {
    const org: Organization = {
      id: `org-${Date.now()}`,
      name: String(body.name || "New Legal Organization"),
      slug: String(body.name || "new-org").toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      plan_tier: "sovereign_pro",
      role: "owner",
      member_count: 1,
      workspace_count: 1,
      created_at: NOW,
    };
    organizations.push(org);
    return org as T;
  }

  const wsListMatch = rawPath.match(/^\/organizations\/([^/]+)\/workspaces$/);
  if (wsListMatch && method === "GET") {
    return workspaces as T;
  }
  if (wsListMatch && method === "POST") {
    const ws: Workspace = {
      id: `ws-${Date.now()}`,
      org_id: wsListMatch[1],
      name: String(body.name || "New Matter"),
      description: body.description ? String(body.description) : null,
      document_count: 0,
      created_at: NOW,
    };
    workspaces = [ws, ...workspaces];
    return ws as T;
  }
  const wsDelMatch = rawPath.match(/^\/organizations\/[^/]+\/workspaces\/([^/]+)$/);
  if (wsDelMatch && method === "DELETE") {
    workspaces = workspaces.filter((w) => w.id !== wsDelMatch[1]);
    return undefined as T;
  }

  if (/^\/organizations\/[^/]+\/usage$/.test(rawPath)) {
    return getUsage() as T;
  }

  if (/^\/organizations\/[^/]+\/audit-logs$/.test(rawPath)) {
    return auditLogs as T;
  }

  const membersMatch = rawPath.match(/^\/organizations\/[^/]+\/members$/);
  if (membersMatch && method === "GET") {
    return members as T;
  }
  if (membersMatch && method === "POST") {
    const mem: OrganizationMember = {
      id: `mem-${Date.now()}`,
      user_id: `user-${Date.now()}`,
      email: String(body.email || "associate@legaliq.ai"),
      full_name: body.full_name ? String(body.full_name) : null,
      role: body.role || "reviewer",
      status: "invited",
      joined_at: NOW,
    };
    members = [...members, mem];
    return mem as T;
  }
  const memberItemMatch = rawPath.match(/^\/organizations\/[^/]+\/members\/([^/]+)$/);
  if (memberItemMatch && (method === "PATCH" || method === "PUT")) {
    const target = members.find((m) => m.user_id === memberItemMatch[1] || m.id === memberItemMatch[1]);
    if (target) {
      if (body.role) target.role = body.role;
      if (body.status) target.status = body.status;
    }
    return (target || members[0]) as T;
  }
  if (memberItemMatch && method === "DELETE") {
    members = members.filter((m) => m.user_id !== memberItemMatch[1] && m.id !== memberItemMatch[1]);
    return undefined as T;
  }

  // --- Documents ---
  if (rawPath === "/documents" && method === "GET") {
    return documents as T;
  }
  const docMatch = rawPath.match(/^\/documents\/([^/]+)$/);
  if (docMatch && method === "GET") {
    const doc = documents.find((d) => d.id === docMatch[1]) || documents[0];
    return doc as T;
  }
  if (docMatch && method === "DELETE") {
    documents = documents.filter((d) => d.id !== docMatch[1]);
    return undefined as T;
  }
  const docSubMatch = rawPath.match(/^\/documents\/([^/]+)\/(.+)$/);
  if (docSubMatch) {
    const docId = docSubMatch[1];
    const sub = docSubMatch[2];
    const doc = documents.find((d) => d.id === docId) || documents[0];
    if (sub === "progress") return { progress_pct: 100, step: "Ready" } as T;
    if (sub === "content") return getSampleChunks(doc) as T;
    if (sub === "defined-terms") return getSampleDefinedTerms(doc.id) as T;
    if (sub === "clauses") return getSampleClauses(doc.id) as T;
    if (sub === "summary") return { summary_md: getSampleSummary(doc) } as T;
    if (sub === "key-terms") return { data: getSampleKeyTerms(doc) } as T;
    if (sub === "messages") return getDocChatHistory(doc) as T;
  }

  // --- Playbooks ---
  if (rawPath === "/playbooks" && method === "GET") {
    return playbooks as T;
  }
  if (rawPath === "/playbooks" && method === "POST") {
    const pb: Playbook = {
      id: `pb-${Date.now()}`,
      org_id: DEMO_ORG_ID,
      name: String(body.name || "Custom Playbook"),
      description: body.description ? String(body.description) : null,
      is_default: Boolean(body.is_default),
      rules: body.rules || {},
      rule_count: Object.keys(body.rules || {}).length,
      created_at: NOW,
      updated_at: NOW,
    };
    playbooks = [pb, ...playbooks];
    return pb as T;
  }
  const pbReviewMatch = rawPath.match(/^\/playbooks\/documents\/([^/]+)\/review$/);
  if (pbReviewMatch) {
    return getSamplePlaybookReview(pbReviewMatch[1], params.get("playbook_id") || undefined) as T;
  }
  const pbDecisionMatch = rawPath.match(/^\/playbooks\/documents\/([^/]+)\/decisions$/);
  if (pbDecisionMatch && method === "POST") {
    const docId = pbDecisionMatch[1];
    const clauseType = String(body.clause_type || "limitation_of_liability");
    const rec: ClauseDecision = {
      id: `dec-${Date.now()}`,
      document_id: docId,
      clause_type: clauseType,
      decision: body.decision || "accepted",
      notes: body.notes ?? null,
      decided_by_user_id: DEMO_USER_ID,
      updated_at: NOW,
    };
    clauseDecisions[docId] = clauseDecisions[docId] || {};
    clauseDecisions[docId][clauseType] = rec;
    return rec as T;
  }
  const pbItemMatch = rawPath.match(/^\/playbooks\/([^/]+)$/);
  if (pbItemMatch && (method === "PUT" || method === "PATCH")) {
    const target = playbooks.find((p) => p.id === pbItemMatch[1]);
    if (target) {
      if (body.name !== undefined) target.name = body.name;
      if (body.description !== undefined) target.description = body.description;
      if (body.is_default !== undefined) target.is_default = body.is_default;
      if (body.rules !== undefined) {
        target.rules = body.rules;
        target.rule_count = Object.keys(body.rules).length;
      }
      target.updated_at = NOW;
    }
    return (target || playbooks[0]) as T;
  }
  if (pbItemMatch && method === "DELETE") {
    playbooks = playbooks.filter((p) => p.id !== pbItemMatch[1]);
    return undefined as T;
  }

  // --- Entailment Audit ---
  if (rawPath === "/chat/audit") {
    const result: EntailmentAuditOut = {
      fidelity_score: 98,
      audit_passed: true,
      status_label: "100% Citation Grounded",
      verified_count: 3,
      total_count: 3,
      sentence_audits: [
        {
          sentence_index: 0,
          sentence_text: "Company's aggregate liability is capped at 3 months of fees paid preceding the claim.",
          status: "VERIFIED",
          entailment_score: 98,
          best_matching_citation: 1,
          supporting_quote:
            "COMPANY'S AGGREGATE LIABILITY ARISING OUT OF THIS AGREEMENT SHALL NOT EXCEED THE FEES PAID BY CUSTOMER IN THE THREE (3) MONTHS PRECEDING THE EVENT GIVING RISE TO LIABILITY.",
        },
        {
          sentence_index: 1,
          sentence_text: "The Subscription Term renews automatically for 12-month periods unless written non-renewal notice is delivered at least 60 days before expiration.",
          status: "VERIFIED",
          entailment_score: 97,
          best_matching_citation: 2,
          supporting_quote:
            "Each Subscription Term renews automatically for successive 12-month periods unless either party delivers written notice of non-renewal at least sixty (60) days prior to the end of the current term.",
        },
        {
          sentence_index: 2,
          sentence_text: "Governed by California law with exclusive venue in state and federal courts in San Francisco County.",
          status: "VERIFIED",
          entailment_score: 99,
          best_matching_citation: 3,
          supporting_quote:
            "This Agreement is governed by the laws of the State of California... exclusive jurisdiction of the state and federal courts located in San Francisco County, California.",
        },
      ],
    };
    return result as T;
  }

  // --- Portfolio ---
  if (rawPath === "/portfolio/matrix") {
    return getSamplePortfolio() as T;
  }
  if (rawPath === "/portfolio/query") {
    const q = String(body.question || "Compare liability caps across contracts");
    const res: PortfolioAnswerOut = {
      answer: `**Cross-Repository Analysis** for *"${q}"*:\n\n- **SaaS_Subscription_Agreement.pdf** caps liability at **3 months of trailing fees** (California law) [1].\n- **Enterprise_IT_Outsourcing_MSA.pdf** provides a mutual **12-month fee cap** ($1.2M floor, New York law) [2].\n- **Vendor_Supply_Agreement.pdf** ties liability to **unit purchase price** with Net 15 payment terms (Delaware law) [3].\n\n*Recommendation:* Escalate the SaaS agreement cap to match your 12-month institutional playbook baseline.`,
      citations: [
        {
          n: 1,
          chunk_id: `${DOC_SAAS}-ch-3`,
          document_id: DOC_SAAS,
          filename: "SaaS_Subscription_Agreement.pdf",
          page: 2,
          section_path: "4. Limitation of Liability",
          quote: "Fees paid by Customer in the three (3) months preceding the event giving rise to liability.",
        },
        {
          n: 2,
          chunk_id: `${DOC_OUTSOURCE}-ch-3`,
          document_id: DOC_OUTSOURCE,
          filename: "Enterprise_IT_Outsourcing_MSA.pdf",
          page: 14,
          section_path: "11. Limitation of Liability",
          quote: "Mutual aggregate liability cap equal to twelve (12) months of fees paid ($1,200,000 floor).",
        },
        {
          n: 3,
          chunk_id: `${DOC_SUPPLY}-ch-2`,
          document_id: DOC_SUPPLY,
          filename: "Vendor_Supply_Agreement.pdf",
          page: 6,
          section_path: "8. Warranties & Caps",
          quote: "Liability limited to the unit purchase price of the affected goods delivered.",
        },
      ],
      documents_referenced: [
        "SaaS_Subscription_Agreement.pdf",
        "Enterprise_IT_Outsourcing_MSA.pdf",
        "Vendor_Supply_Agreement.pdf",
      ],
    };
    return res as T;
  }

  // --- Compare ---
  if (rawPath === "/compare") {
    const docA = documents.find((d) => d.id === body.document_a_id) || documents[0];
    const docB = documents.find((d) => d.id === body.document_b_id) || documents[1] || documents[0];
    const result: CompareResult = {
      document_a: { id: docA.id, filename: docA.filename },
      document_b: { id: docB.id, filename: docB.filename },
      counts: { modified: 2, added: 1, removed: 0, unchanged: 9 },
      summary: "Identified 2 material modifications (liability cap & renewal notice) and 1 newly added IP indemnity clause.",
      items: [
        {
          status: "modified",
          change_level: "high",
          change_summary: "Liability cap changed from 3 months trailing fees to mutual 12 months fees.",
          similarity: 0.64,
          a: {
            id: `${docA.id}-cl-2`,
            clause_type: "limitation_of_liability",
            title: "4.2 Aggregate Liability Cap",
            page_start: 2,
            page_end: 2,
            section_path: "4. Limitation of Liability",
            text: "Company's aggregate liability shall not exceed 3 months of fees paid.",
          },
          b: {
            id: `${docB.id}-cl-2`,
            clause_type: "limitation_of_liability",
            title: "11.1 Mutual Liability Cap",
            page_start: 14,
            page_end: 14,
            section_path: "11. Limitation of Liability",
            text: "Each party's aggregate liability shall not exceed 12 months of fees paid or payable.",
          },
        },
        {
          status: "added",
          change_level: "medium",
          change_summary: "Added mutual IP infringement defense and indemnification obligation.",
          a: null,
          b: {
            id: `${docB.id}-cl-5`,
            clause_type: "indemnification",
            title: "12.2 Vendor IP Indemnity",
            page_start: 16,
            page_end: 16,
            section_path: "12. Indemnification",
            text: "Vendor shall defend Customer against third-party intellectual property infringement claims.",
          },
        },
      ],
    };
    return result as T;
  }

  return {} as T;
}

export async function mockUploadDocument(
  file: File,
  onProgress?: (pct: number) => void,
): Promise<DocumentOut> {
  for (const pct of [25, 55, 85, 100]) {
    await new Promise((r) => setTimeout(r, 120));
    onProgress?.(pct);
  }
  const newDoc: DocumentOut = {
    id: `doc-${Date.now()}`,
    org_id: DEMO_ORG_ID,
    workspace_id: DEMO_WS_GENERAL,
    filename: file.name,
    mime: file.type || "application/pdf",
    status: "ready",
    page_count: 6,
    size_bytes: file.size || 128000,
    error: null,
    has_summary: true,
    has_key_terms: true,
    clause_count: 10,
    chunk_count: 14,
    created_at: new Date().toISOString(),
  };
  documents = [newDoc, ...documents];
  return newDoc;
}

export async function* mockStreamSSE<T>(path: string, body: unknown): AsyncGenerator<T> {
  const docIdMatch = path.match(/^\/documents\/([^/]+)\//);
  const doc = documents.find((d) => d.id === docIdMatch?.[1]) || documents[0];
  const citations = getDemoCitations(doc);
  const q = ((body as { question?: string })?.question || "").trim();

  yield { type: "citations", citations } as T;

  const answer =
    `**Simulated Demo Response** (grounded in *${doc.filename}*)\n\n` +
    (q ? `Regarding *"${q}"*:\n\n` : "") +
    `1. **Liability Cap:** Capped at **3 months of trailing fees** preceding the claim [1].\n` +
    `2. **Auto-Renewal:** Renews for 12-month periods unless written notice is given **60 days** in advance [2].\n` +
    `3. **Governing Law:** **California law** with exclusive venue in San Francisco County [3].\n\n` +
    `*Click **Audit Entailment** below to inspect the sentence-level NLI verification certificate.*`;

  const chunks = answer.match(/.{1,14}/gs) || [answer];
  for (const text of chunks) {
    await new Promise((r) => setTimeout(r, 18));
    yield { type: "delta", text } as T;
  }
}
