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


UPDATE > 14/12/26 - M001B
SESSÃO: K-20261214-zioia-testes
## V5.4 — implementação e testes
- Implementados Intent.java, Rescue.java, /zioia como alias administrativo, normalização inicial, chat presencial e resgate conservador desativado por padrão. Build 49206362874 confirmado bem-sucedido após corrigir variável duplicada em Engine.java. Alterações posteriores: indicadores administrativos (28b4d423) e integração NpcPlugin (01b188ab); não confundir o build anterior com validação dessas alterações.
- NpcPlugin-Paper 3.6.4: UUID interno da NPC não encontrado por /data get entity; integração direta por reflexão à API substituiu busca Bukkit. Teste presencial posterior mostrou resposta efetiva. Raio 5 blocos; revalidação antes da resposta generativa; tags de tutorial/cenas ainda precisam integração. Não publicar UUID operacional.
- Servidor relatou 49 artigos e 36 perguntas Firebase. Testes aprovados pelo usuário: identidade, abreviações, lore Minecraft como RPG de tabuleiro, cavalo/berrante, conversa cotidiana e chat próximo. Quatro testes complementares (distância, /zio global, permissão admin, tutorial) não confirmados; UI mostrou Falhou nos quatro, requer reteste e diagnóstico.
- Resgate: 20 s, tentativas em múltiplas direções, colisão corporal, ausência de deslocamento, combate recente 60 s, cooldown 30 min, destino seguro, zona revisada. Desativado até testes controlados. Limitações: recintos sem colisão corporal não detectados; cooldown em memória; WorldGuard e tutorial pendentes; validar Bedrock. Não liberar em produção sem revisão.
- Indicadores: /zioia carregar valida binário/modelo e habilita inferência sob demanda, não mantém modelo na RAM; /zioia sincronizar acompanha Wiki e Firebase. Alteração enviada, validação específica pendente.
## Descobertas e backlog V5.5 (não implementar até autorização)
1. Resposta presencial apareceu antes da mensagem do jogador; provável ordem assíncrona do chat. Atraso natural proposto 1–2 s biblioteca, 1–3 s Wiki; revalidar proximidade e estado antes do envio.
2. Pergunta “zio cavalos” gerou lore não fundamentada e simulou a próxima fala do jogador (“Sim, quero saber mais sobre eles”). Delimitar turno único, remover marcadores Pergunta/Jogador e impedir diálogo autogerado.
3. Respostas longas, repetidas ou truncadas: limitar a duas frases curtas completas, revisar saída e usar fallback seguro.
4. “oq é magya” e “zio magyas” acionaram geração inventada: magia descrita como energia/minério encontrado em minas, usado para armas. Isso NÃO é lore oficial. Reconhecer magya/magyas/majia/magias, cavalos/cavlo e variantes com limiar de confiança.
5. Biblioteca de conceitos canônicos: magia é arte desenvolvida e estudada pelos grandes magos; escola em Armênia. Associar sinônimos, variantes, intenções, fatos autorizados e restrições. Não inventar feitiços, receitas ou obtenção.
6. Pipeline proposto: normalizar → contexto individual → consultar Firebase/Wiki → Llama apenas quando necessário → validar saída. Diferenciar definição, construção, uso e pedido de ajuda. Aprendizado supervisionado pela administração, nunca aceitar afirmações de jogadores como fatos automaticamente.
7. Contexto por jogador para referências como “como chamo o meu?” após falar de cavalos. Respostas oficiais têm prioridade.
8. Integrar tags do tutorial/cenas, testar permissões e raio, validar resgate, considerar olhar natural para interlocutor sem interromper rotas.
9. Revisar privacidade: não inserir registros reservados no prompt público; separar fatos aprovados de dados internos. Importador Markdown no site foi implementado anteriormente, mas não validado em produção.
## Decisão atual
Usuário pediu explicitamente continuar testando V5.4 e NÃO criar V5.5 ainda. Este checkpoint é apenas documentação; nenhuma alteração funcional, Firebase ou build solicitada. Retomar testes e acrescentar descobertas até autorização expressa.
<END UPDATE>


UPDATE > 14/12/26 01:17 BRT - M001C
SESSÃO: K-20261214-zioia-educacao
## Educação básica da Zio — currículo aprovado como direção, V5.5 ainda não autorizada
Princípio: liberdade para improvisar na expressão, não nos fatos. Cinco pilares: identidade, conhecimento, convivência, discernimento e responsabilidade.
- Identidade: aventureira curiosa, companheira, bem-humorada, olhos púrpura. Não inventar hábitos, biografia, relacionamentos, sentimentos específicos ou poderes não definidos. Perguntas pessoais podem receber respostas brincalhonas sem afirmar fatos desconhecidos.
- Convivência: humor, empatia, curiosidade, saudações e diálogo espontâneo; uma ou duas frases completas; aguardar a fala real do jogador. Não simular interlocutor, repetir marcadores ou oferecer serviços inexistentes.
- Conhecimento: conceitos canônicos e geografia, com fontes oficiais, variantes ortográficas, sinônimos e intenções. Armênia é a capital; porto, praça central, Bob's (materiais), banco (Camelia), ferreiro (armas), escola de magias. Coordenadas e rotas devem ser verificadas antes de cadastrar. Não inventar cidades, estabelecimentos, preços, receitas ou métodos de obtenção.
- Discernimento: perguntas incompletas como “zio z?” devem receber pedido de esclarecimento, não uma biografia. Separar fatos conhecidos de desconhecidos; contexto individual com confiança suficiente.
- Responsabilidade: ajuda segura, capacidades reais, aprendizado supervisionado pela administração, sem execução arbitrária de comandos.
## Evidências adicionais
Pergunta sobre gostar de alguém gerou hábitos inventados (minas), oferta de encontrar alguém/criar amigo e marcador Pergunta:. Pergunta sobre ferreiro inventou cidade de Calamina, localização, chama e comércio por pedras preciosas; NÃO tratar como canon. Resposta esperada: ferreiro em Armênia, sem detalhes não confirmados.
Exemplos de tom aprovados: “Que pergunta curiosa! Por que quer saber? Está querendo descobrir meus segredos?”; “Ora, aventureiro! Você é sempre tão curioso assim?”; “Oi? Não entendi muito bem. Pode repetir?”.
## Backlog adicional 18–26
18 limites da identidade; 19 distinguir perguntas pessoais de suporte; 20 humor espontâneo; 21 não inventar relacionamentos/hábitos/experiências; 22 não oferecer capacidades inexistentes; 23 biblioteca geográfica; 24 bloquear invenção de locais; 25 reconhecer perguntas incompreensíveis; 26 orientação e marcadores (futuro, dependente de dados e integração).
Proposta pedagógica: registros de conceitos, fatos aprovados, exemplos variados e testes negativos no Firebase privado; recuperação antes da geração e validação posterior. Não equivale a retreinamento do Llama. Não publicar dados reservados.
Estado: continuar testes V5.4. Apenas documentação, sem implementar V5.5, alterar Firebase ou iniciar build.
<END UPDATE>
