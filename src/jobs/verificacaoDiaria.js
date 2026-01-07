import { buscarTarefas } from "../services/servicoPlanner.js";
import { regraGargalo } from "../Regras/regraGargalo.js";
import { regraTarefasParadas } from "../Regras/regraTarefasParadas.js";
import { enviarAlerta } from "../services/servicoTeams.js";
import { plannerConfig } from "../config/plannerConfig.js";
import { env } from "../config/env.js";

export async function verificacaoDiaria() {
    
    const tarefas = buscarTarefas();
    plannerConfig.AGENTE_ATIVO

    if(!plannerConfig.AGENTE_ATIVO, false){
      console.log("Agente desativado. Verificação diária não executada.")
      return;
    }

    const TarefasParadas = regraTarefasParadas(tarefas, env.DIAS_TAREFA_PARADAS);
    const gargalos = regraGargalo(tarefas, 2);

    if (TarefasParadas.length > 0) {
        enviarAlerta ('Atividades paradas a mais de 3 dias:\n' + 
         TarefasParadas.map(t => `- ${t.titulo}`).join('\n')
        );
    }

   if (gargalos.length > 0) {
    enviarAlerta(
      `Gargalos detectados:\n` +
      gargalos.map(g => `- ${g.coluna}: ${g.quantidade} tarefas`).join('\n')
    );
  }
}

