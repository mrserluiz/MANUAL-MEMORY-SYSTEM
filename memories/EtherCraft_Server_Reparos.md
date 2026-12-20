# EtherCraft — Server Reparos 2.0

UPDATE > 15/12/26 - 00:51 - M001A
SESSÃO: K-20261215-035100Z-server-reparos
BASE: conversa de manutenção; Paper 1.21.11, build 46 no log. Configurações e logs fornecidos pelo administrador; código dos plugins não inspecionado. Estado de implantação não verificado.

## Chat e identidade
- Objetivo: entrada [+]nome, saída [-]nome; usar custom-join-message e custom-quit-message no EssentialsX com {USERNAME}. server.properties não oferece essas chaves nativamente.
- Remover [default] mantendo [Membro] do LuckPerms e cores do NameColor.
- Formato original: '{DISPLAYNAME}: &f{MESSAGE}', group-formats vazio. Teste com {PREFIX}{DISPLAYNAME} duplicou [Membro]; {USERNAME} eliminou a cor do NameColor segundo o usuário. Preferir testar {DISPLAYNAME} sozinho e investigar add-prefix-suffix/change-displayname do Essentials, sem apagar metadados ou nicknames dos jogadores.
- NameColor: prefix vazio, nick-prefix vazio, mode auto, armazenamento yml. O til (~) pode vir de nickname-prefix do Essentials (padrão comum), não necessariamente do formato de chat; verificar antes de alterar.
- /ess reload para recarregar Essentials; evitar /reload global.
- Floodgate: username-prefix originalmente "."; proposta de valor vazio "" mantendo require-link: false. O usuário deseja remover somente o ponto, sem exigir conta Java. Reiniciar para aplicar. Nome sem ponto apareceu posteriormente no relato; não há confirmação independente do arquivo final. UUID distinto não impede conflitos em plugins baseados em nomes; testar autenticação, inventário e permissões. Linking vincula conta Bedrock a Java; require-link true pode impedir jogadores sem conta Java de entrar. Não ativar como solução cosmética.

## Diagnóstico
- Watchdog Paper: 10 s sem resposta; thread principal RUNNABLE em AeternumSeasons-2.9.jar, WinterWorldPainter.startupMeltStep linha 304, chamado por run linha 264 via CraftScheduler. Evidência de tarefa de degelo durante stall, não prova de causa raiz ou corrupção. Investigar JAR/config e perfil de desempenho; alterações de blocos Bukkit devem respeitar thread principal, com lotes limitados por tick. Não mover operações de mundo indiscriminadamente para async.
- Error Event genérico com identificador: origem não confirmada.
- HUD “No core active” acima da XP: provável ActionBar; plugin emissor não confirmado. Não confundir com BossBar no topo da tela. Investigar CoreStorm e outros plugins por texto literal, sem inventar chaves/comandos.

