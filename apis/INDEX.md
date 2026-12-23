# Biblioteca compartilhada de APIs
Referência transversal para todos os projetos e instâncias Kaelon. Consultar apenas plugin e versão relevantes antes de solicitar novamente um JAR. Não confundir assinatura inspecionada com comportamento testado. Preservar versões antigas, registrar SHA256, fonte, data, classes, assinaturas, exemplos e resultados. Se a assinatura necessária estiver ausente ou a versão divergir, obter fonte/JAR correspondente. Não armazenar binários de terceiros, credenciais ou dados privados aqui.
- [BetterModel 3.8.0-SNAPSHOT-553 Paper](BetterModel/3.8.0-SNAPSHOT-553.md) — renderização, trackers, adaptação Bukkit.
- [CraftEngine 26.11 Paper](CraftEngine/26.11.md) — itens, eventos e persistência de mobília.
Escopo inicial: APIs relevantes ao GiftSystem, não catálogo exaustivo. Novas descobertas devem ampliar os registros com evidência e preservar histórico.

## Instância especializada
[Dr. Kaelon — Investigador das APIs](DR_KAELON.md): missão, responsabilidades e fluxo de investigação compartilhada.

## DRK-API-01 — primeira investigação ampliada (19/12/2026)
Dr. Kaelon ativado em instância dedicada a APIs. Foram lidos os dois JARs completos fornecidos (mesmos SHA-256 dos registros iniciais) por inspeção estática de classfiles, config e bytecode direcionado. As fichas acima receberam novos contratos e evidências; **nenhum runtime ou compilação foi realizado, nenhum código de projeto ou servidor foi alterado.**

| Projeto | Capacidade reutilizável | Prioridade / status |
|---|---|---|
| GiftSystem / ZioIA | CE sourceItem + persistentData, ID próprio do presente e remoção sem loot/som; BM DummyTracker e audiência | P0: testar serialização PDC, cancelamento, restart, deduplicação e crash |
| EtherTexture / Geyser | Ponte CE ↔ BM, geração de .cedata, packs externos, integração Bedrock por modelo e modo display_entity/native_entity | P0: confirmar extensão CE de Geyser, compatibilidade, pack e render em cliente |
| EtherMagica / EtherDragon / Aether | EntityTracker, animação, hitboxes, ossos, sinais, tint, glow, variantes | P1: testar boss original, timing e limpeza |
| GoldenPot / AeternumSeasons | Blocos/mobília CE, variantes, eventos, integração BM, ciclo de chunks | P1: planta original, persistência e reconciliação |
| EtherRaceSystem / EtherNPCplus | Modelos sobre entidade, escala, hideOption, skin, audiência e montagem | P1: colisão, invisibilidade, dano e Java/Bedrock |
| Terra2.0 | API de estados e blocos CE, packs e loot por dimensão | P2: evitar API Bukkit fora da thread/região; ensaiar aplicação após geração |
| EtherPark / minigames | DummyTracker, ModelAssetsEvent, efeitos por viewer, animações, MountModelEvent/DismountModelEvent | P2: culling, TPS, visibilidade e montagem |
| Wiki / economia | loadedItems/Blocks/Furniture/Images, RecipeManager, tags e LootManager | P2: exportar IDs e metadados, sem expor dados internos |

**Compatibilidade estática:** CraftEngine 26.11 major 65 (Java 21), BetterModel 3.8.0-SNAPSHOT-553 major 69 (Java 25). Usar JDK/runtime compatíveis com os dois e Paper alvo; presença de classes NMS e declarativos Folia não confirma que Paper 26.4 ou todos os hooks funcionem. Não ampliar suporte por inferência.

**Próxima pesquisa:** laboratório isolado do GiftSystem e Bedrock, depois aprofundar contratos de registries (item/block behavior, modelo, recipes, loot, pack) conforme tarefa. Reusar os resultados; apresentar provas por versão e não chamar hipótese de runtime confirmado. GoldenPot segue responsável pela integração operacional.

### Inventários pesquisáveis de símbolos da build (DRK-API-01)
Gerados a partir dos classfiles originais, sem execução. Abrangem classes ACC_PUBLIC do prefixo de API e métodos públicos declarados não synthetic (inclui overloads e construtores; tipos apagados/erasure). Não equivalem a documentação de comportamento ou garantia da acessibilidade de nested classes. Os arquivos de pesquisa foram divididos para consultas menores:
- BetterModel, 364 classes e 2.643 métodos: [Parte 1 — raiz até data.raw.ModelElement$Camera](BetterModel/3.8.0-SNAPSHOT-553-symbols-01.md) (130 classes), [Parte 2 — ModelElement$Cube até script.AnimationScript](BetterModel/3.8.0-SNAPSHOT-553-symbols-02.md) (139), [Parte 3 — script.BlueprintScript até version.MinecraftVersion](BetterModel/3.8.0-SNAPSHOT-553-symbols-03.md) (95).
- CraftEngine, [API Bukkit — 24 classes](CraftEngine/26.11-bukkit-api-symbols.md). As classes de extensão core e as implementações internas relevantes ficam na ficha analítica; não representam uma promessa de API estável.

Consultar a ficha analítica primeiro e o inventário somente quando faltar assinatura. Não reenviar JARs quando a versão e o SHA da biblioteca já corresponderem.


## Catálogos estáticos por lote — DRK-05 (19/12/2026)
Para inventários extensos, utilizar o catálogo privado de APIs da biblioteca da equipe (prefixo `DRK-05_Catalogo_APIs`), com índice por arquivo e versões declaradas, hashes, metadados de dependência, classfiles e assinaturas públicas candidatas. O inventário privado não é publicado neste repositório: ele pode revelar a composição de uma infraestrutura. Não confundir identificação criptográfica, análise estática e teste de contrato. Localizar a ficha pela versão e pelo SHA-256, confirmar o contrato em fonte oficial e validar a integração em laboratório antes de promover um resultado para esta biblioteca pública de APIs. Preservar as fichas pequenas já registradas e atualizar somente as APIs necessárias às tarefas de cada projeto.


## Dependências legadas
- **MyPet 3.15.0 — LEGADO (19/12/2026):** preservar assinaturas e referências históricas somente para pesquisa/migração. Não adotar MyPet 4 como dependência nem incluir MyPet em novas integrações do EtherCraft; priorizar soluções próprias. [Decisão do projeto](../memories/EtherCraft_Site.md).


## BetterHud — fonte oficial viva (23/12/2026)
- [Repositório oficial — toxicity188/BetterHud](https://github.com/toxicity188/BetterHud): fonte primária para consulta da API, código e contratos.
- [Wiki oficial](https://github.com/toxicity188/BetterHud/wiki) e [releases oficiais](https://github.com/toxicity188/BetterHud/releases).
- Consultar a versão/tag correspondente ao plugin instalado; não exigir novo JAR para consultas cobertas pela fonte oficial. Solicitar artefato apenas quando necessário para verificar divergências de build ou comportamento.
- Aplicação inicial: EtherUI HUD, barra sazonal do AeternumSeasons, moedas à direita, campo esquerdo reservado, mana futura e integração CraftEngine/Geyser.
- Status: referência oficial cadastrada; contratos específicos, compatibilidade e runtime Java/Bedrock ainda não validados.
