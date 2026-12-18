================================
UPDATES:
========

UPDATE > 02/09/26 - 19:56 - M001A

# GOLDEN POT PROJECT — INICIALIZAÇÃO DO PROJETO

## OBJETIVO

Criar uma ferramenta complementar ao Rainbow responsável por comparar:

* o resource pack Bedrock principal e cumulativo do EtherTexture;
* uma nova saída Bedrock gerada pelo Rainbow;
* os custom mappings principais do Geyser;
* os novos custom mappings gerados pelo Rainbow.

O Golden Pot deve identificar somente conteúdos novos ou alterados e gerar uma nova versão atualizada do pacote principal sem destruir registros, arquivos ou estruturas já existentes.

O projeto nasce a partir do problema identificado durante a integração entre:

* EtherTexture;
* Rainbow;
* Geyser;
* CraftEngine;
* resource packs Java e Bedrock.

O Rainbow consegue converter novos conteúdos, porém uma nova varredura/conversão não necessariamente reproduz todo o histórico acumulado anteriormente.

Portanto, substituir diretamente o pacote ou os mappings principais por uma nova saída Rainbow pode causar regressões.

O Golden Pot deverá resolver esse problema utilizando atualização incremental.

---

## NOME DO PROJETO

Nome oficial:

`Golden Pot`

Origem do nome:

Referência ao “pote de ouro no fim do arco-íris”.

Rainbow gera a nova conversão.

Golden Pot coleta o conteúdo novo e incorpora ao pacote acumulativo.

---

## REPOSITÓRIO OFICIAL

Repositório oficial de desenvolvimento:

`https://github.com/mrserluiz/Golden_Pot_Poject`

Este repositório será considerado a fonte de verdade do código-fonte, arquitetura e releases do Golden Pot.

---

## MEMÓRIA DO PROJETO

Arquivo de memória:

`memories/Golden_Pot_Poject.md`

Repositório de memória:

`https://github.com/mrserluiz/MANUAL-MEMORY-SYSTEM`

A memória Golden Pot deve permanecer isolada de outros projetos, exceto quando houver dependência explicitamente registrada.

Dependências atualmente reconhecidas:

* EtherTexture;
* Rainbow;
* Geyser;
* CraftEngine.

Essas dependências não tornam suas memórias automaticamente parte do Golden Pot.

---

# PROBLEMA QUE ORIGINOU O GOLDEN POT

Durante a atualização do EtherTexture foi comparado:

```text
resourcepacks/EtherTexture Bedrock
```

com:

```text
resourcepacks/pack.testes.craft_engine
```

O primeiro representa o pacote Bedrock principal acumulativo.

O segundo representa uma nova saída criada pelo Rainbow depois da integração com CraftEngine.

Foi confirmado que a nova saída Rainbow:

* contém assets novos;
* contém novos mappings;
* contém novos modelos;
* contém novas animações;
* contém attachables novos;
* contém render controllers novos;

PORÉM:

também deixa de reproduzir alguns conteúdos existentes anteriormente no EtherTexture principal.

Logo:

```text
RAINBOW OUTPUT NOVO
!=
ESTADO COMPLETO DO ETHER TEXTURE
```

---

# PRINCÍPIO FUNDAMENTAL

Golden Pot não deve reconstruir o pacote principal do zero.

Golden Pot deve realizar:

```text
PRINCIPAL
+
NOVIDADES
-
DUPLICATAS
=
NOVO PRINCIPAL
```

Em outras palavras:

```text
Existing Pack
        +
Rainbow Output
        ↓
Golden Pot
        ↓
Merged Updated Pack
```

---

# REGRA DE SEGURANÇA

O Golden Pot NÃO deve editar destrutivamente o pacote original por padrão.

Fluxo desejado:

```text
PACK PRINCIPAL
        +
RAINBOW OUTPUT
        ↓
ANÁLISE
        ↓
PREVIEW
        ↓
MERGE
        ↓
NOVO OUTPUT
```

Exemplo:

```text
output/
└── EtherTexture-Bedrock-UPDATED/
```

O pacote original deve permanecer intacto até que a nova versão seja validada.

---

# CLASSIFICAÇÃO DE ARQUIVOS

Durante uma comparação, cada arquivo deverá receber um status.

Estados iniciais:

```text
ADDED
UNCHANGED
MODIFIED
CONFLICT
PROTECTED
REMOVED
```

Tradução funcional:

### ADDED

Arquivo existe somente na nova saída Rainbow.

Ação provável:

copiar para o novo pacote.

---

### UNCHANGED

Arquivo existe nos dois pacotes e é idêntico.

Detecção preferencial:

hash.

Ação:

nenhuma.

---

### MODIFIED

Mesmo caminho existe nos dois pacotes, porém o conteúdo é diferente.

Ação depende do tipo de arquivo e das regras configuradas.

---

### CONFLICT

Golden Pot não consegue determinar de forma segura qual conteúdo deve prevalecer.

Ação:

não sobrescrever automaticamente.