## Theosis — inventário de recursos a partir do YAML fornecido
- Mesa avançada: 9 bibliotecas de um tipo (quanta/etherna/arcana) desbloqueiam 40; dois tipos 9+9 desbloqueiam 60; três 9+9+9 desbloqueiam 80. Slots com níveis 5–7, 7–8, 9–10 e custos 40/60/80; tabela de custos níveis 6–10: 12/18/24/30/36. Semântica exata de XP depende do código.
- Gemas configuradas: ruby +0,5 dano; sapphire +0,05 velocidade de ataque; topaz teleporta drops de abate; emerald amplia sockets. Limite total 5; comentário indica 3 naturais, mas loot de bosses configura 1–5. auto_socket_if_missing false.
- IDs observados pelo usuário, funções NÃO confirmadas: crimson_steel, sunstone, bloodstone, moonstone, aegis_cistal, obsidian_shard, cut_emerald, peridot, aquamarine, void_cristal, whiter_shard, cut_ruby, cut_sapphire. Preservar grafia relatada; não inferir efeitos pelos nomes nem remover itens sem verificar receitas e código.
- Bosses ativos: janela 25–45 min, aviso 15 s, distância 32–50 blocos; mundo box excluído. Tipos skeleton, stray, wither skeleton, zombie, pillager, enderman. Escalas HP/dano por raridade de 1/1 até 2,2/2; encantamentos até nível 10; perks até 4 por item mítico. Anúncios chat, bossbar, feixe, glow, nome, som ativos.
- Elites: janela 45–60 min, chance 75%, até 2 esquadrões na área; bases zombie, pillager, villager; box excluído.
- Perks parametrizados: max_health, pegasus_mount, war_mount, endurance_mount, crit, dodge, lifesteal, chest_elytra, berserker_haste, nightwatch, lightweight, enemy_sense, lava_walk, auto_feed, flight, aqua_gills, fire_ward, stonebreaker, slayer_arthropod, slayer_illager, slayer_end, thorns_lite, scholar, scavenger, quickdraw, harvester, slayer_undead, ward, parry, ward_aura, bash, reflect, storm_slam, gravity_crush, overheat. Outros IDs em regras de raridade: clarity, torch_placer, flame_touch, swiftstep, stephigh, telekinesis, area_miner, chainsaw, snow_walk. Flight e chest_elytra exigem MYTHIC; area_miner e flame_touch compartilham grupo mining_mode.
- Loot mundial ativo: Overworld encantamentos 1–6, Nether 4–9, End 7–10; mochilas RARE/EPIC/MYTHIC de 36/45/54 slots, soulbound padrão, autopick desativado. Spawner de loot ativo, barris, distância mínima 128 blocos, chances por chunk 6/6/7%, filtragem modulo 6.
- Variantes: web_stalker, storm_rider, arcane_arcanist, brute, mariner, warlord, king, mummified, grabber, warpstalker, toxic, blight_knight, frostbound, venomflame, blooddrinker, rampager, ghastmare, gold_chieftain. Algumas chances elevadas (blooddrinker 100%, toxic/venomflame/rampager/ghastmare 50%) sujeitas a condições e limites. Loot de gemas base 1%. Rampager possui break_radius 2; verificar proteção de regiões.
- World tweaks ativos: crescimento extra de cana, frio, ventisca, calor visual, água congelada, conforto de fogueira, tempestade de areia. Avaliar sobreposição com AeternumSeasons.
- Estruturas ativas: vilas 12, templos 35, ruínas Nether 35, postos End 8 por mil chunks; limite 900 blocos/tick. Idioma pt_BR.
- Pontos de auditoria: rarity_rolls global não contém UNCOMMON; duas tabelas de raridade com pesos diferentes; contagens de loot mítico conflitantes (mínimo 2 vs countByRarity 1); retrofill global false mas configuração aninhada no End true, além de retrofit e end.end. Não assumir precedência sem código. Pesos não são necessariamente porcentagens.
- Próximo passo: obter JAR exato do Theosis e arquivos de idioma/receitas; mapear registro de itens, PDC, encaixes, efeitos, comandos e drops; testar em ambiente isolado antes de alterar economia ou produção.

<END UPDATE>


