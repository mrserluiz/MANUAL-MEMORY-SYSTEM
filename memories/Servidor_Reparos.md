# Servidor Reparos — EtherCraft

Memória central de diagnóstico, manutenção e reparos operacionais do servidor Minecraft EtherCraft (Paper, Java/Bedrock via Geyser/Floodgate).

## Escopo e regras
- Consolidar descobertas de conversas de reparo distintas em um histórico único, preservando data, contexto, testes, resultado e pendências.
- Não confundir relatos, hipóteses, sugestões de comandos e correções comprovadamente testadas.
- Não substituir as memórias próprias de desenvolvimento de plugins (Terra2, Aeternum, Golden Pot etc.); registrar aqui incidentes operacionais e referenciar projetos quando pertinente.
- Antes de ações destrutivas, criar backup ou testar em área pequena; conferir versão e sintaxe real do plugin.
- Não publicar IPs privados, credenciais, logs sensíveis ou dados de jogadores.

## Contexto de operação
- Servidor EtherCraft, Paper 26.2/26.3, hospedagem EnxadaHost; suporte Java e Bedrock com Geyser/Floodgate.
- Ambiente com WorldEdit/FAWE, FastAsyncVoxelSniper, Multiverse e plugins de geração/customização. Versões e lista exata de plugins devem ser verificadas em cada incidente.

================================
UPDATES
================================

UPDATE > 15/12/26 - horário não aferido - M001A

SESSÃO: K-20261215-consolidacao-reparos
OBJETIVO: unificar descobertas das instâncias de reparos do EtherCraft, iniciando pelos registros disponíveis nesta conversa.
BASE: histórico visível desta conversa sobre WorldEdit/FAWE, FastAsyncVoxelSniper e ferramentas; sem verificação direta no servidor ou nos JARs atuais.
AUTORIA E ORIGEM: o usuário relatou os testes e resultados; o assistente sugeriu comandos. Não presumir que sugestões foram validadas.

WORLD EDIT / FAWE — LIMPEZA E MÁSCARAS:
- Objetivo: apagar blocos de uma seleção preservando grass_block e materiais de madeira específicos (spruce_planks, dark_oak_planks, spruce_slab, dark_oak_slab).
- Foram sugeridas expressões de exclusão em //replace, incluindo !grass_block&!spruce_planks&!dark_oak_planks&!spruce_slab&!dark_oak_slab e variantes com #existing, além de //gmask.
- RESULTADO RELATADO: as tábuas continuaram sumindo, enquanto lajes permaneciam; outro teste retornou 0 blocos alterados. Logo, nenhuma dessas expressões deve ser considerada solução comprovada.
- PENDÊNCIA: inspecionar IDs reais dos blocos (inclusive possibilidade de stairs) e verificar a sintaxe de máscaras e operadores da versão instalada; testar em pequena seleção com //undo disponível.
- Para pintura de rochas, foram propostos pincéis /brush sphere com materiais variados e /mask stone,andesite,tuff; não há confirmação de sucesso.
- Para camada de grama, foi sugerido /brush cyl grass_block 5 1 com máscara; o disco horizontal não acompanha automaticamente a encosta.

FASTASYNCVOXELSNIPER / RELEVO:
- Objetivo: criar e suavizar montanhas sem remover volume excessivo.
- O usuário relatou que erode estava 'comendo' a montanha e considerou erode_blend inadequado.
- /b smooth foi interpretado como tamanho inválido em uma versão observada; lista de pincéis consultada não incluía brush 'smooth'.
- Foram sugeridos /b e smooth e /brush smooth 5 (este último do WorldEdit/FAWE), porém NÃO há teste de sucesso confirmado. Não reapresentar essas sugestões como comandos verificados do FAVS.
- PENDÊNCIA: confirmar comandos reais da build instalada e localizar o pincel de suavização que o usuário usava anteriormente.

FAWE — FERRAMENTA STACKER:
- Mensagem do plugin: 'Stack tool bound to Machado de Madeira. Run /tool unbind while holding the item to unbind it.'
- PROCEDIMENTO INDICADO PELO PRÓPRIO PLUGIN: segurar o machado vinculado e executar /tool unbind. A execução bem-sucedida ainda não foi confirmada.
- Outra mensagem: 'Invalid value for [mask]' indica máscara inválida; não atribuir o erro ao Stacker.

PRÓXIMOS PASSOS:
1. Confirmar versão de FAWE/FAVS e reproduzir os erros com seleção pequena.
2. Identificar IDs reais de tábuas/escadas/lajes antes de definir máscara de preservação.
3. Acrescentar novos incidentes e resultados comprovados das demais conversas de reparos como UPDATEs separados, sem duplicar registros.

<END UPDATE>
