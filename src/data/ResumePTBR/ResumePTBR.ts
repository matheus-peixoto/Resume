import type { Resume } from "@/types/resume";
import { NOVIBET_ACHIEVEMENTS, RESUMEPTBR2 } from "./ResumePTBR2";

const [novibet, megaMamute, techEleven] = RESUMEPTBR2.jobs;
const meiaConta = RESUMEPTBR2.projects![0];

export const RESUMEPTBR: Resume = {
    ...RESUMEPTBR2,
    summary: "Atuo como engenheiro de software backend com C# e .NET, da arquitetura à operação em produção. Na Novibet, redesenhei o processamento de estatísticas para distribuir a carga entre instâncias e desenvolvi uma biblioteca de monitoramento adotada por cinco serviços. Na MegaMamute, liderei a entrega de uma plataforma de dropshipping, dos requisitos dos fornecedores ao deploy na AWS.",
    sectionTitles: { ...RESUMEPTBR2.sectionTitles, about: "Sobre" },
    jobs: [
        {
            ...novibet,
            bulletList: [
                ...NOVIBET_ACHIEVEMENTS,
                { name: "Ferramentas para desenvolvimento", children: [
                    { name: "Coloquei Kafka, MongoDB e Redis em contêineres para que a equipe pudesse rodar as dependências dos serviços localmente.", children: [] },
                ] },
            ],
        },
        {
            ...megaMamute,
            bulletList: [
                ...(megaMamute.bulletList ?? []),
                { name: "Contribuí para a migração de um monólito para microsserviços com .NET Core e RabbitMQ. Criei ferramentas internas para processar planilhas, gerar relatórios e automatizar tarefas.", children: [] },
            ],
        },
        {
            ...techEleven,
            coreDescription: "Transformei requisitos operacionais em funcionalidades de ERP e automatizei relatórios com ASP.NET Framework. Criei views e stored procedures em SQL Server e Firebird para exportação de dados.",
        },
    ],
    projects: [{
        ...meiaConta,
        achievements: [
            "Redesenhei o ciclo de cobrança de seis planos, da cotação na mudança de plano ao pagamento por cartão ou Pix, cancelamento e atualização de acesso. Adicionei verificação da assinatura dos webhooks do AbacatePay e reconciliação entre os eventos do provedor e o estado interno dos pagamentos.",
            "Auditei RPCs SECURITY DEFINER e reduzi privilégios no PostgreSQL. Consolidei políticas de acesso por linha e indexei chaves estrangeiras prioritárias. Usei testes entre contas para verificar o isolamento de dados.",
            "Implantei um ambiente próprio de desenvolvimento com Supabase, Docker Compose, Caddy e Nginx. Reconstruí o esquema em ambiente isolado e aprimorei os fluxos de entrega no GitHub Actions e a documentação de migrações.",
            "Desenvolvi projeções para lançamentos recorrentes e parcelados, com testes para mudanças de data, estornos e contabilização em faturas.",
        ],
        techStack: ["React", "TypeScript", "Supabase", "PostgreSQL", "AbacatePay", "Docker Compose"],
    }],
};

export default RESUMEPTBR;
