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

## Escopo

Submemória do [Golden Pot](Golden_Pot_Poject.md), conforme decisão do usuário em 15/12/2026. O vínculo é organizacional; não confirma integração técnica.

Memória exclusiva de localização de plugins do EtherCraft, independente do site e dos projetos de desenvolvimento. Não registrar credenciais ou configurações privadas.