Exibir conflito para decisão.

---

### PROTECTED

Arquivo ou caminho explicitamente protegido.

Exemplo:

```text
textures/block/crop/
manifest.json
```

Ação:

não substituir automaticamente.

---

### REMOVED

Arquivo existe no principal, mas não aparece na nova conversão Rainbow.

IMPORTANTE:

ausência no novo Rainbow NÃO significa que o arquivo deve ser removido.

Por padrão:

```text
REMOVED → PRESERVAR
```

---

# COMPARAÇÃO DE ARQUIVOS

Arquivos binários e arquivos individuais deverão inicialmente ser comparados por:

```text
relative path
+
hash
```

Possível algoritmo:

```text
mesmo caminho + mesmo hash
→ UNCHANGED

novo caminho
→ ADDED

mesmo caminho + hash diferente
→ MODIFIED

somente no principal
→ PRESERVE
```

---

# JSONS ESPECIAIS

Alguns arquivos NÃO podem ser tratados como arquivos comuns.

Eles exigem merge estrutural.

Arquivos inicialmente reconhecidos:

```text
geyser_item_mappings.json
item_texture.json
terrain_texture.json
```

Possíveis arquivos futuros:

```text
geyser_block_mappings.json
geyser_skull_mappings.json
geyser_waypoint_style_mappings.json
```

---

# GEYSER ITEM MAPPINGS

Arquivo:

```text
geyser_item_mappings.json
```

Regra:

O arquivo principal é cumulativo.

Uma nova saída Rainbow é considerada fonte de novos registros, e não substituta integral do principal.

Exemplo:

Principal:

```json
"minecraft:echo_shard": [
  { "bedrock_identifier": "ether:item/ruby" },
  { "bedrock_identifier": "ether:item/sapphire" }
]
```

Novo Rainbow:

```json
"minecraft:echo_shard": [
  { "bedrock_identifier": "ether:item/new_gem" }
]
```

Resultado esperado:

```json
"minecraft:echo_shard": [
  { "bedrock_identifier": "ether:item/ruby" },
  { "bedrock_identifier": "ether:item/sapphire" },
  { "bedrock_identifier": "ether:item/new_gem" }
]
```

Regra:

```text
não duplicar
não apagar
adicionar novidades
```

---

# ITEM TEXTURE ATLAS

Arquivo:

```text
textures/item_texture.json
```

Golden Pot deverá comparar:

```text
texture_data
```

e preservar registros existentes.

Fluxo:

```text
texture_data PRINCIPAL
        +
texture_data NOVO
        ↓
MERGE
```

Se uma chave não existir:

```text
ADICIONAR
```

Se existir com exatamente o mesmo valor:

```text
UNCHANGED
```

Se existir com valor diferente:

```text
CONFLICT ou MODIFIED
```

Nunca apagar registros do principal simplesmente porque não aparecem na nova saída.

---

# TERRAIN TEXTURE ATLAS

Arquivo:

```text
textures/terrain_texture.json
```

Mesma estratégia de merge incremental.

Motivo:

o EtherTexture possui atualmente mappings de crops já testados e funcionando no Bedrock.

Uma nova conversão do Rainbow pode gerar versões diferentes desses arquivos.

Portanto, uma execução futura não deve sobrescrever automaticamente registros validados.

---

# CAMINHOS PROTEGIDOS INICIAIS

Primeira proposta:

```text
manifest.json
textures/block/crop/
```

Possibilidade de configuração futura:

```json
{
  "protected_paths": [
    "manifest.json",
    "textures/block/crop/"
  ]
}
```

---

# MANIFEST

O `manifest.json` principal representa a identidade do resource pack Bedrock.

Uma nova saída Rainbow normalmente recebe:

* novo nome;
* novo UUID;
* nova versão;
* novo module UUID.

Golden Pot não deverá substituir automaticamente o manifest principal.

Possível comportamento futuro:

```text
preservar UUID
preservar identidade
incrementar version
```

---

# ARQUITETURA INICIAL PROPOSTA

```text
GoldenPot/
│
├── scanner/
│   ├── PackScanner
│   └── HashComparator
│
├── merger/
│   ├── FileMerger
│   ├── GeyserItemMappingMerger
│   ├── ItemTextureMerger
│   └── TerrainTextureMerger
│
├── rules/
│   └── protected-paths.json
│
├── reports/
│
├── output/
│
└── ui/
```

Esta arquitetura ainda é PROPOSTA e pode mudar durante o desenvolvimento.

---

# FLUXO DE USO DESEJADO

Interface conceitual:

```text
Golden Pot
│
├── Principal Pack:
│   [ selecionar pasta ]
│
├── Rainbow Output:
│   [ selecionar pasta ]
│
├── Principal Mappings:
│   [ selecionar pasta ]
│
├── Rainbow Mappings:
│   [ selecionar pasta ]
│
└── [ ANALISAR ]
```

Resultado:

```text
New files: 74
Unchanged: 29
Modified: 4
Conflicts: 2
Protected: 12
```

