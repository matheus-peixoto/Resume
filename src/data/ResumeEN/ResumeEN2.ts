import type { BulletList, Resume } from "@/types/resume";
import { RESUMEEN1 } from "./ResumeEN1";

const [novibet, megaMamute, techEleven] = RESUMEEN1.jobs;

export const NOVIBET_ACHIEVEMENTS: BulletList[] = [
    {
        name: "Distributed statistics processing",
        children: [
            "Owned the move from a single continuous worker to hourly Quartz.NET batches. Used conditional MongoDB updates to let Kubernetes pods claim work concurrently.",
            "Made interrupted work recoverable with expiring leases and checked claim ownership before writing results. Added end-of-day reconciliation to revisit outstanding statistics.",
        ].map(name => ({ name, children: [] })),
    },
    {
        name: "Shared libraries and observability",
        children: [
            "Standardized database and application metrics through a shared package adopted by five services. Used Prometheus and Grafana to monitor p95 latency.",
            "Designed a NuGet abstraction over Confluent.Kafka so service teams could reuse consumer setup, dependency injection and batch handling.",
        ].map(name => ({ name, children: [] })),
    },
    {
        name: "Rankings and badges",
        children: [
            "Built scheduled weekly scoring in C# over MongoDB posts. Cached the leaderboard as JSON in Redis and used a version-aware Bloom filter to skip unnecessary badge eligibility lookups.",
            "Automated seasonal badge activation and expiry, with bounded retries and failure alerts for scheduled jobs.",
        ].map(name => ({ name, children: [] })),
    },
    {
        name: "Production reliability",
        children: [
            "Traced monitoring memory pressure to high-cardinality metrics after route changes put user IDs into labels. Proposed the remediation that teammates implemented.",
            "Resolved MongoDB connection-pool exhaustion by reusing a singleton MongoClient. Removed redundant indexes created at startup to avoid extra work on writes.",
        ].map(name => ({ name, children: [] })),
    },
];

export const RESUMEEN2: Resume = {
    ...RESUMEEN1,
    summary: "Software Engineer with 5+ years of experience designing and delivering scalable backend systems using C# and .NET. Experienced in leading technical initiatives, designing distributed architectures, and building shared solutions adopted across engineering teams. Strong focus on system reliability, performance optimization, and end-to-end technical ownership.",
    jobs: [
        {
            ...novibet,
            bulletList: NOVIBET_ACHIEVEMENTS.flatMap(({ children }) => children),
        },
        {
            ...megaMamute,
            bulletList: [
                "Led delivery of a dropshipping platform from supplier requirements to deployment. Designed the SQL Server schema and authenticated .NET APIs, and built a portal for suppliers without API integration.",
                "Set up AWS staging and production environments and automated tax validation in SQL Server.",
                "Integrated marketplace order and fulfillment flows and maintained connections to Amazon, Mercado Livre and other channels.",
            ].map(name => ({ name, children: [] })),
        },
        techEleven,
    ],
    projects: [{
        ...RESUMEEN1.projects![0],
        achievements: [
            "Re-architected billing across six plans with Supabase Edge Functions and PostgreSQL. Implemented AbacatePay card and Pix checkout, quoted plan changes and entitlement transitions. Verified signed webhooks and reconciled provider events with payment state.",
            "Hardened tenant isolation by reviewing SECURITY DEFINER RPCs and applying least-privilege grants. Consolidated row-level security policies, indexed priority foreign keys and added cross-user authorization tests.",
            "Set up self-hosted Supabase for development with Docker Compose, Caddy and Nginx. Verified that the production-compatible schema could be rebuilt in isolation and contributed to GitHub Actions delivery workflows.",
            "Implemented test-backed projections for recurring transactions and installments, including overrides, reversals and invoice timing.",
        ],
    }],
    skills: [...RESUMEEN1.skills, "Quartz.NET", "TypeScript / Supabase", "GitHub Actions"],
};

export default RESUMEEN2;