## UPDATE — 20/12/2026 — K-20261220-etherfauna
SESSÃO: retomada EtherCraft, controle de fauna e cavalos-esqueleto.
OBJETIVO: permitir ClearLaggEnhanced sem prejudicar fazendas, NPCs, montarias ou EtherPark; controlar animais de fazenda soltos e impedir geração artificial excessiva de cavalos-esqueleto sem eliminar a raridade vanilla durante tempestades.
DECISÕES DO USUÁRIO: preservar cavalo-esqueleto natural de tempestades e geração administrativa; bloquear apenas origem artificial atribuível ao AeternumSeasons após confirmação. NÃO usar skeleton-horse-thunder-spawn-chance: 0.0; NÃO instalar protótipo EtherFauna anterior que bloqueava toda geração.
PROPOSTA NÃO HOMOLOGADA: EtherFauna com preview/apply, raio inicial 10 blocos de cercas, até 6 animais soltos por chunk, máximo 60 remoções por ciclo, intervalo de 10 minutos e automático desativado. Preservar nomeados/domesticados e entidades de plugins e atrações; validar proteção real antes de exclusão.
VERIFICADO: repositório MANUAL-MEMORY-SYSTEM e memória canônica do AeternumSeasons-CustomETHER lidos via GitHub; manual do Aeternum descreve engenharia reversa histórica 4.5, não comprova mecanismo de spawn na 4.7. Busca GitHub por SKELETON_HORSE e migration no repositório Aeternum não retornou resultados; ausência não prova inexistência.
PENDENTE: obter JAR/config efetivos do AeternumSeasons 4.7 e três arquivos ClearLaggEnhanced (config.yml, module/entity-clearing/config.yml, module/mob-limiter/config.yml); localizar origem exata dos cavalos e validar regras no Paper. Não houve modificação no servidor ou teste de execução.
PRÓXIMA AÇÃO: inspecionar configs e classes de spawn, separar invocação plugin/armadilha vanilla, preparar Skript seguro com preview e testes antes de ativar remoção.


## UPDATE — 20/12/2026 — K-20261220-etherfauna-v02
RELATO DO USUÁRIO: preview EtherFauna mostrou elegiveis=300, protegidos=211, excedentes=83, removidos=0; apply mostrou elegiveis=301, protegidos=211, excedentes=84, removidos=60. FixLag reportou 43 entidades removidas. Captura de tela mostra grande população espalhada por vários chunks perto de propriedade GriefPrevention; a claim como causa de proteção ainda não foi comprovada.
PARÂMETROS APROVADOS: raio 5 blocos, 8 animais soltos/chunk, 10 minutos, automático somente após homologação, proteção de nomeados, domesticados, vinculados e sistemas. Diferenciar animais soltos em claim de animais realmente pertencentes ao jogador; não assumir que claim equivale a cercado.
REQUISITO CRÍTICO: reconhecer cercados FECHADOS mesmo quando o animal está a mais de 5 blocos de uma cerca; não apagar fazendas grandes, montarias, entidades de plugins, NPCs ou EtherPark. Manter cavalos-esqueleto fora da limpeza; Theosis 1.3 possui montaria Warsteed baseada em SkeletonHorse e cavalos vanilla de tempestade devem ser preservados.
ENTREGA LOCAL: EtherFauna_preview_v0.2.sk, rascunho conservador SOMENTE PREVIEW (apply bloqueado), analisa apenas world e vaca/ovelha/porco/galinha/cabra/coelho, exclui nomeados e próximos de cerca, calcula excedentes por chunk; NÃO reconhece ainda cercado fechado/GP/PDC, portanto não pode remover entidades. Não foi testado/recarregado no Paper, pode requerer ajuste de sintaxe. Arquivo entregue na conversa, não publicado no repositório nem instalado no servidor. Evitar coexistência com script antigo que registre /faunaclear.
PRÓXIMOS PASSOS: validar sintaxe no Skript 2.15.2 e log de /sk reload, comparar preview em local real, implementar detecção robusta de cercados fechados e vínculo de plugins, depois homologar apply e ciclo automático.


## UPDATE 20/12/2026 — EtherFauna 0.3
Decisão do administrador que substitui o requisito anterior de recinto fechado. Uma única cerca a até 5 blocos do animal basta, inclusive no cocho. O centro de cercados grandes precisa de cercas próximas. Paredes e telhados sozinhos não garantem proteção. Tutorial da ZIO ainda PENDENTE de criação, inclusão e teste.
Versão experimental .sk entregue para homologação. Só world, 8 soltos por chunk, claim GP comum informativa, regiões locais WG e claims administrativas preservadas. Preview, teste de uma remoção, apply e ciclo opcional de dez minutos com teto de 60, desligado ao recarregar. Sem bloqueio de cavalos. Não testado no Paper. Conferir FixLag Smart Clear e vínculos externos antes de ativar.
<END UPDATE>
