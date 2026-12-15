# EtherCraft — Tradução e localização de plugins

================================
UPDATES:
================================
UPDATE > 15/12/26 - 00:10 - M001A

SESSÃO: K-20261215-031000Z-localizacao
PROJETO E OBJETIVO: Localizar configurações e mensagens de plugins Minecraft do EtherCraft para português brasileiro (pt-BR), sem alterar comportamento.
BASE: MANUAL-MEMORY-SYSTEM, main; índice consultado, sem memória dedicada anterior. Artefatos fornecidos na conversa: commands.yml (Magic), english.yml (Oraxen), messages.yml (GriefPrevention). Versões dos plugins não confirmadas.
AUTORIA E ORIGEM: usuário forneceu os arquivos e definiu requisitos; assistente produziu tentativas de tradução. Autoria original dos arquivos não verificada.
DECISÕES E MOTIVOS:
- Traduzir integralmente mensagens visíveis, preservando chaves, hierarquia, indentação, comentários, Notes, placeholders, códigos de cor, escapes, comandos, permissões, identificadores e marcação MiniMessage/JSON. Não traduzir expressões regulares ou palavras-chave funcionais sem autorização específica.
- Preferir arquivo completo para download ou blocos copy and paste consecutivos, conforme pedido; somente o primeiro bloco contém a raiz YAML. Não omitir entradas nem resumir mensagens.
- Terminologia GriefPrevention: claim = terreno protegido; claim blocks = blocos de proteção; siege = cerco.
VALIDADO: usuário identificou que a tradução do GriefPrevention terminava em NoProfanity, enquanto o original termina em NetherPortalTrapDetectionMessage. Respostas anteriores omitiram entradas, Notes e placeholders; complemento posterior repetiu chaves e ainda omitiu mensagens. Magic e Oraxen também tiveram respostas incompletas. Não considerar nenhum desses resultados integralmente validado ou implantado.
PENDENTE: reconstruir a tradução do GriefPrevention a partir do messages.yml original, não concatenar os complementos anteriores. Conferir também Magic e Oraxen quando solicitado. Nenhum teste no servidor confirmado.
PRÓXIMO PASSO: ler o original integral, traduzir todos os valores humanos e comparar programaticamente caminhos de chaves, contagem de entradas, placeholders, comandos, marcação, comentários e ausência de duplicatas; validar parsing YAML. Entregar em blocos sequenciais ou arquivo completo, informando qualquer divergência e distinguindo validação estática de teste no servidor.
<END UPDATE>

UPDATE > 15/12/26 - M002A

SESSÃO: K-20261215-battlepass-gui
PROJETO E OBJETIVO: GoldenPot / localização dinâmica de ícones de GUI de plugins, inicialmente BattlePass Reloaded, em pt-BR, preservando função original.
BASE: https://modrinth.com/plugin/battlepass-reloaded ; EtherCraft Paper 26.3, Java + Bedrock; Skript 2.15.2, SkBee 3.24.0, Skript-LuckPerms 1.0.1-BETA, skript-particle 1.4.1 (informados pelo usuário).
AUTORIA: requisito e inspeção do item fornecidos pelo usuário; estratégias técnicas propostas pelo assistente.
CASO INICIAL: minecraft:enchanted_book, nome View Quests, lore Daily, Weekly & Lifetime goals!; tradução proposta: Ver Missões / Objetivos diários, semanais e permanentes! O usuário informou 15 componentes e listou 13: attribute_modifiers, break_sound, custom_name, enchantments, item_model, item_name, lore, max_stack_size, rarity, repair_cost, swing_animation, tooltip_display, use_effects. Valores completos e dois componentes restantes não fornecidos.
DECISÃO: usuário delegou a solução ao GoldenPot (Maestro), como evolução da localização de plugins; não criar plugin independente por padrão. Preservar material, modelo, componentes, dados persistentes, formatação, slot, ação de clique e comportamento do plugin. Priorizar configuração nativa quando disponível; caso contrário investigar tradução visual por pacote de inventário de saída, sem modificar o item autoritativo do servidor. Regras por plugin/menu/slot e assinatura do item, evitando alterações globais em inventários de jogadores. Considerar atualizações de slots e reabertura de menus, compatibilidade Geyser e reversibilidade.
VALIDADO: apenas descrição do item e requisito; nenhum script, integração ou teste de clique confirmado. Exemplos anteriores de Skript são hipóteses, não solução validada; não adotar varredura global periódica nem reconstrução de item com NBT legado display.
PENDENTE: obter versão/JAR e configurações do BattlePass, identificar título/menu/slot e dump completo dos componentes, verificar mecanismo de clique e possibilidades de localização nativa; avaliar API Paper e interceptação de pacotes compatível com 26.3 e Geyser.
PRÓXIMO PASSO: protótipo restrito ao ícone View Quests; comparar componentes antes/depois e testar abertura, clique, atualização, fechamento e reabertura em Java e Bedrock, sem alterar ações nem permitir retirada do ícone.
<END UPDATE>

## Escopo

Submemória do [Golden Pot](Golden_Pot_Poject.md), conforme decisão do usuário em 15/12/2026. O vínculo é organizacional; não confirma integração técnica.

Memória exclusiva de localização de plugins do EtherCraft, independente do site e dos projetos de desenvolvimento. Não registrar credenciais ou configurações privadas.
