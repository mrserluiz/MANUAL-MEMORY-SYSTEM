# EtherCraft — Tutorial da Zio no porto de Armênia

UPDATE > 15/12/26 - M001A

Sessão K-20261215-zio-porto. Checkpoint dos testes relatados em 06/12. O estado de produção não foi reinspecionado em 15/12.

- Sérgio definiu o comportamento: a anfitriã permanece disponível no porto para quem chega. Cada participante deve ver sua guia. Nome e balão indicam espera por interação entre as fases.
- Kaelon ajustou o Skript etherzio_balao.sk para usar o modelo CraftEngine `ethermoveis:icon_falas` como item_display por observador. Ler a rotação da entidade não acompanhava o giro visual da cabeça. Usar a direção do jogador próximo para orientar a NPC e o balão resolveu o giro no teste de Sérgio no porto.
- Sérgio confirmou que o balão apareceu no Bedrock. No mesmo teste, o celular não exibiu o nome e a chamada “Click em Mim” vistos no Java. O menu de escala Y alongou as letras. Ficou proposta uma textura de título para Bedrock, centralizada acima da cabeça e voltada para o observador.
- A configuração foi aplicada a Zio, Thorin (ferreiro) e Bob’s (lojista). A posição usa a largura e a altura dos olhos de cada NPC. Na última calibração desta conversa, o balão se aproximou do ombro em 2 pixels e subiu meio pixel na escala 16 × 16.
- Comandos administrativos: mirar no corpo a até 8 blocos e usar `/balaonpc` para cadastrar. `/alinfala` consulta X, Y e Z. `/alinfala y 0.03125` define só a altura em meio pixel acima da posição padrão. Os ajustes são absolutos em relação ao padrão e persistem por NPC. O console confirmou a recarga do script.
- Próximo teste: usar dois jogadores em fases diferentes. Conferir o anfitrião público, o balão da guia individual ao mudar de fase e o retorno do indicador quando ela volta a esperar. Verificar no celular se afastar-se e voltar duplica o balão. A confirmação visual no porto não cobre esses casos. O resultado do teste do título por textura também permanece em aberto.

<END UPDATE>