Depois:

```text
[ GERAR NOVO PACK ]
```

---

# RELATÓRIO

Cada execução deve idealmente gerar um relatório.

Exemplo:

```text
Golden Pot Merge Report

ADDED: 74
UNCHANGED: 29
MODIFIED: 4
MERGED JSON ENTRIES: 41
CONFLICTS: 2
PROTECTED: 12
REMOVED: 0
```

Objetivo:

permitir auditoria e reversibilidade.

---

# VERSÕES PLANEJADAS

## V0.1 — Comparator

Objetivo:

comparar dois packs sem alterar nenhum arquivo.

Funções:

```text
scan de diretórios
comparação por caminho
hash dos arquivos
classificação de diferenças
relatório
```

Status:

`NÃO IMPLEMENTADO`

---

## V0.2 — Merge Engine

Objetivo:

gerar uma nova pasta combinada.

Funções previstas:

```text
copiar ADDED
preservar UNCHANGED
não apagar arquivos antigos
proteger paths
detectar conflitos
```

JSONs prioritários:

```text
geyser_item_mappings.json
item_texture.json
terrain_texture.json
```

Status:

`NÃO IMPLEMENTADO`

---

## V0.3 — Rainbow Integration

Objetivo:

avaliar integração mais direta com o Rainbow.

Possibilidades:

```text
ferramenta companion
addon
fork
biblioteca compartilhada
integração via output
```

Nenhuma abordagem está confirmada ainda.

Status:

`NÃO IMPLEMENTADO`

---

## V1.0 — Golden Pot

Objetivo final:

ferramenta utilizável para atualização incremental do EtherTexture Bedrock e mappings do Geyser.

Fluxo:

```text
Rainbow
   ↓
Golden Pot
   ↓
EtherTexture atualizado
```

Status:

`PLANEJADO`

---

# RELAÇÃO COM O RAINBOW

Golden Pot não pretende inicialmente substituir o Rainbow.

Rainbow permanece responsável pela conversão:

```text
Java
→
Bedrock/Geyser
```

Golden Pot será inicialmente responsável por:

```text
Rainbow Output
+
Existing Bedrock Pack
→
Safe Incremental Merge
```

Isso reduz significativamente a necessidade de realizar novamente varreduras manuais de todo o catálogo.

---

# RELAÇÃO COM ETHERTEXTURE

EtherTexture continua sendo o pacote acumulativo principal.

Golden Pot funciona como ferramenta de manutenção/atualização.

Conceito:

```text
EtherTexture
      ↑
Golden Pot
      ↑
Rainbow
```

---

# RELAÇÃO COM CRAFTENGINE

CraftEngine pode gerar novos:

* custom items;
* custom blocks;
* furniture;
* equipment;
* modelos;
* resource packs Java.

Rainbow converte esses conteúdos para Bedrock/Geyser.

Golden Pot deverá então detectar o que essa nova conversão adicionou e mesclar somente as novidades no EtherTexture acumulativo.

---

# DESCOBERTAS QUE MOTIVARAM O PROJETO

Durante uma comparação real foi observado:

A principal `EtherTexture Bedrock` continha assets antigos válidos que não estavam presentes na nova saída Rainbow.

Ao mesmo tempo, a nova saída continha:

```text
render_controllers/
novas animations
novos attachables
novos models
textures/block/custom/
textures/entity/
textures/item/custom/
```

Portanto:

substituição integral = risco.

Merge incremental = estratégia desejada.

---

# PRINCÍPIO DE DESENVOLVIMENTO

Golden Pot deve priorizar:

```text
PRESERVAÇÃO
PREVISIBILIDADE
REVERSIBILIDADE
AUDITORIA
```

Antes de automação agressiva.

Quando houver dúvida:

```text
não sobrescrever
→ reportar conflito
```

---

# ESTADO ATUAL

## CONFIRMADO

* Nome do projeto: Golden Pot.
* Repositório oficial definido.
* Arquivo de memória definido.
* Problema técnico que originou o projeto confirmado.
* EtherTexture será tratado como estado principal acumulativo.
* Rainbow Output será tratado como fonte de novidades.
* Merge deverá ser incremental.
* Arquivos antigos não devem ser apagados por ausência em uma nova conversão.
* JSONs agregadores exigem merge semântico.
* Manifest deve ser protegido inicialmente.
* Saída deve preferencialmente ser gerada em nova pasta.
* Comparação por caminho + hash é adequada para a primeira versão.

## NÃO IMPLEMENTADO

* Código do Golden Pot.
* Linguagem de programação final.
* Interface gráfica.
* CLI.
* Algoritmo completo de conflito.
* Integração direta com Rainbow.
* Cache persistente.
* Sistema de plugins/addons.
* Build/release.

---

# PRÓXIMO PASSO

Definir o escopo técnico do:

```text
Golden Pot v0.1
```

e escolher:

