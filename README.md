Assistente de Produtividade — Kanban Planner (Node.js + IA)
Sobre o projeto
Este projeto consiste em um agente de apoio ao time de desenvolvimento, com foco em aumentar a produtividade e proporcionar maior visibilidade sobre o fluxo de trabalho.

O agente foi desenvolvido em Node.js e integra-se ao Microsoft Planner por meio da Microsoft Graph API, realizando a leitura do Kanban, o monitoramento do status das tarefas e a geração de alertas automatizados para apoiar a organização e o acompanhamento do time.

A arquitetura do projeto foi pensada para permitir evolução gradual, incluindo a utilização de Inteligência Artificial para apoio à priorização de tarefas, identificação de gargalos e suporte à tomada de decisão.

Objetivo inicial (Escopo atual)
Na versão atual, o agente é responsável por:

Ler o fluxo do Kanban no Microsoft Planner

Monitorar as etapas do quadro

Identificar tarefas que:

Estejam paradas por longos períodos

Estejam próximas de ultrapassar o prazo

Gerar alertas diários para apoiar o acompanhamento do time

Como executar o projeto
O projeto foi estruturado para execução inicial em ambiente local, permitindo testes, validações e ajustes antes de qualquer evolução para outros ambientes.

Bash

npm start
Fluxo atual do Kanban
Roadmap ➔ Ideação ➔ A fazer ➔ Em desenvolvimento ➔ Homologação ➔ Operação monitorada

Tecnologias utilizadas
Node.js

Microsoft Planner (integração via Microsoft Graph API)

Agente de IA (OpenAI / PraisonAI)

Execução local (sem uso de serverless nesta fase)

Status do projeto
🚀 Em desenvolvimento

O projeto encontra-se em uso e em constante evolução, sendo ajustado conforme necessidades reais do time e novos aprendizados técnicos.

Observações
Este projeto foi construído com foco em:

Simplicidade

Aprendizado contínuo

Adaptação ao contexto real da equipe
