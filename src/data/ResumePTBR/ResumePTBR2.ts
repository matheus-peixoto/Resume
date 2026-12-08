import type { BulletList, Resume } from "@/types/resume";
import { RESUMEPTBR1 } from "./ResumePTBR1";

const [novibet, megaMamute, techEleven] = RESUMEPTBR1.jobs;

export const NOVIBET_ACHIEVEMENTS: BulletList[] = [
    {
        name: "Processamento distribuído de estatísticas",
        children: [
            "Liderei a migração de um worker contínuo para lotes executados a cada hora com Quartz.NET. Usei atualizações condicionais no MongoDB para distribuir tarefas entre pods Kubernetes.",
            "Usei concessões temporárias para recuperar tarefas interrompidas e verifiquei qual instância detinha a tarefa antes de gravar resultados. Adicionei uma reconciliação no fim do dia para revisar pendências.",
        ].map(name => ({ name, children: [] })),
    },
    {
        name: "Bibliotecas compartilhadas e observabilidade",
        children: [
            "Padronizei métricas de banco de dados e aplicação em uma biblioteca adotada por cinco serviços. Usei Prometheus e Grafana para acompanhar a latência p95.",
            "Projetei um pacote NuGet sobre Confluent.Kafka para reaproveitar a configuração de consumidores, a injeção de dependências e o processamento em lotes.",
        ].map(name => ({ name, children: [] })),
    },
    {
        name: "Rankings e distintivos",
        children: [
            "Implementei a pontuação semanal em C# sobre publicações no MongoDB. Armazenei o ranking em JSON no Redis e usei um filtro de Bloom versionado para evitar consultas desnecessárias de elegibilidade.",
            "Automatizei a ativação e expiração de distintivos sazonais, com limites de retentativa e alertas de falha nas tarefas agendadas.",
        ].map(name => ({ name, children: [] })),
    },
    {
        name: "Confiabilidade em produção",
        children: [
            "Identifiquei que mudanças nas rotas incluíam IDs de usuários nos rótulos das métricas, elevando a cardinalidade e o consumo de memória do monitoramento. Propus a correção que a equipe implementou.",
            "Resolvi o esgotamento do pool do MongoDB ao reutilizar uma instância de MongoClient. Removi índices redundantes criados na inicialização para evitar custo adicional nas escritas.",
        ].map(name => ({ name, children: [] })),
    },
];

export const RESUMEPTBR2: Resume = {
    ...RESUMEPTBR1,
    jobs: [
        { ...novibet, bulletList: NOVIBET_ACHIEVEMENTS.flatMap(({ children }) => children) },
        {
            ...megaMamute,
            bulletList: [
                "Liderei a entrega da plataforma de dropshipping, dos requisitos ao deploy. Modelei o banco SQL Server, desenvolvi APIs .NET autenticadas e criei um portal para fornecedores sem integração via API.",
                "Configurei os ambientes de homologação e produção na AWS e automatizei validações fiscais com SQL Server.",
                "Integrei os fluxos de pedidos e expedição com marketplaces como Amazon e Mercado Livre.",
            ].map(name => ({ name, children: [] })),
        },
        techEleven,
    ],
    projects: [{
        ...RESUMEPTBR1.projects![0],
        achievements: [
            "Redesenhei a cobrança de seis planos com Supabase Edge Functions e PostgreSQL. Implementei pagamentos por cartão e Pix via AbacatePay, mudanças de plano com cotação, regras de acesso e reconciliação de pagamentos com webhooks assinados.",
            "Reforcei o isolamento entre contas com revisão de RPCs SECURITY DEFINER, permissões de menor privilégio, consolidação de políticas de segurança por linha (RLS), índices para chaves estrangeiras prioritárias e testes de acesso entre usuários.",
            "Configurei o Supabase em ambiente próprio de desenvolvimento com Docker Compose, Caddy e Nginx. Validei a reconstrução isolada do esquema de produção e contribuí para os fluxos de entrega no GitHub Actions.",
            "Implementei projeções de lançamentos recorrentes e parcelados, com testes para alterações em ocorrências, estornos e datas de fatura.",
        ],
    }],
    skills: [...RESUMEPTBR1.skills, "Quartz.NET", "TypeScript / Supabase", "GitHub Actions"],
};

export default RESUMEPTBR2;