```text
linguagem
estrutura do repositório
formato de configuração
algoritmo de scan
algoritmo de hash
formato do relatório
CLI ou GUI inicial
```

A primeira versão deverá apenas analisar e reportar diferenças, sem modificar os arquivos originais.

<END UPDATE>

UPDATE > 13/12/26 - sessão K-20261213-maestro - M002A

SESSÃO: K-20261213-maestro
PROJETO E OBJETIVO: GoldenPot — AtherAnvil (módulo interno) e Maestro de encantamentos CE/SE/vanilla; continuidade EtherCraft Paper 26.3 Java+Bedrock.
BASE: `mrserluiz/Golden_Pot_Poject`, branch `main`; relatório técnico da sessão em https://github.com/mrserluiz/Golden_Pot_Poject/blob/main/docs/ATHERANVIL_MAESTRO_2026-12-13.md. O repositório registra Rebirth 0.3.0 em planejamento; as builds 0.8.0 a 0.8.5 citadas foram artefatos da conversa e NÃO foram verificadas/versionadas como releases nesse `main`.

DECISÕES E MOTIVOS:
- GoldenPot é o Maestro, um JAR; AtherAnvil e eventual EnchantRouter são módulos INTERNOS. Não duplicar motores de renderização nem separar o plugin.
- Estender a bigorna para vanilla, CrazyEnchantments (CE), SuperEnchants (SE) preservando lore, probabilidades, compatibilidade, XP, NBT, Theosis, Java e Bedrock.
- Encantamentos homônimos NÃO são necessariamente equivalentes: Berserk CE no machado (força/fadiga por chance) difere de Berserk SE no peitoral (força ao receber dano). Lore: civilizações distintas inventaram soluções semelhantes; não apagar históricos nem bloquear apenas por nome.
- CE conserva nomes/texturas; SE recebeu aprovação para 18 aliases visíveis: Berserk→Bloodrage; Overload→Soulguard; Ninja→Shipudem; Lightweight→Windstep; Enlightened→Wisdom; Freeze→Cryostasis; Fortify→Ironwill; Adrenaline→Desperation; Shockwave→Repulsion; Harvester→Abundance; Venom→Toxic Blade; Blindness→Darkveil; AutoSmelt→Pyroforge; Lightning→Thunderstrike; Decapitation→Headhunter; Confusion→Mindwarp; VeinMiner→Earthpulse; Tiller→Earthshaper. Preservar IDs internos; aliases ainda NÃO aplicados.
- VeinMiner tem 3 origens informadas: CE, SE Earthpulse e plugin independente. APROVADO: livros preservam identidade e textura, mas AO APLICAR o Maestro roteia o efeito ao motor VeinMiner independente; evitar execução tripla. JAR/API desse terceiro plugin e regras de conversão de níveis ainda faltam.
- PDNs `CrazyEnchantments(1).pdn` e `SuperEnchants(1).pdn` recebidos (16×16, multicamada); extrair camadas automaticamente, não exigir exportação manual; livros SE sem textura usam genéricos provisórios. Renderização/catálogo de camadas ainda NÃO executados.

VALIDADO / EVIDÊNCIAS:
- Inspeção estática dos JARs anexados: 105 entradas CE e 130 definições YAML SE por default, 18 nomes homônimos (não equivale a 'todos ativos').
- Paper registrou resultado válido slot 2 em teste diamante + Sharpness V (custo 5), mas Bedrock mostrava X vermelho; Topaz original operou em combinações pontuais. Problema vanilla Bedrock NÃO comprovadamente resolvido.
- Série experimental de investigação relatada: GoldenPotScan 0.7.x; GoldenPot 0.8.0 alpha, 0.8.1 ForceOutput (ineficaz), 0.8.2 DeepInspector, 0.8.3 Forensics, 0.8.4 VanillaBridge (ainda falhou no teste), 0.8.5 Stable-RC (arquivo presente, validação integral pendente). GoldenClone não resolveu o caso e foi suspenso. Extensão CraftEngine-Geyser EtherFix-05 removeu erros binários observados e permitiu Topaz + Disarm III, sem corrigir o vanilla em todos os casos.
- Não houve nesta sessão patch de CE/SE, extração PDN, implementação EnchantRouter, implantação no servidor nem commit de código do AtherAnvil; somente registro documental.

PENDENTE:
- Identificar e inspecionar o plugin VeinMiner independente; comparar mecânicas e mapear níveis.
- Depurar transação/resultado da bigorna Bedrock em survival com logs e pacotes, conferir 0.8.5 RC.
- Validar aliases SE em configs reais, migrar preservando encantamentos aplicados, impedir colisões.
- Extrair sprites PDN e construir catálogo de livros/placeholder.
- Conciliar código-fonte da série 0.8.x com branch de documentação/projeto, sem reescrever Rebirth.

PRÓXIMO PASSO: obter JAR/config do VeinMiner independente, analisar mecanismo de integração e, em paralelo, fixar matriz de testes controlados de AtherAnvil Bedrock; usar o relatório técnico do GoldenPot como checklist.
VÍNCULOS: https://github.com/mrserluiz/Golden_Pot_Poject/blob/main/docs/ATHERANVIL_MAESTRO_2026-12-13.md

