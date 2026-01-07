import 'dotenv/config';

export const env = {
    DIAS_TAREFA_PARADA: Number(process.env.DIAS_TAREFA_PARADA) || 3,
    HORARIO_ALERTA: process.env.HORARIO_ALERTA || '09:00',
    AMBIENTE: process.env.NODE.ENV || 'desenvolvimento'
}; 