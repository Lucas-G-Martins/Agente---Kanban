export function regraGargalo(tarefas, limite = 3) {
    const contagemPorColuna = {};

    tarefas.forEach(tarefa => {
        contagemPorColuna[tarefa.coluna] = 
        (contagemPorColuna[tarefa.coluna] || 0) + 1;
    });

    return Object.entries(contagemPorColuna)
    .filter(([_, quantidade]) => quantidade >= limite)
    .map(([coluna, quantidade]) => ({ coluna, quantidade}));
}