<END UPDATE>

UPDATE > 13/12/26 - sessão K-20261213-maestro - M002B

ADENDO PRIORITÁRIO: sistema universal de GUI do GoldenPot. Usuário confirmou a importância de documentar a proposta. Ver seção 7 do relatório técnico: https://github.com/mrserluiz/Golden_Pot_Poject/blob/main/docs/ATHERANVIL_MAESTRO_2026-12-13.md#7-sistema-universal-de-gui--prioridade-de-arquitetura-adendo

- Um módulo interno (nome provisório GuiBridge), sem plugin separado; interfaces Java/Bedrock adaptadas à plataforma, regras e transações autoritativas compartilhadas.
- AtherAnvil é primeiro caso: aparência vanilla, campo editável de nome, slots funcionais de equipamento/material/resultado, preview, XP, reparo, desgaste, compatibilidade CE/SE/vanilla/Theosis, preservação de componentes e texturas.
- Segurança: validação no servidor, cobrança/consumo únicos, proteção contra dupe, retorno de entradas não utilizadas em fechamento/desconexão/falha; tratar inventário cheio, toque, arraste e cliques rápidos.
- Investigar Geyser e fluxo de renomeação, JSON UI Bedrock, BedrockGUI/Cumulus e GeyserExtrasFork; JSON UI não cria lógica transacional e formulários não equivalem automaticamente a slots reais. Não incorporar BetterBedrockMenus sem auditoria.
- Manter bigorna nativa quando funcional; alternativa por plataforma quando necessária. Infraestrutura universal é frente importante, com possíveis usos futuros em lojas, NPCs, acessórios e inventário expandido.
- Status: arquitetura proposta, não implementada. Próximo passo: POC controlada de interface/transações em survival Java e Bedrock, comparar opções e validar antes de expandir.

<END UPDATE>

UPDATE > 13/12/26 - sessão K-20261213-maestro - M002C

Decisão: GoldenPotGen deixa de ser plugin separado na arquitetura planejada e integra o Maestro como API complementar interna quando CraftEngine ou provedor especializado não atender à entrega desejada. Priorizar provedor, evitar registros duplicados, validar fallback e rollback. JAR 0.2.0-preview inspecionado: Resources, BedrockBridge e classes com.thiccindustries.debugger presentes; não incorporar binário sem auditoria, recuperar fonte legítima e reconstruir limpa. Não há comprovação de comprometimento nem implementação nova. Próximo passo: auditar fonte e definir contrato de capacidades/fallback. Relatório: https://github.com/mrserluiz/Golden_Pot_Poject/blob/main/docs/ATHERANVIL_MAESTRO_2026-12-13.md

<END UPDATE>

UPDATE > 15/12/26 - M002D

SESSÃO: K-20261215-glacialis
PROJETO: GoldenPotScan — Entity Model Bridge / Glacialis, Coração do Inverno.
BASE: sessão de desenvolvimento de outubro de 2026; GoldenPotScan 0.5.0 experimental, BetterModel 3.5.1-SNAPSHOT-526 Paper, AeternumSeasons 4.7, Paper 26.2 à época. Não substituir as versões mais recentes do GoldenPot por essa build antiga.
DECISÕES: usuário quer substituir exclusivamente a aparência do boss Glacialis do AeternumSeasons, preservando IA, vida, dano, drops e hitbox do Wither original. Withers comuns e outros bosses devem permanecer intactos. Usar GoldenPotScan como ponte visual, API pública do BetterModel como dependência opcional, sem modificar JARs externos. Diagnóstico pertence ao projeto independente Plugnostics-Hub.
VALIDADO NA SESSÃO: modelo Blockbench Glacialis_original.bbmodel, ID BetterModel glacialis_original. Textura inicialmente roxa/preta; build.zip instalado manualmente no cliente resolveu. /bm spawn glacialis_original mostrou o modelo independente, pequeno mas funcional. Usuário decidiu manter tamanho atual para testes e editar Blockbench depois. Teste /execute as @e[type=minecraft:wither,distance=..30] run say WITHER ENCONTRADO confirmou presença de Wither perto do boss. /bm spawn não vincula modelo ao boss existente.
IMPLEMENTAÇÃO RELATADA: build experimental GoldenPotScan-0.5.0.jar com EntityModelBridge e regra inicial ZOMBIE + nome Glacialis; compilação relatada, aplicação em servidor não validada. Não presumir que versões posteriores preservam esse módulo: conferir código atual.
PENDENTE: inspeção anterior do AeternumSeasons-4.7.jar relatou FrostBossManager, chave PDC glacialis_boss, nome §bGlacialis, Coração do Inverno e frost_variant; detalhes não reinspecionados nesta retomada, confirmar namespace, tipo/valor PDC e nome real antes de implementar. Regra proposta: WITHER + nome exato sem formatação + PDC confirmado. Não usar correspondência por tipo isolado. Ocultar visual vanilla apenas após aplicação bem-sucedida; restaurar ao remover modelo; tratar spawn, carregamento, morte e reload. Escala visual 1.0 no teste; não alterar atributo scale/hitbox. Não remover resource pack existente do server.properties (outros assets dependem dele). Compatibilidade Bedrock não validada.
PRÓXIMO PASSO: recuperar modelo original e código atual do GoldenPot, verificar API BetterModel e identificação real do boss, implementar/portar regra seletiva e testar primeiro mob controlado, depois Glacialis e Wither comum lado a lado. Não invocar boss automaticamente.
AUTORIA: decisões e testes de jogo do usuário; implementação experimental e investigação relatadas pelo assistente; autoria dos plugins externos permanece com respectivos criadores. Nenhum binário externo alterado nesta retomada.

