import type { Resume } from "@/types/resume";
import { NOVIBET_ACHIEVEMENTS, RESUMEEN2 } from "./ResumeEN2";

const [novibet, megaMamute, techEleven] = RESUMEEN2.jobs;
const meiaConta = RESUMEEN2.projects![0];

export const RESUMEEN: Resume = {
    ...RESUMEEN2,
    sectionTitles: { ...RESUMEEN2.sectionTitles, about: "About" },
    jobs: [
        {
            ...novibet,
            bulletList: [
                ...NOVIBET_ACHIEVEMENTS,
                { name: "Developer tooling", children: [
                    { name: "Containerized Kafka, MongoDB and Redis so developers could run service dependencies locally.", children: [] },
                ] },
            ],
        },
        {
            ...megaMamute,
            bulletList: [
                ...(megaMamute.bulletList ?? []),
                { name: "Contributed to a .NET Core and RabbitMQ migration from a monolith to microservices. Built internal tools for spreadsheet processing, operational reports and task automation.", children: [] },
            ],
        },
        { ...techEleven, coreDescription: "Translated operational requirements into ERP features and automated reporting workflows in ASP.NET Framework. Built SQL Server and Firebird views and stored procedures for spreadsheet exports." },
    ],
    projects: [{
        ...meiaConta,
        achievements: [
            "Redesigned the billing lifecycle across six commercial plans, from quoted plan changes and card or Pix checkout to cancellations and entitlement updates. Added signed AbacatePay webhook verification and reconciled provider events with internal payment state.",
            "Audited SECURITY DEFINER RPCs and reduced database privileges. Consolidated PostgreSQL row-level policies and indexed priority foreign keys, with cross-user tests to verify account isolation.",
            "Deployed a self-hosted Supabase development stack with Docker Compose, Caddy and Nginx. Reconstructed and verified the database schema in isolation and improved GitHub Actions delivery workflows and migration documentation.",
            "Built financial projections for recurring transactions and installments, with tests covering overridden dates, reversals and invoice accounting.",
        ],
        techStack: ["React", "TypeScript", "Supabase", "PostgreSQL", "AbacatePay", "Docker Compose"],
    }],
};

export default RESUMEEN;
