# EtherCraft — Fauna customizada Java + Bedrock

## UPDATES

UPDATE > 15/12/26 - 00:24 - M001A

SESSÃO: K-20261215-032400Z-ethercraft-fauna
PROJETO E OBJETIVO: desenvolver futuramente cervos customizados a partir de cavalo/burro vanilla, mantendo representação funcional e visual para Java e Bedrock via Geyser/Floodgate.
BASE: discussão de planejamento no chat de 15/12/2026. Versões informadas pelo usuário: Java/Paper 26.2 e Bedrock 26.20; compatibilidade efetiva de plugins e cliente ainda não auditada.
AUTORIA E ORIGEM: o usuário propôs criar um cervo usando cavalo e exigiu paridade Java/Bedrock. As técnicas e extensões de comportamento vieram de sugestões do assistente, sem implementação nesta sessão.
DECISÕES E MOTIVOS:
- Tomar compatibilidade Java + Bedrock como requisito central, não presumir que renderizar no Java garante exibição no Bedrock.
- Reutilizar entidade quadrúpede vanilla (cavalo ou burro) como base de IA/pathfinding e hitbox; escolha final não decidida.
- Explorar duas vias: adaptar o visual usando pacotes compatíveis nos dois clientes, ou cavalo/burro invisível com representação 3D vinculada. A segunda requer validação cuidadosa do suporte de Item Display e mapeamento no Geyser.
- Não depender de técnicas exclusivamente Java com packets/modelos; isso é preferência de arquitetura, não prova de incompatibilidade universal de ArmorStand, Item Display ou ModelEngine.
- Analisar posteriormente fugir de jogadores e predadores, manadas, reprodução, alimentação, caça/loot, filhotes, chifres sazonais e integração ao AeternumSeasons. São ideias, não funcionalidades aprovadas ou prontas.
- Possíveis bases para outras espécies foram sugeridas informalmente: javali/porco, antílope/cavalo, leão/lobo etc. Não considerar validado.
VALIDADO: exigência de suporte Java + Bedrock expressa pelo usuário; referência de versões corrigida para 26.2 Java e 26.20 Bedrock. Nenhum arquivo de pack, modelo, Skript, plugin ou teste de cervo foi realizado nesta sessão.
PENDENTE:
- Checar documentação atual e versões efetivas de Paper/Geyser/Floodgate e mecanismos de modelagem.
- Testar cavalo vs. burro, animações, invisibilidade, escala, colisão, sons, montaria, interações e renderização no Java e no Bedrock simultaneamente.
- Definir assets e mapeamento específico para ambas as plataformas; substituir apenas a textura vanilla pode alterar TODOS os cavalos, não somente um cervo marcado com tag.
PRÓXIMO PASSO: criar protótipo isolado `ether_deer`, testar no Java e Bedrock, registrar screenshots e logs; definir arquitetura de renderização depois de validar.
VÍNCULOS: [índice](INDEX.md), [protocolo](../PROTOCOLO_SESSAO.md).
<END UPDATE>

## UPDATE > 15/12/2026 — revisão de arquitetura

DECISÃO DO USUÁRIO: adotar BetterModel (referido como Bettelmodels) e CraftEngine para o desenvolvimento futuro da fauna customizada. A abordagem anterior está desatualizada e deve ser preservada apenas como histórico, não como arquitetura vigente.
REQUISITO MANTIDO: paridade Java e Bedrock via Geyser/Floodgate. Não assumir suporte a modelos/animações sem testes.
PROPOSTA DE ESTUDO: cavalo vanilla como base de IA e hitbox; BetterModel para representação e animações; CraftEngine para recursos personalizados conforme APIs disponíveis; investigar mapeamento e packs Bedrock. A divisão de responsabilidades é proposta, não integração confirmada.
PRÓXIMO PASSO: auditar versões reais instaladas (as versões 26.2/26.20 acima são referências históricas), documentação e APIs de BetterModel, CraftEngine e Geyser; prototipar cervo isolado e validar nos dois clientes antes de expandir a fauna.
VALIDADO: apenas a escolha de ferramentas pelo usuário. Nenhum teste novo realizado.
<END UPDATE>

## UPDATE > 15/12/2026 — histórico do leão