<END UPDATE>

UPDATE > 15/12/26 - 00:56 - M002E

SESSÃO: K-20261215-035600Z-etherbridge-legado
PROJETO E OBJETIVO: Registrar a proposta histórica EtherBridge e sua relação com o GoldenPot/Maestro, sem criar arquitetura concorrente.
BASE: conversa EtherCraft/CrazyEnchantments; memória Golden_Pot_Poject.md em main consultada nesta retomada, incluindo M002A–M002D. Referência de código atual do GoldenPot não inspecionada nesta sessão.
AUTORIA E ORIGEM: usuário escolheu o nome EtherBridge, pediu experiência mais vanilla, aplicação dos livros exclusivamente na bigorna e futuras integrações entre plugins. Assistente propôs uma ponte modular; não há build do EtherBridge confirmada.
DECISÕES E MOTIVOS: EtherBridge era proposta de plugin central de interoperabilidade. O primeiro módulo, Anvil, deveria reconhecer livros CrazyEnchantments, impedir aplicação por arraste no inventário, aplicar pela bigorna vanilla com renomeação, custo de XP, reparo/durabilidade, limites, compatibilidade e probabilidades, preservando encantamentos e dados de itens. Suporte pretendido a Java e Bedrock/Geyser. RecipeCrafter foi citado como referência de receitas sem suporte a anvil. Posteriormente, decidiu-se conceitualmente não duplicar núcleos: aproveitar requisitos no GoldenPot Maestro/AtherAnvil já registrado em M002A/M002B. Esta conversa NÃO autoriza substituir a implementação atual nem prova que todos os requisitos estejam implementados.
VALIDADO: usuário confirmou tradução pt_BR do CrazyEnchantments e correção anterior do limite base de encantamentos de 0 para 3. Nesta conversa foram enviados RecipeCrafter.jar e CrazyEnchantments-26.1.2-cbdc13d.jar; análise anterior relatou CEBook, PreBookApplyEvent e BookApplyEvent, mas as assinaturas/semântica não foram reinspecionadas nesta retomada. Nenhuma build EtherBridge foi produzida ou testada; nenhuma bigorna CE Java/Bedrock foi validada nesta conversa.
PENDENTE: verificar código atual de AtherAnvil e configuração CE; confirmar bloqueio seguro do arraste, aplicação por API, transações de XP/itens e comportamento Geyser; comparar requisitos históricos com testes mais recentes do Maestro. Os JARs antigos podem precisar ser reenviados para inspeção.
PRÓXIMO PASSO: continuar no GoldenPot existente, comparar esta lista com o relatório ATHERANVIL_MAESTRO_2026-12-13.md e executar matriz de testes Java/Bedrock sem criar EtherBridge independente.
VÍNCULOS: M002A e M002B; https://github.com/mrserluiz/Golden_Pot_Poject/blob/main/docs/ATHERANVIL_MAESTRO_2026-12-13.md

<END UPDATE>

UPDATE > 15/12/26 - M002F

