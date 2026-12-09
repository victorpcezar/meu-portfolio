import type { IconType } from 'react-icons'
import { FaNodeJs, FaProjectDiagram } from 'react-icons/fa'
import { SiExpress, SiTypescript } from 'react-icons/si'

export type RoadmapStatus = 'concluido' | 'em-andamento' | 'planejado'

export interface RoadmapTopic {
    id: string
    title: string
    status: RoadmapStatus
}

export interface RoadmapResource {
    label: string
    url: string
}

export interface RoadmapPhaseItem {
    id: string
    title: string
    description: string
    status: RoadmapStatus
    icon: IconType
    topics: RoadmapTopic[]
    resources?: RoadmapResource[]
}

export const statusLabels: Record<RoadmapStatus, string> = {
    concluido: 'Concluído',
    'em-andamento': 'Em andamento',
    planejado: 'Planejado',
}

export function getPhaseProgress(topics: RoadmapTopic[]) {
    const done = topics.filter((topic) => topic.status === 'concluido').length
    const total = topics.length
    return { done, total, percent: total === 0 ? 0 : Math.round((done / total) * 100) }
}

/*
 * COMO EVOLUIR O ROADMAP
 * - Novo assunto: adicione um objeto em `roadmap` na posição em que ele deve aparecer (a ordem do array é a ordem da página).
 * - Progresso: troque o `status` do tópico (e da etapa) para 'em-andamento' ou 'concluido'. A barra de progresso é calculada sozinha.
 * - O `id` de cada etapa e de cada tópico precisa ser único.
 */
export const roadmap: RoadmapPhaseItem[] = [
    {
        id: 'typescript',
        title: 'TypeScript',
        description:
            'A base de tudo o que vem depois: tipagem estática para escrever código mais seguro, legível e fácil de manter.',
        status: 'em-andamento',
        icon: SiTypescript,
        topics: [
            { id: 'ts-01', title: 'Setup do projeto TypeScript', status: 'concluido' },
            { id: 'ts-02', title: 'O que é o TypeScript?', status: 'concluido' },
            { id: 'ts-03', title: 'TypeScript é JavaScript!', status: 'concluido' },
            { id: 'ts-04', title: 'Type annotations', status: 'concluido' },
            { id: 'ts-05', title: 'Interface', status: 'concluido' },
            { id: 'ts-06', title: 'Type alias', status: 'concluido' },
            { id: 'ts-07', title: 'Tuplas', status: 'concluido' },
            { id: 'ts-08', title: 'Enum (Enumeration)', status: 'concluido' },
            { id: 'ts-09', title: 'Intersections (type intersection)', status: 'concluido' },
            { id: 'ts-10', title: 'Union types', status: 'concluido' },
            { id: 'ts-11', title: 'Tipagem de funções', status: 'concluido' },
            { id: 'ts-12', title: 'Classes com TypeScript', status: 'concluido' },
            { id: 'ts-13', title: 'Overload', status: 'concluido' },
            { id: 'ts-14', title: 'Type guard', status: 'concluido' },
            { id: 'ts-15', title: 'Narrowing (Refinamento de tipos)', status: 'concluido' },
            { id: 'ts-16', title: 'Tipos genéricos', status: 'concluido' },
            { id: 'ts-17', title: 'Records', status: 'concluido' },
            { id: 'ts-18', title: '"Annotation", "as" e "satisfies"', status: 'concluido' },
            { id: 'ts-19', title: 'typeof', status: 'planejado' },
            { id: 'ts-20', title: 'keyof', status: 'planejado' },
            { id: 'ts-21', title: 'Tipagem condicional', status: 'planejado' },
            { id: 'ts-22', title: 'never', status: 'planejado' },
            { id: 'ts-23', title: 'readonly', status: 'planejado' },
            { id: 'ts-24', title: 'as const', status: 'planejado' },
            { id: 'ts-25', title: 'Pick', status: 'planejado' },
            { id: 'ts-26', title: 'Omit', status: 'planejado' },
            { id: 'ts-27', title: 'Partial', status: 'planejado' },
            { id: 'ts-28', title: 'Required', status: 'planejado' },
            { id: 'ts-29', title: 'Exclude', status: 'planejado' },
            { id: 'ts-30', title: 'Extract', status: 'planejado' },
            { id: 'ts-31', title: 'NonNullable', status: 'planejado' },
            { id: 'ts-32', title: 'Mapped Types', status: 'planejado' },
            { id: 'ts-33', title: 'infer', status: 'planejado' },
            { id: 'ts-34', title: 'Tipagem recursiva', status: 'planejado' },
            { id: 'ts-35', title: 'Módulos em TypeScript', status: 'planejado' },
            { id: 'ts-36', title: 'declare e .d.ts', status: 'planejado' },
            { id: 'ts-37', title: 'Import alias (atalhos de importação)', status: 'planejado' },
            { id: 'ts-38', title: 'Criando um projeto de API com Fastify', status: 'planejado' },
            { id: 'ts-39', title: 'Compilação TypeScript (build / transpilação)', status: 'planejado' },
            { id: 'ts-40', title: 'Concluindo (final)', status: 'planejado' },
            { id: 'ts-41', title: 'Node.js rodando TypeScript nativamente (.ts imports)', status: 'planejado' },
        ],
        resources: [
            { label: 'Documentação oficial', url: 'https://www.typescriptlang.org/docs/' },
            { label: 'Playlist do Curso (Rincko Dev)', url: 'https://www.youtube.com/playlist?list=PL9tY_tDo_Q0DOAzTaPnWYsryfNLsz1K6U' }
        ],
    },

]
