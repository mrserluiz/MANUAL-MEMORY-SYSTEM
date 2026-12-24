# EtherNPCplus — guardas e companheiros do EtherCraft

================================
UPDATES
================================

UPDATE > 16/12/26 - horário não aferido - M001A

SESSÃO: K-20261216-ethernpcplus-paper263
PROJETO E OBJETIVO: continuidade do addon EtherGuardNorth, renomeado EtherNPCplus, para orientação de vários NPCs e pose sentada em casa no Paper 26.3.
BASE: histórico desta conversa e relatório técnico da etapa de implementação; sem reexecução dos testes neste checkpoint. Não foi identificado repositório próprio de código. Memória dedicada ausente no índice antes deste registro.
AUTORIA E ORIGEM: Sérgio definiu requisitos e confirmou comportamentos no jogo; Kaelon implementou o addon e relatou as verificações locais. NpcPlugin-Paper é o plugin de terceiros de Eisi05. O addon não deve receber crédito pelo combate ou navegação nativos.

DECISÕES E MOTIVOS:
- Combate, patrulha, seguir jogador e voltar ao posto/casa continuam nos Goals do NpcPlugin-Paper. O addon somente orienta NPC ocioso no posto e aplica sentar/levantar opcional.
- EtherGuardNorth 1.1.1 corrigiu erro de reflexão: NpcManager.fromUUID retorna Optional<NPC>; desembrulhar antes de invocar métodos do NPC. Usuário confirmou funcionamento.
- Perfis independentes por nome e UUID evitam misturar postos dos guardas clonados. Clonar NPC exige conferir também o destino salvo no Goal de retorno, não apenas teleportar a entidade.
- Versão 1.2.0 adicionou sentar em casa e levantar ao sair ou iniciar caminhada/Goal ativo. Usar a altura real do piso no destino.
- Versão entregue: EtherNPCplus-1.3.0-Paper26.3.jar. Dependência NpcPlugin-Paper; api-version 26.3. Alias /guardlook preservado; comando principal /ethernpcplus e alias /enpcplus.
- Migração copia guards.properties ou guard.properties de plugins/EtherGuardNorth para plugins/EtherNPCplus sem apagar origem nem sobrescrever configuração nova existente. Não executar os dois addons juntos. Instalação nova começa sem NPC cadastrado.
- Configuração por NPC em guards.properties: npc-uuid, world-uuid, x/y/z, arrival-radius, yaw/pitch, sit-at-home e face-enabled. Um perfil com falha pausa isoladamente e pode ser retomado com recarregar.

COMANDOS:
- /ethernpcplus definir <nome> <UUID>: usa posição e direção do administrador.
- /ethernpcplus mirar <nome>: grava direção.
- /ethernpcplus sentar <nome> <UUID> <X> <Y> <Z>: configura casa para pose.
- /ethernpcplus sentar <nome> ativar|desativar
- /ethernpcplus listar ; remover <nome> ; recarregar.
- Norte: yaw 180 ou -180; pitch 0 para olhar nivelado.

VALIDADO:
- Usuário confirmou, nas etapas anteriores, patrulha em loop, matar zumbi e retornar à rota, ampliação para outros hostis e correção da orientação.
- Relatório da implementação 1.3.0: compilação com JDK 25 --release 17 contra bibliotecas reais Paper 26.3 build 236; API NpcPlugin-Paper 3.6.2 inspecionada.
- 38 verificações simuladas relatadas (31 de pose e 7 de migração), cobrindo transições, Goals ativos, persistência, permissões e migração.
- Teste local headless real relatado com Paper 26.3 e NpcPlugin-Paper 3.6.2: addon iniciou; migração e ambos comandos responderam; NPC real sentou no posto, levantou fora dele e sentou ao voltar; geração de pacote nativo de pose verificada.
- Não houve cliente Java ou Bedrock conectado nesse teste. Isso não confirma aparência visual nem instalação em produção.
- Artefato entregue inclui fonte completa e evidências de validação. SHA256: 28805da3eec13745cf8d972bda47114328ecb3de93668ee3e9b6cd450d293730.
- Library: EtherNPCplus-1.3.0-Paper26.3.jar, library_file_id libfile_ed30b3c8c9788191a69fe9c29a2340b7. Recuperar fonte do JAR se scratch não existir; não presumir que caminhos temporários continuam disponíveis.

