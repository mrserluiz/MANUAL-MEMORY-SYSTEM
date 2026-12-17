# EtherCraft — Economia e Mercado

Memória canônica do projeto de economia do servidor EtherCraft (Paper, Java e Bedrock via Geyser/Floodgate). Independente das memórias do site, da wiki e do tutorial da Zio.

================================
UPDATES
================================
>> Adicinar novos updates apartir daqui:

UPDATE > 17/12/26 - horário não aferido - M001A

SESSÃO: K-20261217-ethercraft-economia
PROJETO E OBJETIVO: estruturar uma economia sustentável com banco de recursos, mercado de construção e comerciantes especializados por NPC.

BASE: MANUAL-MEMORY-SYSTEM, branch main; índice consultado no blob 234b9597aadd2d8f311a18d432f75041060bd9c1. Fonte técnica: EtherCraft_Armas.sk, revisão 5 da cópia de trabalho salva (88 linhas, 19/10/2026). A versão instalada no servidor não foi inspecionada.

DECISÕES DO USUÁRIO:
- O banco possui somente cinco slots para recursos minerais.
- Excluir carvão e ferro; evitar recursos obtidos rapidamente por farms automáticas, para reduzir inflação.
- Mercado de construção vende pedras/blocos aos jogadores.
- Criar loja de armas por GUI usando Skript e economia.
- Abertura por comando restrita a operadores e console; jogadores comuns acessam a loja pelo NPC Ferreiro, sem receber OP.

PROPOSTAS DO ASSISTENTE (não aprovadas como tabela definitiva):
- Lápis-lazúli, ouro, diamante, esmeralda e detritos ancestrais foram sugeridos para o banco. Ouro e esmeralda admitem farms/trocas; cobre também tem fontes renováveis. Reavaliar essas alternativas antes de comprar automaticamente os recursos. Os cinco itens e seus valores ainda não foram fechados.
- Venda de blocos pelo servidor: pedras comuns e terra $2/unidade; pedra lisa, granito, diorito e andesito $3; ardósia, tufo e arenito $4; tijolos de pedra $5; tijolos comuns e terracota $6; blocos decorativos do Nether $8. Valores propostos, não confirmados. Ainda definir se a venda será por unidade ou stack de 64.
- Usar renda por hora e fontes/sumidouros de moeda como referência para balanceamento.

FERREIRO — IMPLEMENTAÇÃO ENTREGUE:
- Arquivo EtherCraft_Armas.sk, em plugins/Skript/scripts/.
- Dependências previstas: Skript, Vault e EssentialsX Economy ou provedor Vault compatível.
- GUI baú de três linhas (27 slots), título Arsenal EtherCraft.
- Comando /armas [<player>]: OP pode abrir para si ou outro jogador; console precisa especificar jogador online. NPC deve executar armas <jogador> como console, substituindo o argumento pelo placeholder real do plugin NPC.
- O Skript bloqueia cliques/arrastos na GUI, verifica slot de compra, saldo e espaço; desconta o preço e entrega a arma. Essas são funcionalidades presentes no código, ainda não verificadas em execução.
- Preços iniciais definidos no arquivo (slot, item, preço):

| Slot (base zero) | Item | Preço |
| --- | --- | ---: |
| 10 | Espada de ferro | $150 |
| 11 | Espada de diamante | $650 |
| 12 | Espada de netherita | $2500 |
| 13 | Machado de diamante | $750 |
| 14 | Arco | $250 |
| 15 | Besta | $400 |
| 16 | Tridente | $3500 |
| 22 | Maça | $5000 |

VALIDADO:
- A versão inicial apresentou erro de sintaxe no reload, linha 69, na condição `if player does not have enough space for {_item}:`.
- A revisão corrigida substitui essa condição por loop de 36 slots, índices 0 a 35, procurando ar. Como as armas não empilham, um slot livre é suficiente.
- A revisão 5 foi relida durante a criação desta memória e confirma a correção, a restrição OP/console e a tabela de preços.
- O usuário definiu os requisitos; o assistente criou e corrigiu o Skript e propôs preços. Não há confirmação de reload bem-sucedido da revisão corrigida nem de compras em jogo.

PENDÊNCIAS:
- Conferir versão instalada de Skript/Paper e sintaxe real de execução como console no NPC.
- Testar abertura direta negada a não-OP, abertura via NPC a não-OP, compra com saldo suficiente e insuficiente, inventário cheio, cliques/arrastos, tentativas de retirada e compatibilidade Java/Bedrock.
- Conferir efetivação do débito antes da entrega e evitar duplicação ou perdas por falha de economia.
- Revisar itens do banco considerando farms, comércio com aldeões e disponibilidade nos mundos; definir cinco recursos e preços finais.
- Estabelecer renda por hora, preços por unidade/stack e balanceamento entre fontes e gastos da moeda.

PRÓXIMO PASSO: instalar a revisão corrigida e executar /sk reload EtherCraft_Armas. Confirmar ausência de erros, testar armas <jogador> no console e integrar o Ferreiro com o placeholder correto. Só depois considerar a loja operacional.

VÍNCULOS: [índice](INDEX.md), [protocolo](../PROTOCOLO_SESSAO.md). A integração com o Ferreiro pode ser relevante ao tutorial da Zio, mas não implica mudanças na memória ou no código desse projeto.

<END UPDATE>

---

## Escopo permanente

Preservar decisões econômicas, preços efetivamente aprovados, configurações de comerciantes, dependências, testes, incidentes e próximas ações. Distinguir propostas de configurações implantadas. Atualizações devem ser incrementais e inseridas acima dos registros anteriores.
