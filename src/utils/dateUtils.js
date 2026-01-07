export function diferencaEmDias(data1, data2) {
    const diffTempo = Math.abs(data1, data2);
    return Math.ceil(diffTempo / (1000 * 60 * 60 * 24));
}