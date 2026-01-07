import {diferencaEmDias} from '../utils/dateUtils.js';

export function regraTarefasParadas(tarefas, limiteDias = 3) {
    const hoje = new Date();

    return tarefas.filter(tarefa => {
        if (!tarefa?.ultimaAtualizacao) return false;
        
        const diasParada = diferencaEmDias(hoje, new Date(tarefa.ultimaAtualizacao));
        return diasParada >= limiteDias;
    });   
}