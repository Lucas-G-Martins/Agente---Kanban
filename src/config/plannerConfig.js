/**
 * Configurações gerais do agente Kanban Planner
 * 
 * Este arquivo centraliza os controles de execução do projeto,
 * evitando que o agente rode automaticamente sem autorização.
 */

export const plannerConfig = {
    // Controla se o agente está ativo ou não
    AGENTE_ATIVO: false,

    // Ambiente de execução: local | teste | producao
    AMBIENTE: "local",

    // Controla execuções automáticas (cron, intervalos, jobs)
    EXECUTAR_AGENDAMENTO: false,

    // Modo de simulação (não envia alertas reais)
    MODO_SIMULACAO: true,

    // Intervalo padrão de verificação (em minutos)
    INTERVALO_VERIFICACAO_MINUTOS: 60
};