SESSÃO: K-20261215-ethertexture-goldenpotscan-legado
CLASSIFICAÇÃO: HISTÓRICO ANTECESSOR — não representa o estado atual nem uma ordem de retomar builds antigas.
BASE: conversa de novembro de 2026, EtherCraft Paper 26.3, GoldenPotScan 0.5.0, EtherTexture Java 0.1.5 e Bedrock 0.0.9.2 experimental. Em 15/12/26 o usuário confirmou que o padrão atual é superior, com melhor integração entre plugins clientes; prevalecem a arquitetura Maestro e os registros atuais M002A–M002C. Não reintroduzir arquitetura legada nem substituir builds atuais.
DESCOBERTAS E TESTES:
- Conflito real de resource packs: após desativar o envio do pacote oficial elMakers Magic via default_resource_pack: "" no config.yml, o usuário confirmou que as texturas das bebidas BreweryX voltaram. Lição: verificar sobreposição de seletores/modelos e distribuição automática antes de atribuir falha ao plugin de CMD.
- GoldenPotScan antigo tinha item-manager.enabled: false, enchanted-books: true; livro Saque I inicialmente sem CMD. Após investigação, foi relatado CMD 2418 para Saque. A análise anterior relatou que o registro antigo usava CMD por tipo de encantamento (faixa 2400+) enquanto o pack Java usava modelos por encantamento e nível (1–125). Esses detalhes binários não foram reinspecionados nesta retomada. Lição: contrato único entre catálogo, componentes dos itens, seletores Java e mappings Bedrock; distinguir tipo, nível e origem, inclusive CE, sem alterar IDs arbitrariamente.
- Preservar nomes e descrições Bedrock ao corrigir aparência Java; separar apresentação por plataforma da lógica de identidade e integração. Bebidas funcionais não deveriam ser renumeradas sem evidência.
- Plantações Aeternum apareciam com texturas originais no Java mesmo com EtherTexture 0.1.5 ativa, confirmado pelo usuário. Comparação anterior relatou assets Aeternum idênticos entre Java 0.1.2 e 0.1.5; não reinspecionada agora. Sobreposição de packs ou caminhos de modelos eram hipóteses, não diagnóstico confirmado.
- Bedrock: bloco de luz aparecia como arroz; suspeita histórica de conflito de carrier block/mapping. Não confirmado qual registro causava o problema; não aplicar transparência global nem remover mappings de crops às cegas.
- Bedrock 0.0.9.2 experimental incluiu recursos de bolo e balões comemorativos, sem associação funcional validada a entidades/itens. Centralização de assets e mappings cumulativos era objetivo; não confundir presença de geometria com integração funcional.
ESTADO HISTÓRICO: nova build de correção do GoldenPotScan 0.5.0 foi solicitada, mas não concluída nem validada nesta conversa. Não tratar essa pendência como tarefa atual. Não houve alteração de código ou binários nesta retomada.
AUTORIA: observações em jogo, decisão de retirar pack Magic e direção arquitetural atual fornecidas pelo usuário; diagnósticos e propostas técnicas anteriores do assistente, com limites de verificação acima.
APROVEITAMENTO ATUAL: conservar aprendizados de conflitos, contratos de identidade visual e integração Java/Bedrock como critérios de regressão do Maestro; priorizar provedores especializados e integração atual. Verificar código e testes contemporâneos antes de reutilizar qualquer CMD, mapping ou configuração histórica.
VÍNCULOS: M001A, M002A–M002C; memória EtherTexture no repositório AeternumSeasons-CustomETHER.

<END UPDATE>


UPDATE > 15/12/26 - M002G

SESSÃO: K-20261215-aeternum-crop-bridge
OBJETIVO: integrar a aparência de culturas Aeternum ao GoldenPot Maestro e CraftEngine, sem duplicar a lógica agrícola.
AUTORIA: usuário propôs vincular sementes, crescimento e remoção a um suporte visual e decidiu transferir a solução ao GoldenPot/CraftEngine; assistente propôs arquitetura e critérios de sincronização. Aeternum e CraftEngine são projetos de terceiros.
EVIDÊNCIA HISTÓRICA: memória Aeternum 4.5/Paper 26.2 registra culturas renderizadas por minecraft:tripwire e assets/minecraft/blockstates/tripwire.json, modelos tomato_stage_0–3 e onion_stage_0–3, block/cross; sementes beetroot_seeds + CMD 2301 e wheat_seeds + CMD 2302. Classes CropGrowthService, SeasonalCropGrowthListener e SeasonalCropConfig identificadas anteriormente; controlador exato de culturas customizadas, identidade persistida e eventos/API ainda não confirmados. Não confundir CMD de item com estado de bloco. Não houve novo teste, inspeção de JAR ou implementação nesta sessão.
DECISÃO: Aeternum permanece fonte de verdade para plantio, crescimento, estações, colheita e drops; GoldenPot coordena integração como módulo interno, priorizando CraftEngine para modelos/blocos e usando suporte de armadura invisível somente como fallback se necessário e validado. Não criar segundo relógio de crescimento, consumir sementes duas vezes ou duplicar drops. Não modificar JAR original nem criar plugin independente por padrão. A proposta histórica de alterar portais diretamente fica superada como direção desta integração; não alterar portais neste trabalho.
REQUISITOS PROPOSTOS: identificar cultura por ID confiável e posição mundo/XYZ; criar visual somente após plantio confirmado; sincronizar estágio com estado real; remover visual na remoção real, manter/atualizar se colheita preservar planta; reconciliar em carregamento de chunk/restart/reload, evitar duplicatas e órfãos, respeitar proteções, impedir obtenção do item visual, preservar interação e hitbox originais. Ocultar modelo original somente após substituição visual validada. Evitar colisão de estados tripwire, CMD e mappings; preservar packs cumulativos Java/Bedrock e testar ambos. Fallback interno GoldenPotGen apenas após auditoria/reconstrução limpa, conforme M002C; não usar binário experimental inseguro.
PRÓXIMO PASSO: inspecionar código atual GoldenPot, versão instalada do Aeternum e API/config do CraftEngine; mapear controlador de tripwire e estados por cultura; avaliar substituição visual direta via resource pack/CraftEngine sem alterar bloco autoritativo. Prova de conceito com tomate: plantio válido/inválido, todos os estágios, colheita, quebra, restart, unload/reload, Java e Bedrock. Se necessário testar Armor Stand com vínculo persistente e limpeza. Nenhuma compatibilidade integral comprovada.
VÍNCULOS: https://github.com/mrserluiz/AeternumSeasons-CustomETHER/blob/main/MANUAL-MEMORY-SYSTEM/Manual_Memory_System%28Aeternum%29.md ; https://github.com/mrserluiz/MANUAL-MEMORY-SYSTEM/blob/main/memories/Golden_Pot_Poject.md
<END UPDATE>