CONFIRMAÇÃO DO USUÁRIO: o protótipo anterior do leão falhou na abordagem baseada em comandos vanilla. A causa técnica específica não foi recuperada; não atribuir a falha a BetterModel, CraftEngine ou Geyser. Preservar a possibilidade de reutilizar entidades vanilla como base de IA, com nova representação visual. Retomar o leão usando a nova arquitetura BetterModel + CraftEngine, com validação Java/Bedrock. Nenhum novo teste realizado.
<END UPDATE>


## UPDATE > 15/12/26 - horário não aferido - M001B

SESSÃO: K-20261215-fauna-moa-pig
PROJETO E OBJETIVO: consolidar descobertas anteriores sobre os primeiros protótipos de fauna customizada, Moa (montaria) e Treasure Pig (futuro companheiro), com paridade Java/Bedrock.
BASE: conversa de desenvolvimento anterior à ativação de 15/12; Paper 26.3, BetterModel 3.8.0-SNAPSHOT-553, CraftEngine 26.11, Geyser/Floodgate conforme contexto da sessão, não auditados novamente. A memória anterior estava incompleta quanto aos protótipos já testados.
AUTORIA: usuário confirmou testes em jogo, definiu mecânicas futuras e levantou hipótese de renomeação de ossos. Assistente propôs diagnóstico, testes e correções híbridas. Autoria dos assets não verificada.
VALIDADO POR RELATO DO USUÁRIO:
- Moa com galinha como entidade-base: montaria Java funcional; modelo original visível no Bedrock após override native_entity do CraftEngine; textura, proporções, idle e walk corretos. Porquinho permanece visível. Variante experimental moa.free não visível.
- Bedrock consegue atacar Moa, mas não aparece botão de interação; interação agachado e mirando hitbox falham. Não consegue montar; controles dependentes de montar ainda não isolados. Jogador Java montado aparece deslocado para observador Bedrock. Caixa preta da imagem anterior era bloco de barreira, não hitbox da Moa.
- Cabeça imóvel e sela invisível no Bedrock; voo/salto e mecanismos de sela e coloração ainda não validados. Sem travamentos/desconexões no teste final relatado.
DECISÕES E MOTIVOS:
- CraftEngine é a ponte de modelos Bedrock; preservar Java e conversão automática que funciona. Corrigir manualmente apenas elementos/referências defeituosos, sem reconstruir conteúdo integral nem criar JAR adicional antes de avaliar necessidade.
- Configuração relatada: custom-entity.integrations.bettermodel em display_entity, com override native_entity para bettermodel:treasure_pig, bettermodel:treasure_pig_walk, bettermodel:moa e bettermodel:moa.free. Workflow ethercraft-bedrock gera craftengine.cedata para extensão CraftEngine do Geyser. GeyserModelEngineExtension desativada no cenário testado.
- Não alterar pivot p_seat para compensar visual Bedrock antes de identificar causa, pois Java funciona.
HIPÓTESE DO USUÁRIO: renomeação de ossos funcionais (h_head, p_seat) para identificadores genéricos pode perder associações na conversão/sincronização. Relato de inspeção anterior de native_models.json do porquinho indicava h_head -> b2; não revalidado nesta sessão. Renomeação isoladamente não prova defeito; conferir referências, transformações, visibilidade, eventos e vínculos de passageiros. Desativar pack.use-obfuscation temporariamente é teste proposto, não solução validada.
ROADMAP DEFINIDO PELO USUÁRIO:
- Moa: colocar/retirar sela, troca de coloração, sons próprios; spawn natural no Aether e expansão para outros mobs da dimensão somente em fase posterior.
- Porquinho: futuro companheiro, variantes climáticas quente/temperada/fria como vanilla; interagir com porco segurando Baú do End para transformá-lo em porquinho com baú inspirado em Minecraft Dungeons. Preservar variante é proposta coerente a validar. Inventário, domesticação e seguimento ainda são propostas, não requisitos confirmados.
- Teste sonoro proposto: silenciar galinha-base via Silent:1b e reproduzir entity.cat.ambient; execução não confirmada.
PRÓXIMO PASSO: comparar moa.bbmodel, client.mcpack e craftengine.cedata atuais, auditar BetterModel e extensão CraftEngine/Geyser; conferir mapa de ossos e referências de animação, interação e offset de passageiro. Testar alterações isoladas sem prejudicar Java. Depois validar sela e variantes, companheiro e spawn.
LIMITAÇÕES: anexos anteriores parcialmente expirados; nenhum JAR, pack ou servidor foi reaberto/modificado nesta gravação. Estado atual de implantação não verificado independentemente. EtherMobs é apenas nome sugerido.
<END UPDATE>
