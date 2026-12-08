import type { Resume } from "@/types/resume";
import { COMMAND_MENU_EN } from "./CommandMenuEN";

export const RESUMEEN1: Resume = {
    resumeLanguage: "English",
    commandMenu: COMMAND_MENU_EN,
    name: "Matheus Peixoto Silva",
    location: "São Paulo, SP, Brazil",
    locationLink: "https://google.com/maps/?q=São+Paulo,+Brazil",
    shortDescription: ".NET Backend Software Engineer",
    summary: "Software Engineer with 5+ years of experience designing scalable backend systems using C# and .NET. Experienced in distributed architectures, leading technical initiatives, and developing shared solutions that improve system reliability and performance.",
    ownerImgUrl: "https://avatars.githubusercontent.com/u/58491359",
    contact: {
        email: "matheuspeixoto100@gmail.com",
        phone: "+55 (11)99280-6535",
        socials: [
            { name: "LinkedIn", url: "https://www.linkedin.com/in/matheus-peixoto-silva/" },
            { name: "GitHub", url: "https://github.com/matheus-peixoto/" },
        ],
    },
    sectionTitles: { about: "Professional Summary", workExperience: "Professional Experience", projects: "Independent Project", skills: "Technical Skills", education: "Education" },
    jobs: [
        {
            company: "Novibet", title: "Software Engineer", link: "https://www.novibet.com/",
            start: "Feb 2025 (start)", end: "",
            coreDescription: "",
            bulletList: [
                "Led the redesign of statistics processing, replacing a single worker with scheduled batches that run across Kubernetes pods and recover interrupted work through MongoDB.",
                "Built shared observability tooling adopted by five services, standardizing database and application performance monitoring with Prometheus and Grafana.",
                "Designed a reusable .NET Kafka consumer library distributed through NuGet, giving services a common way to consume and batch events.",
                "Delivered weekly rankings and automated badge eligibility checks, using C# and Redis to avoid recalculating rankings for each lookup.",
                "Resolved MongoDB connection-pool exhaustion by reusing a single client and removed redundant indexes that added write overhead.",
            ].map(name => ({ name, children: [] })),
        },
        {
            company: "MegaMamute", title: "Software Developer", link: "https://www.megamamute.com.br/",
            start: "Jun 2021", end: "Jan 2025",
            coreDescription: "",
            bulletList: [
                "Led end-to-end delivery of a dropshipping platform, from supplier requirements through SQL Server design, secure .NET APIs, a supplier portal and AWS deployment.",
                "Built integrations that synchronized products and orders with Amazon, Mercado Livre and Shopee.",
            ].map(name => ({ name, children: [] })),
        },
        {
            company: "TechEleven", title: ".NET Developer", link: null, start: "Mar 2021", end: "Jun 2021",
            coreDescription: "Developed ASP.NET ERP features and spreadsheet reports backed by SQL Server and Firebird.", bulletList: null,
        },
    ],
    projects: [{
        title: "MeiaConta",
        description: "Personal and household finance application",
        achievements: [
            "Redesigned subscription billing across six plans, covering checkout, plan changes and access entitlements with Supabase, PostgreSQL and AbacatePay.",
            "Strengthened tenant isolation with PostgreSQL row-level security and least-privilege access. Added automated tests to verify that users could not access each other’s data.",
        ],
        techStack: [],
    }],
    skills: ["C# / .NET / ASP.NET Core", "Distributed Systems", "Microservices", "REST APIs", "Kafka / RabbitMQ", "MongoDB / SQL Server / PostgreSQL", "Redis", "Docker / Kubernetes / AWS", "CI/CD", "Prometheus / Grafana"],
    educations: [{
        school: "Fatec Zona Sul", fullSchoolName: "Fatec Zona Sul – Dom Paulo Evaristo Arns",
        degree: "Technology degree (Tecnólogo) in Systems Analysis and Development",
        start: "2019", end: "2022", descriptionParagraphs: null,
    }],
};

export default RESUMEEN1;