UPDATE > 17/12/26 - M002H

SESSÃO: K-20261217-lootbridge
DECISÃO DO USUÁRIO: BetterStructures permanece responsável pelas dungeons e tabelas de loot; Terra2.0 pelo terreno, biomas e dimensões; CraftEngine pelos itens e blocos personalizados; GoldenPot Maestro complementa e integra os sistemas. Objetivo EtherCraft: experiência server-side modpack Plug & Play, Java e Bedrock, sem mods ou launcher especial instalados manualmente pelo jogador. Resource packs podem ser transferidos automaticamente na conexão; paridade funcional entre plataformas precisa ser testada.
MÓDULO PROPOSTO: LootBridge interno do GoldenPot. Renovar loot de dungeons existentes sem regenerar terreno, estruturas ou apagar progresso. Administrador delimita região com WorldEdit; GoldenPot localiza CHEST e TRAPPED_CHEST dentro da seleção, contabiliza baús duplos uma única vez e aplica tabela escolhida. Se metade de baú duplo estiver fora da seleção, ignorar ou exigir autorização explícita. Tabelas separadas por dimensão (Tartarus/Purgatório, Aether, Hydraxia, Twilight, Overworld), incluindo gemas, livros encantados e equipamentos personalizados. Preservar componentes, PDC, identidade e comportamento dos itens; exemplos de recompensas não são catálogo implementado.
FLUXO PROPOSTO: scan, preview, apply com confirmação, backup e undo; modos replace, merge e empty; GUI administrativa opcional. Comandos conceituais /gp loot scan, /gp loot preview tartarus, /gp loot apply tartarus replace|merge|empty, /gp loot undo, /gp loot gui. Não existem ainda. Processamento gradual, permissões, auditoria, versionamento por operação/baú, prevenção de duplicação, proteção de inventários particulares e verificação de mudanças concorrentes. Seleção administrativa não prova propriedade do baú; exigir revisão explícita e respeitar proteções. Não presumir histórico de abertura de baús antigos.
PENDÊNCIAS: verificar versão instalada e API/código BetterStructures, inclusive possibilidade de invocar geração de loot existente; se indisponível, avaliar adaptador compatível com tabelas sem duplicar lógica desnecessariamente. Validar integração WorldEdit, CraftEngine e demais provedores, serialização, baús duplos, chunks, rollback e Java/Bedrock. Confirmar nome atual do mundo Tartarus (referência histórica aeternum_heat). Nenhuma implementação ou teste de servidor realizado nesta sessão.
AUTORIA: usuário definiu seleção WorldEdit, renovação sem regenerar dungeons, separação de loot por dimensão e visão Plug & Play; assistente propôs nome LootBridge, comandos, modos e salvaguardas.
VÍNCULOS: Terra2.0, CraftEngine, BetterStructures, WorldEdit, EtherTexture, Geyser/Floodgate; M002A–M002G. Registro central no GoldenPot por ser o módulo responsável; não implica alterações nos demais projetos.
<END UPDATE>


==================================================
GOLDEN POT PROJECT / Golden_Pot_Poject
======================================

Criada em 02/09/26 - 19:56

Projeto complementar ao Rainbow para atualização incremental, segura e cumulativa de resource packs Bedrock e custom mappings do Geyser.

SOURCE OF TRUTH:

`https://github.com/mrserluiz/Golden_Pot_Poject`

MEMORY:

`memories/Golden_Pot_Poject.md`

DEPENDÊNCIAS EXPLÍCITAS:

* Rainbow
* Geyser
* EtherTexture
* CraftEngine

OBJETIVO CENTRAL:

```text
PACK PRINCIPAL
+
NOVA SAÍDA RAINBOW
↓
GOLDEN POT
↓
NOVO PACK ATUALIZADO
```

Regra fundamental:

**preservar o conteúdo acumulado e incorporar somente novidades ou alterações deliberadamente aprovadas.**

==================================================


## Submemórias

- [EtherCraft — Localização de plugins](EtherCraft_Localizacao.md): submemória vinculada por decisão do usuário em 15/12/2026. Mantém histórico e validação próprios; o vínculo organizacional não implica implementação de tradução no código do Golden Pot.
