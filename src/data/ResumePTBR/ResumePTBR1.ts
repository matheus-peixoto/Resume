import type { Resume } from "@/types/resume";
import { COMMAND_MENU_PTBR } from "./CommandMenuPTBR";

export const RESUMEPTBR1: Resume = {
    resumeLanguage: "Português",
    commandMenu: COMMAND_MENU_PTBR,
    name: "Matheus Peixoto Silva",
    location: "São Paulo, SP, Brasil",
    locationLink: "https://google.com/maps/?q=S%C3%A3o%20Paulo%2C%20SP%2C%20Brasil",
    shortDescription: "Engenheiro de Software Back-end .NET",
    summary: "Engenheiro de software com mais de 5 anos de experiência no desenvolvimento de sistemas back-end com C# e .NET. Lidero iniciativas de arquitetura distribuída e crio ferramentas compartilhadas para melhorar a confiabilidade e o desempenho das aplicações.",
    ownerImgUrl: "https://avatars.githubusercontent.com/u/58491359",
    contact: {
        email: "matheuspeixoto100@gmail.com",
        phone: "+55 (11)99280-6535",
        socials: [
            { name: "LinkedIn", url: "https://www.linkedin.com/in/matheus-peixoto-silva/" },
            { name: "GitHub", url: "https://github.com/matheus-peixoto/" },
        ],
    },
    sectionTitles: {
        about: "Resumo Profissional",
        workExperience: "Experiência Profissional",
        education: "Formação",
        skills: "Competências Técnicas",
        projects: "Projeto Independente",
    },
    jobs: [
        {
            company: "Novibet", title: "Engenheiro de Software", link: "https://www.novibet.com/",
            start: "fev/2025", end: "",
            coreDescription: "",
            bulletList: [
                "Liderei a reformulação do processamento de estatísticas, substituindo um único worker por lotes executados em paralelo em pods Kubernetes. Usei o MongoDB para recuperar tarefas interrompidas.",
                "Criei uma biblioteca de observabilidade adotada por cinco serviços, padronizando métricas de desempenho de bancos de dados e aplicações com Prometheus e Grafana.",
                "Projetei uma biblioteca .NET disponibilizada como pacote NuGet para padronizar o consumo de eventos Kafka e o processamento em lotes.",
                "Desenvolvi rankings semanais em C# com cache no Redis e reduzi consultas desnecessárias de elegibilidade para selos.",
                "Resolvi o esgotamento do pool de conexões do MongoDB ao reutilizar um único cliente e removi índices redundantes que aumentavam o custo das escritas.",
            ].map(name => ({ name, children: [] })),
        },
        {
            company: "MegaMamute", title: "Desenvolvedor de Software", link: "https://www.megamamute.com.br/",
            start: "jun/2021", end: "jan/2025",
            coreDescription: "",
            bulletList: [
                "Liderei a entrega de uma plataforma de dropshipping, dos requisitos à implantação na AWS, com modelagem em SQL Server, APIs .NET autenticadas e portal para fornecedores.",
                "Implementei integrações para sincronizar produtos e pedidos com Amazon, Mercado Livre e Shopee.",
            ].map(name => ({ name, children: [] })),
        },
        {
            company: "TechEleven", title: "Desenvolvedor .NET", link: null, start: "mar/2021", end: "jun/2021",
            coreDescription: "Desenvolvi funcionalidades de ERP em ASP.NET e relatórios com exportação para planilhas usando SQL Server e Firebird.",
            bulletList: null,
        },
    ],
    projects: [{
        title: "MeiaConta",
        description: "Aplicação de finanças pessoais e familiares",
        achievements: [
            "Redesenhei o sistema de assinaturas e pagamentos para seis planos, com cartão e Pix via AbacatePay, mudanças de plano e reconciliação de pagamentos no Supabase e PostgreSQL.",
            "Reforcei o isolamento de dados entre contas com segurança em nível de linha (RLS) no PostgreSQL, controles de acesso baseados no menor privilégio e testes automatizados de autorização.",
        ],
        techStack: [],
    }],
    skills: [
        "C# / .NET / ASP.NET Core", "Sistemas distribuídos", "Microsserviços", "APIs REST", "Kafka / RabbitMQ",
        "MongoDB / SQL Server / PostgreSQL", "Redis", "Docker / Kubernetes / AWS", "CI/CD", "Prometheus / Grafana",
    ],
    educations: [{
        school: "Fatec Zona Sul", fullSchoolName: "Fatec Zona Sul – Dom Paulo Evaristo Arns",
        degree: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
        start: "2019", end: "2022", descriptionParagraphs: null,
    }],
};

export default RESUMEPTBR1;
