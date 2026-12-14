# ZioIA / Zio.Bot-DSEth — memória de continuidade

UPDATE > 14/12/26 - M001A
SESSÃO: K-20261214-zioia
BASE: mrserluiz/Zio.Bot-DSEth, branch zioia-engine, árvore 902ac7c9df13516ab15b31f38641da262475f69f. POM e plugin.yml confirmam 0.5.3-TEST.

## Histórico consolidado
- Dois plugins independentes: bot Discord (mega-v3) e IA Paper (zioia-engine). Separar /ziobot da conversa /zio.
- Bot: painel persistente em fórum, status/manutenção, presença e contagem de jogadores. V0.4.0 separa polling do painel da atualização do nome do canal. Teste relatado: conectado, 2/100 jogadores. Latência do painel e recuperação após queda abrupta ainda precisam validação.
- IA: prova nativa Linux, depois llama-cli com Llama 3.2 3B Instruct Q4_K_M GGUF. Inferência relatada ~22 s. Arquitetura híbrida: Java/cache primeiro, Llama assíncrono sob demanda, limites de concorrência e TPS. Não presumir RAM ilimitada.
- Wiki: sincronização Firestore/GitHub; problemas iniciais de artigos incompletos e alucinações. V5.2 teste relatado: 6/6 categorias, 49 artigos, /zio funcionando. Fontes devem ficar no diagnóstico interno, não nas falas.
- V5.3: fonte atual contém PrivateKnowledge.java; integração e comportamento em produção ainda precisam ser conferidos. Solicitados progresso real de sincronização e indicador de pensamento durante inferência.
- Biblioteca de conhecimento: Firestore com acesso restrito, identidade, lore e diálogos. Importação futura de Markdown via painel admin, com variantes, prévia, validação, deduplicação, IDs estáveis e índice local; não publicar conteúdo reservado no GitHub. Preferir documentos por intenção para escala. Validar regras e autenticação de leitura mínima.
- Personalidade pública: aventureira curiosa, companheira, corajosa, bem-humorada, olhos púrpura. Respostas naturais e curtas, sem jargão de plugins, sem inventar lore. EtherCraft é seu mundo; Minecraft é um RPG de tabuleiro na perspectiva dela. Armênia possui escola de magia. Não definir raça, idade ou poderes sem aprovação.
- Exemplos de testes: magia, identidade, estábulo (definição versus construção), ajuda ao jogador preso, saudações, cavalo/berrante, mineração em veia, derrubada de árvores, desconhecidos. Não confundir perguntas sobre o mesmo substantivo.

## V5.4 — requisitos aprovados, não equivalem a implementação
- Chamadas naturais no chat: “Zio, como aprendo magia?”, “Oi Zio, tudo bem?”, “Me ajuda, Zio!”, “@Zio onde fica a capital?”. Somente perto do NPC no mesmo mundo; bloquear durante tutorial e cenas roteirizadas. Raio inicial de 5 blocos é proposta configurável. Validar Java/Bedrock, NPC descarregado e integração Skript/NpcPlugin.
- /zio <pergunta> permanece global, inclusive à distância. /zioia restrito a administradores; /zioai é comando administrativo existente, manter como alias é proposta. /ziobot permanece independente.
- Reconhecer acentos ausentes, erros ortográficos, abreviações, plurais, sinônimos, vocativos repetidos e intenções. Exemplos: oq é magya, cm usa magias, to preso, onde fika armenia, como fasso um estabulo, qm é vc. Usar limiar de confiança e pedir esclarecimento quando necessário.
- Memória contextual por jogador, suporte e auditoria são itens planejados. Operações críticas exigem autorização humana; nenhuma execução arbitrária de console pelo modelo.
- Conversas locais visíveis aos próximos: proposta, não requisito confirmado. Não restringir /zio por distância.
- Checklist de planejamento foi marcado pelo usuário; isso não comprova execução técnica.

## Próximo passo
Inspecionar Engine.java, Narrative.java, PrivateKnowledge.java, Wiki.java, plugin.yml e integração do tutorial; implementar V5.4 em etapas, compilar no GitHub Actions e testar permissões, proximidade, variantes, cenas, desempenho e respostas. Confirmar versão do JAR instalado antes de substituir. Manter conteúdo administrativo reservado fora de repositórios públicos.

## Limites do registro
Resumo de continuidade, não transcrição integral. Resultados históricos são relatos de sessão; apenas estrutura e versão do código acima foram verificadas nesta gravação. Credenciais, dados pessoais e detalhes administrativos reservados foram omitidos.
<END UPDATE>
