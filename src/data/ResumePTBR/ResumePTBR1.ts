import type { Resume } from "@/types/resume";
import { COMMAND_MENU_PTBR } from "./CommandMenuPTBR";

export const RESUMEPTBR1: Resume = {
    resumeLanguage: "Português",
    commandMenu: COMMAND_MENU_PTBR,
    name: "Matheus Peixoto Silva",
    location: "São Paulo, SP, Brasil",
    locationLink: "https://google.com/maps/?q=S%C3%A3o%20Paulo%2C%20SP%2C%20Brasil",
    shortDescription: "Engenheiro de Software Backend .NET",
    summary: "Engenheiro de software .NET com atuação do desenho à entrega de projetos de backend. Desenvolvo sistemas distribuídos e ferramentas compartilhadas entre serviços e investigo problemas de desempenho e confiabilidade em produção.",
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
            start: "Fev/2025 (início)", end: "",
            coreDescription: "",
            bulletList: [
                "Liderei a reformulação do processamento de estatísticas. Substituí um único worker por lotes agendados em vários pods Kubernetes, com recuperação de tarefas interrompidas via MongoDB.",
                "Criei uma biblioteca de observabilidade adotada por cinco serviços, padronizando o monitoramento de bancos de dados e aplicações com Prometheus e Grafana.",
                "Projetei uma biblioteca .NET distribuída via NuGet para padronizar o consumo de eventos Kafka e o processamento em lotes.",
                "Entreguei rankings semanais e automatizei a verificação de elegibilidade a distintivos com C# e Redis, evitando recalcular o ranking a cada consulta.",
                "Resolvi o esgotamento do pool de conexões do MongoDB ao reutilizar um cliente e removi índices redundantes que oneravam as escritas.",
            ].map(name => ({ name, children: [] })),
        },
        {
            company: "MegaMamute", title: "Desenvolvedor de Software", link: "https://www.megamamute.com.br/",
            start: "Jun/2021", end: "Jan/2025",
            coreDescription: "",
            bulletList: [
                "Liderei a entrega de uma plataforma de dropshipping, do levantamento de requisitos ao deploy na AWS, com modelagem em SQL Server, APIs .NET autenticadas e portal para fornecedores.",
                "Implementei integrações para sincronizar produtos e pedidos com Amazon, Mercado Livre e Shopee.",
            ].map(name => ({ name, children: [] })),
        },
        {
            company: "TechEleven", title: "Desenvolvedor .NET", link: null, start: "Mar/2021", end: "Jun/2021",
            coreDescription: "Desenvolvi funcionalidades de ERP em ASP.NET e relatórios com exportação para planilhas usando SQL Server e Firebird.",
            bulletList: null,
        },
    ],
    projects: [{
        title: "MeiaConta",
        description: "Aplicação de finanças pessoais e familiares",
        achievements: [
            "Redesenhei o sistema de assinaturas de seis planos, incluindo pagamentos, mudanças de plano e regras de acesso com Supabase, PostgreSQL e AbacatePay.",
            "Reforcei o isolamento de dados entre contas com políticas de acesso por linha no PostgreSQL, permissões de menor privilégio e testes automatizados de acesso entre usuários.",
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
