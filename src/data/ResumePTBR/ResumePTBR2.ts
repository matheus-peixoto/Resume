import type { BulletList, Resume } from "@/types/resume";
import { RESUMEPTBR1 } from "./ResumePTBR1";

const [novibet, megaMamute, techEleven] = RESUMEPTBR1.jobs;

export const NOVIBET_ACHIEVEMENTS: BulletList[] = [
    {
        name: "Processamento distribuído de estatísticas",
        children: [
            "Liderei a migração de um worker contínuo para lotes executados a cada hora com Quartz.NET. Usei atualizações condicionais no MongoDB para distribuir tarefas entre pods Kubernetes.",
            "Implementei reservas temporárias para recuperar tarefas interrompidas e verifiquei se a instância ainda detinha a reserva antes de gravar os resultados. Adicionei uma rotina diária de reconciliação para revisar estatísticas pendentes.",
        ].map(name => ({ name, children: [] })),
    },
    {
        name: "Bibliotecas compartilhadas e observabilidade",
        children: [
            "Padronizei métricas de banco de dados e aplicação em uma biblioteca adotada por cinco serviços. Usei Prometheus e Grafana para acompanhar a latência p95.",
            "Projetei uma biblioteca .NET baseada em Confluent.Kafka e disponibilizada como pacote NuGet para reaproveitar a configuração de consumidores, a injeção de dependências e o processamento em lotes.",
        ].map(name => ({ name, children: [] })),
    },
    {
        name: "Rankings e selos",
        children: [
            "Calculei a pontuação semanal em C# a partir de publicações no MongoDB e armazenei o ranking em JSON no Redis. Usei um filtro de Bloom versionado para evitar consultas desnecessárias de elegibilidade para selos.",
            "Automatizei a ativação e a expiração de selos sazonais, com limite de novas tentativas e alertas de falha nas tarefas agendadas.",
        ].map(name => ({ name, children: [] })),
    },
    {
        name: "Confiabilidade em produção",
        children: [
            "Identifiquei que IDs de usuários nos rótulos das métricas, após mudanças nas rotas, aumentavam a cardinalidade e o consumo de memória do monitoramento. Propus a correção que a equipe implementou.",
            "Resolvi o esgotamento do pool de conexões do MongoDB reutilizando uma única instância de MongoClient. Removi índices redundantes criados na inicialização que aumentavam o custo das operações de escrita.",
        ].map(name => ({ name, children: [] })),
    },
];

export const RESUMEPTBR2: Resume = {
    ...RESUMEPTBR1,
    summary: "Engenheiro de software com mais de 5 anos de experiência no projeto e na entrega de sistemas back-end com C# e .NET. Lidero iniciativas de arquitetura distribuída e desenvolvo soluções reutilizáveis adotadas por diferentes serviços, com responsabilidade técnica de ponta a ponta e foco em confiabilidade e desempenho em produção.",
    jobs: [
        { ...novibet, bulletList: NOVIBET_ACHIEVEMENTS.flatMap(({ children }) => children) },
        {
            ...megaMamute,
            bulletList: [
                "Liderei a entrega da plataforma de dropshipping, dos requisitos à implantação. Modelei o banco de dados em SQL Server, desenvolvi APIs .NET autenticadas e criei um portal para fornecedores sem integração via API.",
                "Configurei os ambientes de homologação e produção na AWS e automatizei validações fiscais com SQL Server.",
                "Integrei os fluxos de pedidos e expedição com marketplaces como Amazon e Mercado Livre.",
            ].map(name => ({ name, children: [] })),
        },
        techEleven,
    ],
    projects: [{
        ...RESUMEPTBR1.projects![0],
        achievements: [
            "Redesenhei o sistema de assinaturas e pagamentos para seis planos com Supabase Edge Functions e PostgreSQL. Implementei cartão e Pix via AbacatePay, cotação de mudanças de plano e controle de acesso por assinatura. Validei a assinatura dos webhooks e reconciliei os eventos de pagamento.",
            "Reforcei o isolamento entre contas com a revisão de RPCs SECURITY DEFINER e permissões baseadas no princípio do menor privilégio. Consolidei políticas de segurança em nível de linha (RLS), criei índices para chaves estrangeiras prioritárias e adicionei testes de autorização.",
            "Configurei um ambiente de desenvolvimento com Supabase autogerenciado, Docker Compose, Caddy e Nginx. Validei a reconstrução isolada de um esquema compatível com produção e contribuí para os fluxos de entrega no GitHub Actions.",
            "Implementei projeções de lançamentos recorrentes e parcelados, com testes para alterações em ocorrências, estornos e datas de fatura.",
        ],
    }],
    skills: [...RESUMEPTBR1.skills, "Quartz.NET", "TypeScript / Supabase", "GitHub Actions"],
};

export default RESUMEPTBR2;
