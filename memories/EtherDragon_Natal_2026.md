# EtherCraft — EtherDragon e Natal 2026

UPDATE > 17/12/26 - M001A
SESSÃO: K-20261217-etherdragon-natal

## Objetivos definidos pelo usuário
- Preparar Amigo Secreto 2026 e itens personalizados natalinos.
- Retomar evento Enfrentar o EtherDragon: torres personalizadas, mais vida, agilidade, ataques únicos e dificuldade realmente multiplayer.
- Textura exclusiva e animações próprias, mantendo cliente Java/Bedrock sem mods manuais.
- Preservar o dragão vanilla como entidade real; ocultar temporariamente sua aparência durante ataques, sobrepor modelo próprio equivalente com animações e restaurar visual/IA vanilla após ataque.

## Linha de criação
1. Recuperar código e configurações anteriores do evento; verificar versões Paper, BetterModel, Geyser e EtherTexture. Validar estado do Amigo Secreto e catálogo natalino (referências da conversa: mega-v3 e natal_2026.yml, não conferidos nesta sessão).
2. Obter modelo no Blockbench: File > New > Skin > Ender Dragon, se disponível, converter para Generic Model; alternativa CEM Template Loader com textura vanilla. Salvar etherdragon.bbmodel. Conferir segmentos de pescoço/cauda, pivôs, UV e escala. Métodos ainda não testados.
3. Criar rig com body, neck, head, jaw, mouth, eye_left/right, wing_left/right, tail_tip e pernas. Textura própria; investigar emissivas _e conforme versão. Evitar alterar globalmente dragões comuns.
4. Prova de conceito: manter UUID, vida e hitboxes do Ender Dragon; ocultar visual, vincular modelo BetterModel, executar roar de 3 s, restaurar visual e fase vanilla. Testar invisibilidade real nas duas plataformas; fallback visual auxiliar ou ocultação por pacotes somente após investigação. Controlar fase/movimento sem presumir que setAI ou Goals resolvem o controlador especial do dragão.
5. Rastrear ossos animados para partículas. Referência discutida: RenderedBone::worldPosition, BetterModel.registry, tracker e bone. Verificar assinaturas, sistema de coordenadas (não somar posição da entidade sem confirmar), rotação, thread e frequência na versão instalada. Emitir sopro na boca, energia nos olhos, vento nas asas e rastro na cauda. Java vanilla não registra novos tipos arbitrários de partículas via pack; combinar vanilla, texturas existentes ou displays/modelos. Bedrock exige validação própria.
6. Implementar controlador de estados com transições, cancelamento seguro e retorno vanilla. Animações propostas: roar, charge, dive, breath, hover, wing_blast, tail_sweep, rage, stunned. Ataques sugeridos: investida, sopro, onda de asas, meteoros, runas de aviso, tempestade do vazio. Sincronizar dano, movimento e efeitos; hitboxes vanilla multipartes não acompanham automaticamente rig customizado.
7. Torres com escudo/regeneração, fases de combate, vida escalável por participantes, recompensas por contribuição. Valores e fases anteriores são propostas, não balanceamento aprovado. Testar limites de atributos e eventual vida virtual.
8. Testar multiplayer Java/Bedrock, entrada tardia, morte, desconexão, descarregamento, restauração de IA/modelo, limpeza de efeitos e desempenho. Priorizar versão estável antes do Natal (25/12).

## Referências técnicas a reconferir
- https://github.com/toxicity188/BetterModel/wiki/API-example
- https://github.com/toxicity188/BetterModel/releases
- https://www.blockbench.net/plugins/cem_template_loader
A conversa anterior relatou rastreamento de ossos e emissivas BetterModel 3.7.0; não houve inspeção independente das fontes nesta gravação, compilação ou teste de servidor. Não tratar exemplo Java anterior como código validado.

## Próximo passo
Recuperar evento antigo e validar modelo/rig no Blockbench; testar um rugido com troca visual e emissão de partículas na boca antes de ampliar ataques. Em paralelo validar Amigo Secreto e itens natalinos. Cronograma de 18–24/12 sugerido, não compromisso.

AUTORIA: usuário definiu objetivos, troca temporária de modelo e retorno vanilla; assistente propôs arquitetura, rig, ataques e ordem de validação. Registro independente do EtherMagica, com possibilidade de reaproveitamento futuro sem decidir integração obrigatória.
<END UPDATE>