APRENDIZADOS DE CONFIGURAÇÃO:
- Predicados de hostis usaram soma de testes [if entity @s[type=minecraft:...]] com resultado > 0; evitar depender de &&/|| sem verificar o parser. Área fixa pode multiplicar o resultado por um teste territorial.
- Ataque ALWAYS; patrulha/retorno LOW na configuração trabalhada. Revalidar conforme versão do plugin.
- Companheira: seguir enquanto jogador estiver disponível; voltar para casa quando ausente; limitar ataque por distância ao jogador ou à casa para evitar perseguição sem fim.
- Ações de clique: Comando de fala -> Esperar (tempo) -> próximo Comando. Observador dentro de Esperar é o nome de comando externo para liberar a espera, não o local da fala. Deixar Não Definido para espera por tempo.

PENDENTE:
- Confirmar instalação da 1.3.0 no EtherCraft e resultado visual em Java/Bedrock.
- Auditar separadamente os problemas de seleção de alvo/Goals descritos em Zio_Tutorial M001B. Não considerar resolvidos universalmente pelos testes de orientação/pose deste addon.
- Não implementar novos módulos de combate ou recuperação de Goals sem tarefa específica.
PRÓXIMO PASSO: com backup e servidor parado, retirar JAR EtherGuardNorth antigo, instalar EtherNPCplus mantendo pasta antiga para migração, iniciar e conferir /guardlook listar; testar orientação no posto, ataque/retorno nativos e pose com um NPC de teste.
VÍNCULOS: [Tutorial da Zio](Zio_Tutorial.md), registro M001B, que preserva incidente anterior distinto.

<END UPDATE>

UPDATE > 24/12/26 - 11:56 BRT - M001B
SESSÃO: K-20261224-retorno-adm-cerimonia
PROJETO E OBJETIVO: proposta de recepção temporária para uma antiga administradora que retorna ao EtherCraft; desfile entre via principal de Armênia e castelo com soldados, estandartes e fogos.
BASE: EtherNPCplus M001A; contexto relatado pelo usuário nesta sessão. Sem acesso direto ao servidor ou mapa da avenida.
AUTORIA E ORIGEM: usuário solicitou a cerimônia e exigiu remoção completa após o evento; planejamento técnico proposto por Kaelon, ainda não instalado nem validado.
DECISÕES E MOTIVOS: usar montagem transitória com NPCs marcados como exclusivos do evento, fileiras de guardas, estandartes rastreáveis e salvas de fogos disparadas ao longo do percurso. Preservar NPCs e construções existentes, decorações sazonais e demais mundos; incluir limpeza pontual e reversão segura. É uma proposta de implementação, ainda sujeita à aprovação do desenho exato.
VALIDADO: memória EtherNPCplus 1.3.0 descreve integração NpcPlugin-Paper, orientação individual e comandos existentes; não confirma instalação atual no servidor. Nenhum comando foi executado in-game.
PENDENTE: saber nome/apelido para anúncio, posições da via principal e do castelo, número/posições de guardas e cores heráldicas; verificar versão dos plugins instalados e mecanismo efetivo de spawn, fogos e remoção sem apagar entidades preexistentes.
PRÓXIMO PASSO: mapear portão, avenida e entrada do castelo; definir evento nomeado e preparar sequência de montagem, início e desmontagem testável, preferencialmente em lote e com backup de blocos alterados.
VÍNCULOS: EtherNPCplus M001A; Servidor_Reparos.md (precauções WorldEdit).
<END UPDATE>
