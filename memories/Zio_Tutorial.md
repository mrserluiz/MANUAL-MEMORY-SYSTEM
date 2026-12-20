# EtherCraft — Tutorial da Zio no porto de Armênia

UPDATE > 15/12/26 - M001A

Sessão K-20261215-zio-porto. Checkpoint dos testes relatados em 06/12. O estado de produção não foi reinspecionado em 15/12.

- Sérgio definiu o comportamento: a anfitriã permanece disponível no porto para quem chega. Cada participante deve ver sua guia. Nome e balão indicam espera por interação entre as fases.
- Kaelon ajustou o Skript etherzio_balao.sk para usar o modelo CraftEngine `ethermoveis:icon_falas` como item_display por observador. Ler a rotação da entidade não acompanhava o giro visual da cabeça. Usar a direção do jogador próximo para orientar a NPC e o balão resolveu o giro no teste de Sérgio no porto.
- Sérgio confirmou que o balão apareceu no Bedrock. No mesmo teste, o celular não exibiu o nome e a chamada “Click em Mim” vistos no Java. O menu de escala Y alongou as letras. Ficou proposta uma textura de título para Bedrock, centralizada acima da cabeça e voltada para o observador.
- A configuração foi aplicada a Zio, Thorin (ferreiro) e Bob’s (lojista). A posição usa a largura e a altura dos olhos de cada NPC. Na última calibração desta conversa, o balão se aproximou do ombro em 2 pixels e subiu meio pixel na escala 16 × 16.
- Comandos administrativos: mirar no corpo a até 8 blocos e usar `/balaonpc` para cadastrar. `/alinfala` consulta X, Y e Z. `/alinfala y 0.03125` define só a altura em meio pixel acima da posição padrão. Os ajustes são absolutos em relação ao padrão e persistem por NPC. O console confirmou a recarga do script.
- Próximo teste: usar dois jogadores em fases diferentes. Conferir o anfitrião público, o balão da guia individual ao mudar de fase e o retorno do indicador quando ela volta a esperar. Verificar no celular se afastar-se e voltar duplica o balão. A confirmação visual no porto não cobre esses casos. O resultado do teste do título por textura também permanece em aberto.

<END UPDATE>

## UPDATE > 15/12/26 - M001B

SESSÃO: K-20261215-npc-guardiao-addon
PROJETO E OBJETIVO: preservar aprendizados do NpcPlugin para o tutorial e refinamento futuro do addon EtherNPCplus.
BASE: conversa histórica sobre Paper 26.2 e NpcPlugin de Eisi05; versão exata do JAR e código do addon não inspecionados nesta sessão.
AUTORIA: usuário definiu guarda fixo no portão, ataque exclusivo a mobs hostis e limite de perseguição; assistente sugeriu configuração de Goals e predicados.
VALIDADO POR RELATO DO USUÁRIO: o guarda atacou o jogador mesmo após tentativa com `[if entity @s[type=zombie]]`; posteriormente o menu Goals ficou inacessível. Causa não confirmada. Não tratar o predicado como solução validada.
DECISÕES E REQUISITOS FUTUROS: refinar EtherNPCplus para separar seleção de alvo, combate, patrulha e retorno ao posto. Guarda deve excluir jogadores e criaturas não hostis, respeitar área fixa independente da posição atual e retornar ao posto após combate. Para tutorial, preservar ações de clique, comandos como jogador e fases individuais; evitar que IA de combate interfira nos NPCs de atendimento. Considerar validação de predicados, recuperação de Goals inválidos, diagnóstico e configuração segura por NPC. São requisitos/propostas, não implementação confirmada.
PENDENTE: verificar código e versão real do NpcPlugin e do addon; identificar semântica do Target Predicate, prioridade de Goals e formato de persistência. Antes de editar dados, fazer backup e parar servidor; preservar skin, posição e demais configurações. Não há confirmação de recuperação do NPC nesta conversa.
PRÓXIMO PASSO: auditar addon EtherNPCplus e API do NpcPlugin, reproduzir falha em NPC de teste e validar filtro de hostis, limite territorial, retorno ao posto e ausência de regressão no tutorial em Java/Bedrock.
<END UPDATE>


## PENDÊNCIA DE TUTORIAL — 20/12/2026 — ZIO / FAUNA
- **Título:** Criação e Migração de Animais — proteção por cercas.
- **Status:** PENDENTE / NÃO IMPLEMENTADO. Não há confirmação de criação, publicação na Wiki ou instalação em NPC; não marcar como concluído até teste e confirmação.
- **Mensagem da ZIO:** manter animais de fazenda perto de cercas ou dentro de cercados; telhados, paredes e blocos comuns não garantem proteção contra migração/desaparecimento de fauna excedente. Animais nomeados, domesticados e vinculados a jogadores recebem proteção especial.
- **Implementação prevista:** tutorial inicial da ZIO no porto e artigo Wiki > Mecânicas; evitar prometer transporte físico de animais, pois remoção por controle populacional não é teleporte.
- **Dependência:** EtherFauna precisa reconhecer cercados fechados, inclusive animais no centro de recintos grandes, além do raio de 5 blocos de cercas. Validar proteção de claims e integrações antes da limpeza automática.
- **Parâmetros decididos:** raio 5 blocos; 8 animais soltos por chunk; 10 minutos; preview inicial; limpeza automática somente após homologação.
- **Consulta futura:** ao perguntar quais tutoriais faltam, incluir este como **pendente**, salvo confirmação posterior de criação, adição e teste.


## UPDATE 20/12/2026 — EtherFauna 0.3
Decisão do administrador que substitui o requisito anterior de recinto fechado. Uma única cerca a até 5 blocos do animal basta, inclusive no cocho. O centro de cercados grandes precisa de cercas próximas. Paredes e telhados sozinhos não garantem proteção. Tutorial da ZIO ainda PENDENTE de criação, inclusão e teste.
<END UPDATE>
