# EtherCraft — site publicado em https://ethercraftmc.web.app/

UPDATE > 31/12/26 - K-social-portfolio

HOMOLOGAÇÃO — Titular autorizou criar portfólio EtherCraft. Meta confirmou a criação e liberou a configuração unificada do EtherCraft Social. Verificação empresarial adiada. Modelo sugerido inclui anúncios e token sem expiração, não ativado. Convite de Testador do Instagram enviado exclusivamente a @ethercraft.oficial, status Pendente. Titular deve aceitar em https://www.instagram.com/accounts/manage_access/ e depois conferir leitura mínima. Nenhum token gerado e nenhum post. Produção inalterada.

<END UPDATE>

UPDATE > 31/12/26 - K-20261231-social-meta

HOMOLOGAÇÃO — Confirmado no Opera o app EtherCraft Social 4615552765357417, não publicado, com caso de uso Instagram. Adicionada somente instagram_business_basic, status Pronto para teste. A tela de login unificado exige portfólio empresarial. Diálogo Meta Business Suite ofereceu somente Criar nova conta. Aguardar decisão do titular sobre criação ou uso de portfólio existente. Não confundir com Página do Facebook. Sem autorização da conta Instagram, token ou teste de leitura real. Produção inalterada.

<END UPDATE>

UPDATE > 31/12/26 - K-20261231-social-lab

HOMOLOGAÇÃO — Cloudflare Workers, serviço isolado ethercraft-social-lab.mrserluiz.workers.dev. Implantado lab/social/api.mjs de dev/redes-sociais-20261230, código conferido antes do deploy, versão observada 6ac508fa antes das configurações. Logs do Worker desativados e MODE=lab verificado. Sem SITE_ORIGIN, credenciais ou ligação ao painel. Sem teste real de leitura. Meta for Developers com cadastro disponível, criação de EtherCraft Social iniciada com o caso Gerenciar mensagens e conteúdo no Instagram, sem portfólio. Meta solicitou reconfirmação de senha pelo titular. Verificar se o app foi criado antes de repetir. Não solicitar senhas nem tokens no chat.

PRODUÇÃO — Sem mudança de hospedagem, regras, planos ou publicação Instagram. Próximos passos incluem validar o app, a origem de homologação e o isolamento IAM antes de configurar segredos no backend.

<END UPDATE>

UPDATE > 30/12/26 - K-20261230-redes-sociais-v02

DESENVOLVIMENTO — [V0.2 isolada](https://github.com/mrserluiz/EtherCraft/tree/dev/redes-sociais-20261230/lab/social). Aba pages/admin.html#redes com conexão opcional ao Worker api.mjs, desativada por padrão. Firestore REST com transação, conferência de sessão, cargo e concessões por UID, revisão pelo hash da foto e legenda, reserva e auditoria. Foto permanece local. Consulta opcional da identidade na Meta exige nome e ID corretos. Sem endpoint de publicação.

TESTES LOCAIS — Node 24 api-test.mjs e ui-test.mjs passaram com DOM e respostas externas simulados. Incluídos perfil comum, sessão revogada, alteração da legenda, tentativa concorrente, conflito durante revogação, recuperação da revisão e ID Instagram divergente. Seis arquivos conferidos no GitHub.

HOMOLOGAÇÃO — Pendentes configuração segura e avaliação IAM da identidade dedicada, emulador de regras, CPU e cotas Free, validação visual, autorização do titular no aplicativo Meta, OAuth, leitura e testes reais. Não pedir segredos pelo chat. Publicação de teste depende de autorização para conteúdo específico.

PRODUÇÃO — Sem merge, deploy, cobranças ou mudanças no Firebase. Não expandir antes da validação e da aprovação de Sergio.

<END UPDATE>

UPDATE > 30/12/26 - K-20261230-redes-sociais

DESENVOLVIMENTO — Sergio solicitou gestão de @ethercraft.oficial pelo login individual EtherCraft. [Branch isolada e relatório](https://github.com/mrserluiz/EtherCraft/tree/dev/redes-sociais-20261230/lab/social), revisão adc11d5. Aba pages/admin.html#redes, prévia JPEG, legenda, rascunho, aprovação, publicação simulada e histórico volátil. Worker separado com entrada inativa 503. Node 24 passou em oito operações fictícias, incluindo negativa ao jogador, revogação, uma reserva entre duas concorrentes e oito registros. DOM simulado passou em edição, revogação e clique repetido. Chromium local indisponível, sem validação visual.

DECISÕES — Firebase atual e Workers Free, KV apenas em avaliação para JPEG temporário. Consultar cargo e concessões separadas por UID e operação no servidor sem cache, pois perfil permite edição de outros campos. Reserva transacional e auditoria no backend. Segredos exclusivamente no backend. Sem cookies compartilhados.

HOMOLOGAÇÃO — Pendente conta profissional e app Meta com Instagram Login, callback e Worker seguro, validação visual, Firebase real, leitura, revogação e concorrência distribuída. Solicitar autorização específica antes de uma publicação real. Sem solicitar credenciais no chat.

PRODUÇÃO — Nenhum deploy, merge, cobrança ou alteração das regras. Expansão só após homologação e aprovação de Sergio.

<END UPDATE>

UPDATE > 22/12/26 - K-20261222-site-zio

## Divisão de responsabilidades aprovada por Sergio

- A Wiki do EtherCraft é a biblioteca da ZioIA. Ela consulta as mecânicas e a história do mundo para explicar aos jogadores, com a voz da personagem, como jogar. Se faltar informação, sinalizar a lacuna para revisão da Wiki e evitar inventar regras.
- O site executa as regras de eventos e sorteios em código simples, independente do Minecraft e da IA. Cuida de inscrições, prazos, sorteios e definição de recompensas. Ambos os domínios devem consultar o mesmo registro no Firebase. Um evento tem um único resultado compartilhado.
- A ZioIA lê o resultado autorizado, confere o destinatário e o UUID, entrega no servidor e registra a entrega ou pendência para evitar duplicação. Se faltar resultado, aguarda. Não sorteia, refaz pares, decide prêmios nem controla o calendário. Reservar seus recursos para interação e tarefas próprias do servidor.
- Esta decisão substitui orientações anteriores que atribuíam o sorteio à ZioIA. No Natal, a Zio pode figurar como remetente na história mesmo quando o site define o presente.
- Estado em 22/12/2026 — [PR #2](https://github.com/mrserluiz/EtherCraft/pull/2) em rascunho. A versão 0.5.6.5 examinada ainda contém sorteio em Natal.fetch. Pendente validar a versão instalada, adaptar o plugin, validar regras e ativar a execução do site sem dois sorteadores simultâneos. Não considerar a migração publicada.

UPDATE > 20/12/26 - K-20261220-encerramento-mobile

## Encerramento da instância — site, ZioIA e Natal 2026

### Domínio e contas

- O Firebase Authentication agora autoriza ethercraftmc.web.app e mrserluiz.github.io. K conferiu ambos no console. O projeto ethercraft-378c3 continua compartilhado, com as mesmas contas, vínculos e inscrições. Preservar o GitHub Pages e o app antigo. No novo endereço, entrar com a mesma conta e conceder as permissões novamente. Não pedir nova inscrição.
- A captura do celular de Sergio mostra “Inscrição confirmada!” no Amigo Secreto no novo domínio. Confirma essa inscrição. Instalação em modo independente e recebimento com o aplicativo fechado ainda precisam de teste.
- Última publicação confirmada nesta instância abaixo. O GitHub e o Hosting não tinham sincronização automática. Antes de publicar, conferir a versão ativa e o main mais recente para preservar alterações de outras instâncias. Usar a rotina docs/hosting-ethercraft.md em cópia limpa, somente Hosting do site ethercraftmc. Manter recursos gratuitos. Preferir GitHub e testes locais para ajustes comuns. Reservar Opera para operações complexas como Firebase.

### Interface e avisos

- [Commit 15c30e2](https://github.com/mrserluiz/EtherCraft/commit/15c30e298d34aba3c5f3c96948c5603a554e832b) em js/mobile-app.js. Diálogo centralizado, cabeça da Zio com a textura do evento, fonte EtherCraft Minecraft e botões pixelados inclusive para avisos. Convite no máximo semanal por armazenamento local. Sintaxe e métricas da fonte conferidas. Chromium local indisponível. Publicação dessa mudança no Hosting e conferência visual no celular pendentes nesta instância.
- Chaves Web Push geradas no Firebase. Cadastro pelo botão do evento e recepção por ether-notify.js. Nunca exibir ou registrar tokens nas memórias. Apenas o último aparelho cadastrado por conta recebe o aviso no desenho atual.
- Em server/natal-push, atualizar o link antigo para https://ethercraftmc.web.app/js/modules/amigo-secreto/index.html e verificar o emissor privado Node 22, ainda sem operação contínua confirmada. Seguir README, testar apenas a conta autorizada com o aplicativo fechado e conferir chegada e destino ao tocar. Aceitação pelo FCM não comprova entrega. Avisar quando o par estiver disponível.

### Evento e servidor

- Decisão final em horário de Brasília. Formar pares a partir de quatro inscritos, depois a cada dois novos participantes. Revelar o destinatário assim que houver par para escolher três presentes com mensagem de até 120 caracteres por presente. Encerrar inscrições em 24/12/2026 às 23h55. Zio presenteia quem sobrar e completa escolhas faltantes por sorteio. Entrega debaixo da árvore em 25/12 às 00h. Descartar a proposta de só revelar todos os pares às 23h55.
- Sergio validou a abertura real EXPLOBOOM em Java e Bedrock, com o equipamento surgindo no centro. BetterModel xmas_gift_00 vermelho, 02 verde, 03 azul, 04 roxo e 05 rosa. Tampa a 0,50 s, explosão a 0,90 s e entrega exclusiva a 3 s. Distinguir a prévia distante do BetterModel da abertura pela ZioIA.
- Artefatos de referência incluem Exploboom-BetterModel.zip (pacote original da conversa), ZioCaixaLab-1.2.0.jar para demonstração, zioia-0.5.6.5-TEST.jar para a nova regra de três presentes e EtherCraft-Amigo-Secreto-2026.zip para divulgação. Conferir links das artes antes de divulgar. A versão 5.6.5 teve simulações. Confirmar JAR ativo, event.enabled, configuração salva no painel e regras compatíveis antes de considerar a entrega tripla validada em produção.
- Área administrativa restrita. Separar ZioLabs/Eventos-Natal2026AmigoSecreto das consultas em Eventos. Reinício do laboratório deve voltar à primeira etapa sem reentregar presentes nem apagar registros oficiais.

UPDATE > 20/12/26 - K-20261220-hosting-publicado

Sergio escolheu ethercraftmc após a indisponibilidade de ethercraft e autorizou o Cloud Shell. Site adicional ethercraftmc criado no projeto ethercraft-378c3. K publicou 117 arquivos do [commit ae28244](https://github.com/mrserluiz/EtherCraft/commit/ae28244fc03aef0d96b24f6ad41d5ea01fbfe093) apenas no Hosting. Console confirmou release. No Opera, início → Eventos → Amigo Secreto → convite ao login funcionaram sem imagens quebradas detectadas. Preservados o GitHub Pages e o PWA antigo. Ainda falta validar login autenticado, instalação e push na nova origem. Repetir o build e deploy nas atualizações, sem sincronização automática por enquanto. Este registro substitui o endereço proposto e o estado pendente do registro anterior.

<END UPDATE>

# EtherCraft — continuidade do site e aplicativo em dois endereços

UPDATE > 20/12/26 - K-20261220-hosting-ethercraft

Sergio decidiu manter https://mrserluiz.github.io/EtherCraft/ e o aplicativo já instalado funcionando, sem redirecionamento obrigatório. Objetivo de divulgação: ethercraft.web.app, se disponível, usando apenas recursos gratuitos. Mesma base de código, Firebase Authentication, Firestore, perfis, vínculos e inscrições. Sessões, instalação e permissão de notificações são específicas de cada origem. Não exigir reinstalação dos usuários antigos.

K preparou o [build separado do Firebase Hosting](https://github.com/mrserluiz/EtherCraft/commit/0225ba6ec97520db5d63a9cdbfe369ea2fcbebcb) para o projeto ethercraft-378c3. Teste local parcial de caminhos, manifesto e sintaxe. Ainda não houve reserva do nome nem implantação. Próxima etapa: criar o site adicional autenticado, publicar e testar login, aplicativo, eventos e avisos nos dois endereços. A sincronização automática permanece pendente. Não divulgar o novo endereço antes da confirmação. Ver [instruções](https://github.com/mrserluiz/EtherCraft/blob/main/docs/hosting-ethercraft.md).

<END UPDATE>

# Handoff — publicação do catálogo na Wiki

UPDATE > 15/12/26 - M002D

Por decisão explícita do usuário, a instância responsável pelo Site EtherCraft deverá retomar o catálogo M002C quando o Work estiver novamente disponível. Consultar os artigos reais do Firestore pelo painel administrativo autorizado, recuperar a planilha individual, validar fontes e configurações, identificar duplicatas e criar/publicar somente artigos faltantes confirmados. Preservar artigos existentes e regras de segurança. Registrar resultados e pendências. Nesta sessão, somente a memória foi atualizada; nenhum artigo foi publicado. Não há execução automática agendada.

<END UPDATE>

---

# Catálogo de recursos e conteúdo individual da Wiki

UPDATE > 15/12/26 - M002C

SESSÃO: K-20261215-catalogo-wiki
OBJETIVO: documentar recursos de gameplay do EtherCraft, não simplesmente listar plugins.
BASE: coleção https://modrinth.com/collection/OSzFS5MZ e site https://github.com/mrserluiz/EtherCraft.
DECISÕES: usuário aprovou oito agrupamentos editoriais: Sistemas/Mecânicas, Criação e Receitas, Criaturas, Bestiário, Exploração e Dimensões, Encantamentos, Comunidade e Economia. Criaturas/Bestiário e Comunidade/Economia podem compartilhar páginas técnicas existentes; conferir esquema antes de publicar. Separar infraestrutura de gameplay. Registrar nome original, nome público, plugin, efeito, uso/obtenção, fonte, estado de confirmação e pendências. Uma linha por conteúdo individual, não por plugin.
ARTEFATOS ENTREGUES NO CHAT: EtherCraft_Gestao_Recursos_Wiki.xlsx; EtherCraft_Catalogo_Completo_Mecanicas_Wiki.xlsx; EtherCraft_Catalogo_Conteudo_Individual_Wiki.xlsx. A última entrega relatou 49 registros; arquivos não foram reinspecionados nesta retomada e não estão confirmados no GitHub.
INVENTÁRIO PRELIMINAR: VeinMiner, TreeTimber, Aeternum Seasons, sono, elevadores, reposição, conquistas, raças; Rituals, FoodCreft, CraftEngine, receitas e acessórios; MyPet (LEGADO — não depende mais deste plugin; ver decisão de 19/12/2026), Pet Horse, FarmerGolem, MobSteer; MythicMobs, EliteMobs e bosses; BetterStructures, dungeons, Frost/Heat/Aether, Theosis; CrazyEnchantments, SuperEnchants; eventos, Valentines, GSit, passe sazonal; moeda, profissões e recompensas. São candidatos, não comprovação de instalação ou ativação.
CONTEÚDOS RELATADOS NA PESQUISA ANTERIOR: tomate, cebola, arroz, salada de tomate, sanduíche, café, chás, composto bruto, terra fértil, estações, Frost/Heat. Conferir documentação da versão e configuração antes de publicar receitas ou efeitos exatos. Extrair individualmente encantamentos, alimentos, plantas, criaturas, estruturas e receitas dos JARs/YAMLs efetivos; não inventar listas.
EVENTOS EM PLANEJAMENTO: dungeon comunitária de fim de semana, Festival das Rosas Encantadas com cooperação, missões em dupla e solo, correio e cerimônia simbólica. Ideias do assistente, não eventos implantados.
VALIDADO NESTA RETOMADA: data/wiki/mecanicas.json já contém artigos de BreweryX, Theosis e Aeternum; js/wiki-firestore.js lê Firestore e importa JSON somente se a categoria estiver vazia e o visitante for admin. Alterar JSON não garante publicação em coleção existente. Não sobrescrever artigos ou alterar regras de segurança para contornar isso.
PRÓXIMO PASSO: recuperar planilha e configurações atuais, comparar IDs/títulos com JSON e entradas reais do Firestore, preparar artigos faltantes e publicar pelo CRUD administrativo autorizado. Preservar oito entradas por página em ordem alfabética conforme M001A.
AUTORIA: requisitos e aprovação do usuário; organização, propostas de eventos e planilhas produzidas pelo assistente. Fontes de terceiros devem receber crédito.
<END UPDATE>

---

# Identidade visual — publicidade e eventos EtherCraft

UPDATE > 15/12/26 - horário não aferido - M003A

SESSÃO: K-20261215-publicidade
OBJETIVO: preservar a direção artística e os materiais promocionais gerados nesta conversa.
BASE: memória EtherCraft_Site, blob a5e6d671b5d009fab46be8d466f9b8704b432d85; imagens geradas no chat, não publicadas no repositório.

DECISÕES DO USUÁRIO:
- Estética Minecraft 3D/voxel, medieval, promocional; cartazes como pergaminhos antigos convocando jogadores, com imagens e texto.
- Instagram e WhatsApp: formato quadrado 1:1, proporções iguais.
- Sorteio Central: subtítulo “Sorteio da Casa de Leilões Central”. Foram geradas versões verticais e quadrada, seguida de versão com áreas de texto removidas para edição manual sobre o papiro. O título renderizado contém “SORETEIO”, grafia fornecida pelo usuário; confirmar grafia final antes de publicar. Regras de compra de números e prêmio sugeridas na arte não foram confirmadas.
- Ether Prêmio: logo do passe de batalha (existência relatada pelo usuário), inicialmente com fundo verde; usuário pediu remoção do papiro inferior e depois fundo vermelho para edição de vídeo. Resultado: emblema isolado, dourado, pedra, esmeraldas, texto ETHER PRÊMIO, sem papiro. Fundo vermelho é a última preferência desta logo, não regra universal.
- Dia dos Namorados: arte quadrada com coração voxel, casal Minecraft, rosas, dourado e tons rosa/vermelho, texto DIA DOS NAMORADOS e ETHERCRAFT. Foi gerado cartaz completo embora pedido fosse logo; versão isolada ainda pendente se necessária. Benefícios escritos na arte não foram confirmados.

PARÂMETROS REUTILIZÁVEIS (recomendações derivadas dos resultados, não requisitos universais):
- Render voxel 3D, materiais cúbicos, madeira escura, pedra, metal dourado, iluminação cinematográfica quente, lanternas e brasões medievais; adaptar paleta e símbolos ao evento.
- Hierarquia: marca EtherCraft, título grande legível, subtítulo, ilustração temática, informações confirmadas e chamada para ação. Não inventar datas, regras, prêmios ou canais.
- Cartaz 1:1 (preferencialmente 1080 × 1080 para publicação), margens seguras e leitura em celular. Para template, deixar áreas de papiro realmente vazias, sem texto ou ícones não solicitados.
- Logo para vídeo: emblema isolado, sem cenário ou pergaminho salvo pedido, margens amplas, fundo chroma uniforme sem gradiente/sombra externa, cor ausente no emblema (vermelho para Ether Prêmio por conter verde); PNG transparente como alternativa se solicitado.
- Conferir ortografia e acentos, contraste, recorte e ausência de elementos inventados antes de publicar. Preservar composição ao editar somente região solicitada.
- Prompt-base: “Arte promocional EtherCraft, Minecraft voxel 3D medieval cinematográfico, [evento], [título exato], [subtítulo exato], [elementos temáticos], [formato], [fundo], [texto confirmado], composição legível e margens seguras.”

VALIDADO: imagens geradas e exibidas no chat; usuário agradeceu a versão do cartaz com áreas vazias. Não houve teste de chroma key nem confirmação de publicação.
AUTORIA: direção e revisões pelo usuário; imagens e propostas visuais geradas pelo assistente.
PENDENTE: arquivar PNGs em destino autorizado; confirmar textos e regras antes de publicação.
PRÓXIMO PASSO: reutilizar parâmetros para novos eventos, distinguindo logo isolada de cartaz promocional.

<END UPDATE>

---

# Integração SiteSic — site ↔ servidor Minecraft

UPDATE > 15/12/26 - 00:13 - M002B

**SESSÃO:** K-20261215-031300Z-sitesic

**OBJETIVO:** preservar o planejamento histórico de um plugin de integração bidirecional entre o site EtherCraft (GitHub Pages) e o servidor Minecraft, eliminando operações manuais de eventos.

**BASE:** memória EtherCraft_Site, blob d5128e37916af71ebc8d5a54dd4c65bc3d2d39cc; SiteSic é nome provisório usado na conversa. Não foi apresentado código ou repositório próprio do plugin.

**DECISÕES DO USUÁRIO:** sistema híbrido: eventos web concedem itens; jogo confirma missões para futura roleta/passe de temporada. Usar Firebase externo como intermediário, reaproveitando a experiência do site. Plugin consulta dados periodicamente (pull), guarda recompensas pendentes localmente e entrega ao jogador online ou ao entrar. Registrar entrega por UUID e identificador do evento para evitar repetição. Usuário propôs YAML local e descrição de itens em YAML remoto; a alternativa de catálogo local de recompensas por ID foi sugerida pelo assistente, mas não foi aprovada como substituição definitiva.

**IDENTIDADE:** usuário apontou que alternar do jogo para o navegador pode desconectar clientes Bedrock. Considerou cadastro no jogo com posterior login no site, ou associação nome/UUID por arquivo; nenhuma solução final escolhida. Nome sozinho não comprova posse da conta. Vinculação deve considerar Java e Floodgate e não exigir presença simultânea no site e jogo.

**ARQUITETURA PROPOSTA:** GitHub Pages ↔ Firebase ↔ plugin. Plugin lê eventos/solicitações autorizadas e publica progresso e confirmações no Firebase; site lê esses resultados sem precisar acessar diretamente o servidor. Cache local e fila persistente para indisponibilidade. Separar permissões de jogadores, administradores e identidade de serviço; não colocar credenciais privilegiadas no frontend ou JAR distribuído. Não aceitar comandos arbitrários remotos. Operações de rede assíncronas; alterações de inventário no contexto apropriado do servidor. IDs estáveis e reconciliação de entregas após falhas; um booleano YAML isolado não garante entrega exatamente uma vez em caso de crash.

**VALIDADO DOCUMENTALMENTE:** memória anterior do site registra Firebase Authentication e Cloud Firestore com perfis usuarios/{uid}, roles e minecraftNick, e sincronização de perfis testada anteriormente pelo usuário. Não houve teste de integração SiteSic nesta conversa; não afirmar que regras atuais ou plugin foram implementados.

**PENDENTE:** confirmar estado atual do site e regras Firestore, definir autenticação do serviço e vínculo UID↔UUID, contrato de dados, periodicidade, fila/persistência, catálogo de recompensas e política de duplicação. Roletas e passe de temporada ficam em aberto por decisão do usuário.

**PRÓXIMO PASSO:** projetar e testar a comunicação mínima bidirecional com Firebase (leitura de uma solicitação de teste e publicação de confirmação), antes de implementar recompensas reais ou cadastro. Não modificar produção sem autorização.

**AUTORIA:** requisitos e escolhas de funcionamento fornecidos pelo usuário; arquitetura e ressalvas técnicas propostas pelo assistente. Nenhum artefato executável produzido.

<END UPDATE>

---

# EtherPark — eventos, minigames e continuidade

UPDATE > 15/12/26 - 00:01 - M002A

**SESSÃO:** K-20261215-030107Z-etherpark

**PROJETO E OBJETIVO:** EtherCraft. Planejar eventos integrados entre site, Discord e Minecraft, preservando a memória do reino e limitando a carga do servidor.

**BASE:** mrserluiz/EtherCraft, branch `planejamento/eventos-e-cronicas`, commit `4a36fbc03173f8fd3c128c5ecdb9efdddd8833c7`. Manter os documentos fora do site. A branch é pública no GitHub.

**DECISÕES E MOTIVOS:**

- Anunciar o fim de semana na segunda-feira pelo site e Discord. Sortear microeventos de terça a quinta. Temporadas têm prioridade e podem coexistir com eventos compatíveis.
- As Crônicas do Reino ligam resultados medievais a missões futuras. O histórico competitivo é separado. EtherPark é a própria Dimensão dos Jogos.
- Aproveitar o pavilhão existente. De sexta a domingo, abrir apenas a área restrita para um minigame por fim de semana. Manter as demais atrações desligadas até outro evento autorizado. Fora das sessões, fechar o acesso e descarregar a dimensão se possível.
- Separar pontos de ranking e fichas acumuláveis. Na volta ao mundo medieval, trocar fichas por roupas e outros prêmios na Loja de Fichas.

**VALIDADO:** 15 jogos catalogados no GitHub. O Esconde-esconde tem proposta detalhada e os outros 14 arquivos foram criados vazios para preenchimento futuro. A equipe relatou que o bloco em queda ficou visível no Java e no Bedrock.

**PENDENTE:** minigames e integração com Maestro, ZioBot e ZioAI em planejamento. Falta validar acertos, desempenho e balanceamento. Sabotagem no EtherPark é um nome provisório. Qualquer uso do parque além do pavilhão precisa respeitar a restrição de acesso.

**PRÓXIMO PASSO:** quando autorizado, testar o Esconde-esconde com escala 0,55 e invisibilidade. Alternar Java e Bedrock nos dois papéis e testar golpes no centro e nas bordas do disfarce contra uma parede. Verificar se o procurador recebe penalidade indevida. Comparar Falling Block e Block Display.

**VÍNCULOS:** [Eventos e Crônicas](https://github.com/mrserluiz/EtherCraft/blob/planejamento/eventos-e-cronicas/docs/planejamento/eventos-e-cronicas.md) · [Pasta dos jogos](https://github.com/mrserluiz/EtherCraft/tree/planejamento/eventos-e-cronicas/docs/planejamento/jogos) · [Esconde-esconde](https://github.com/mrserluiz/EtherCraft/blob/planejamento/eventos-e-cronicas/docs/planejamento/jogos/esconde-esconde.md)

<END UPDATE>

---

# Continuidade da Wiki: paginação e virada de página

UPDATE > 02/12/26 - 22:54 - M001A

- **Decisão de layout:** usar o rótulo **MECÂNICAS**. A lista deve ter **8 entradas por página**, em ordem alfabética. O excedente segue para a página seguinte. O limite inicial de 10 foi substituído por 8. Manter pouco espaço entre as entradas.
- **Virada de página:** usar os quadros de um GIF transparente como sobreposição temporária durante a troca de página. A animação deve passar sobre o conteúdo do livro, mas abaixo do menu flutuante.
- **Teste relatado:** o efeito apareceu no Chrome e ficou próximo do visual desejado. No Opera, não apareceu no teste relatado. A causa não foi confirmada; não assumir que seja a ordem das camadas.
- **Próximo passo:** acelerar o efeito, confirmar que o menu flutuante permanece acima e retestar a troca no Chrome e no Opera.

<END UPDATE>

---

# UPDATE — ETHERCRAFT SITE
## Firebase, Perfil, Área Administrativa, Wiki + Firestore e próximos passos visuais
### Data: 16/09/2026

---

# 1. OBJETIVO ATUAL

O site EtherCraft evoluiu da fase de autenticação básica para uma estrutura funcional com:

- Firebase Authentication;
- perfis persistentes via Firestore;
- sistema de roles;
- área administrativa;
- listagem de usuários;
- Wiki conectada ao Firestore;
- CRUD administrativo da Wiki;
- preparação para upload de imagens via Cloudinary;
- nova direção visual da Wiki baseada em livros temáticos.

O repositório principal continua sendo:

`https://github.com/mrserluiz/EtherCraft`

Hospedagem:

`https://mrserluiz.github.io/EtherCraft/`

---

# 2. FIREBASE — ESTADO ATUAL

Projeto Firebase:

`EtherCraft`

Project ID:

`ethercraft-378c3`

Authentication:

- Email/Password ✅
- Cadastro ✅
- Login ✅
- Logout ✅
- Recuperação de senha ✅
- Verificação de e-mail ✅
- Persistência de sessão ✅
- Domínio `mrserluiz.github.io` autorizado ✅

Firebase JS SDK utilizado:

`12.18.0`

`js/firebase.js` inicializa:

- Firebase App;
- Authentication;
- persistência local;
- Cloud Firestore.

---

# 3. FIRESTORE — IMPLEMENTADO E FUNCIONAL

A antiga etapa planejada de Firestore foi concluída.

Estrutura usada:

```text
usuarios/
  {uid}/
    nome
    email
    minecraftNick
    avatar
    role
    favoritos
    recentes
    criadoEm
```

Fluxo:

```text
Firebase Authentication
        ↓
       UID
        ↓
Firestore
usuarios/{uid}
```

Ao abrir o perfil:

- se o documento já existe, é lido normalmente;
- se não existe, é criado automaticamente;
- dados antigos locais podem ser migrados para o Firestore.

O usuário testou a sincronização entre sessões/dispositivos e confirmou que os dados reapareceram corretamente.

Portanto:

Firestore perfil persistente:
✅ FUNCIONANDO

Sincronização entre sessões:
✅ FUNCIONANDO

---

# 4. ROLES E SEGURANÇA

Roles atuais utilizadas:

```text
player
admin
```

A conta administrativa foi promovida manualmente pelo Firebase Console para:

```text
role: "admin"
```

A intenção é impedir que o próprio cliente eleve permissões.

Security Rules publicadas com lógica de:

- jogador lê o próprio perfil;
- admin pode ler qualquer perfil;
- jogador pode editar o próprio perfil sem alterar `role`;
- admin pode editar qualquer usuário;
- admin pode excluir documentos de usuários;
- conteúdo da Wiki pode ser lido publicamente;
- somente admin pode criar/editar/excluir conteúdo da Wiki.

Princípio obrigatório:

Nunca confiar apenas em JavaScript para segurança de cargo.

A autorização real deve permanecer nas Firestore Security Rules.

---

# 5. PERFIL DO JOGADOR — ESTADO ATUAL

Página:

`pages/perfil.html`

Script:

`js/profile.js`

Funcionalidades:

- avatar;
- nome de exibição;
- nome Minecraft;
- e-mail;
- status de verificação;
- edição do perfil;
- logout;
- favoritos;
- páginas recentes;
- progresso de eventos visual;
- leitura do `role` via Firestore.

O sistema de avatar continua fechado:

- emojis oficiais;
- futuramente PNGs oficiais;
- não permitir foto externa arbitrária por URL.

Correções anteriores do avatar continuam válidas:

- linha horizontal removida;
- centralização corrigida;
- hover `Editar foto` funcionando;
- modal centralizado.

---

# 6. PERFIL ADMIN — VISUAL

Quando o Firestore retorna:

```text
role: "admin"
```

o perfil muda visualmente.

Regras atuais:

- nome do perfil fica verde;
- aparece botão `Área Administrativa`;
- botão fica no canto superior direito do card inteiro do perfil;
- posicionamento absoluto;
- não altera o tamanho do card.

O usuário enviou uma referência visual marcando a área desejada e confirmou depois:

`perfeito`

Portanto a posição atual do botão ADM deve ser preservada.

---

# 7. ÁREA ADMINISTRATIVA

Página criada:

`pages/admin.html`

Script:

`js/admin.js`

A área administrativa atualmente possui:

- validação de sessão;
- validação de `role == admin`;
- redirecionamento para perfil se não for admin;
- leitura da coleção `usuarios`;
- listagem dos usuários;
- tabela com:
  - Nome no Minecraft;
  - Nome de exibição;
  - Cargo;
- contador de usuários;
- destaque visual para Admin.

Objetivo futuro:

expandir a área ADM para ferramentas adicionais, inclusive gestão da Wiki.

---

# 8. MENU E NAVEGAÇÃO GLOBAL

Ordem oficial:

```text
Home
Eventos
Regras
Como Jogar
Wiki
Login / Perfil
```

Regras:

- `Wiki` sempre penúltimo;
- `Login / Perfil` sempre último;
- deslogado → `Login`;
- logado → `Perfil`.

`js/main.js` faz atualização dinâmica da conta e sessão.

Correções já confirmadas:

- `pages/regras.html` usa caminho correto para `../js/main.js`;
- `pages/eventos.html` usa caminho correto;
- navegação das páginas foi ajustada;
- páginas internas da Wiki devem usar `../../js/...`.

---

# 9. SESSÃO

Persistência local do Firebase está ativa.

Política própria de inatividade:

`12 horas`

Com atividade do usuário:

- sessão permanece.

Após longa inatividade:

- logout automático.

Logout manual também permanece disponível.

---

# 10. FAVORITOS E RECENTES

Anteriormente eram apenas locais.

Agora a estrutura Firestore do perfil possui:

```text
favoritos
recentes
```

A integração atual usa esses campos no perfil persistente.

O site também mantém chaves locais como fallback/cache durante a transição.

Status:

Favoritos:
✅ ESTRUTURA FIRESTORE

Recentes:
✅ ESTRUTURA FIRESTORE

Sincronização principal de perfil:
✅ CONFIRMADA

---

# 11. PROGRESSO DE EVENTOS

Seção visual existe no perfil:

`🏆 Progresso de eventos`

Estado:

Interface:
✅ EXISTE

Dados reais de eventos:
❌ AINDA NÃO IMPLEMENTADOS

Integração com eventos:
❌ AINDA NÃO IMPLEMENTADA

Não interpretar o `0%` atual como progresso real.

---

# 12. WIKI — ESTRUTURA DE PÁGINAS

Página inicial:

`pages/wiki.html`

Categorias:

```text
pages/wiki/
├── mecanicas.html
├── receitas.html
├── bestiario.html
├── dimensoes.html
├── encantamentos.html
└── economia.html
```

Dados antigos estáticos ainda existem em:

```text
data/wiki/
├── mecanicas.json
├── receitas.json
├── mobs.json
├── dimensoes.json
├── encantamentos.json
└── economia.json
```

Esses JSONs agora funcionam como fonte inicial/fallback, não como destino definitivo de publicação.

---

# 13. WIKI + FIRESTORE — IMPLEMENTADO

Arquivo criado:

`js/wiki-firestore.js`

Responsabilidades:

- conectar a Wiki ao Firestore;
- ler conteúdo por categoria;
- gravar conteúdo;
- excluir conteúdo;
- verificar role atual;
- importar automaticamente JSON inicial quando a coleção está vazia e o usuário é Admin.

Estrutura Firestore:

```text
wiki/
  receitas/
    entries/{id}
  mobs/
    entries/{id}
  encantamentos/
    entries/{id}
  dimensoes/
    entries/{id}
  economia/
    entries/{id}
  mecanicas/
    entries/{id}
```

A Wiki usa:

```text
wiki/{categoria}/entries/{id}
```

Security Rules:

- leitura pública;
- escrita apenas por admin.

---

# 14. MIGRAÇÃO JSON → FIRESTORE

Lógica atual:

```text
abrir categoria
      ↓
Firestore verifica entries
      ↓
se vazio + usuário admin
      ↓
carrega data/wiki/*.json
      ↓
cria documentos no Firestore
```

Se Firestore estiver indisponível:

- a página tenta carregar o JSON local como fallback.

Portanto o design/conteúdo não deve simplesmente desaparecer por falha de backend.

---

# 15. CRUD ADMINISTRATIVO DA WIKI

`js/wiki-content.js` foi atualizado.

Admin atualmente pode visualizar controles:

```text
[ + Adicionar ]
[ ✏️ Editar ]
[ 🗑️ Excluir ]
```

Jogador comum:

- não vê esses controles.

A detecção de admin foi reforçada:

- lê estado global da autenticação;
- também consulta o role via Firestore.

Excluir:

- exige confirmação antes de apagar;
- chama Firestore;
- remove o conteúdo da interface após sucesso.

Salvar:

- grava diretamente no Firestore;
- alteração passa a ser global para todos os visitantes.

Arquivos envolvidos:

```text
js/wiki-content.js
js/wiki-firestore.js
css/pages/wiki-content.css
```

---

# 16. WIKI — DESIGN VISUAL ATUAL VS NOVA DIREÇÃO

IMPORTANTE:

O usuário enviou novas referências visuais em 16/09/2026.

As alterações feitas até aqui na Wiki foram principalmente FUNCIONAIS.

O usuário informou:

`não vejo as alterações visuais no site`

Isso é esperado porque a integração Firestore/CRUD ainda preserva majoritariamente a estrutura visual anterior.

Nova decisão visual:

## Página inicial da Wiki

Usar um livro genérico como identidade visual inicial.

Referência enviada como:

`Imagem 1`

## Categorias da Wiki

Usar um novo fundo/base de livro aberto para:

- Bestiário;
- Receitas;
- Encantamentos;
- Dimensões;
- Economia;
- Mecânicas.

Referência enviada como:

`Imagem 5`

A ideia é que o Firestore apenas forneça os dados.

O design de livro deve permanecer como camada visual independente.

---

# 17. RESPONSIVIDADE DO NOVO LIVRO

No desktop:

```text
┌──────────────────────────────────────┐
│          LIVRO ABERTO               │
│                                      │
│ página esquerda | página direita     │
│                                      │
└──────────────────────────────────────┘
```

No mobile:

NÃO encolher o livro inteiro até o texto ficar ilegível.

A experiência desejada é separar visualmente:

```text
[PÁGINA ESQUERDA]
       ↓
 próxima
       ↓
[PÁGINA DIREITA]
```

Ou mecanismo equivalente de paginação/folheio.

A referência mobile foi enviada pelo usuário.

---

# 18. FONTE MINECRAFT

O usuário enviou:

`minecraft.zip`

O ZIP contém uma fonte para uso nos elementos temáticos dos livros.

Arquivo citado:

`Minecraft.ttf`

Direção de uso:

- títulos de livros;
- capítulos;
- elementos visuais Minecraft;
- partes futuras do site quando fizer sentido.

NÃO aplicar indiscriminadamente a todo o site.

Texto comum deve preservar legibilidade.

Planejamento de estrutura:

```text
assets/fonts/Minecraft.ttf
```

IMPORTANTE:

não compartilhar externamente o arquivo de fonte.

---

# 19. CLOUDINARY — NOVA ETAPA

O usuário quer armazenar as imagens da Wiki no Cloudinary.

Objetivo:

```text
Admin escolhe imagem
      ↓
Cloudinary
      ↓
URL segura
      ↓
Firestore salva URL
      ↓
Wiki renderiza imagem
```

Tipos previstos:

- imagem de mob;
- ícone de drop;
- ingredientes de receita;
- resultado de receita;
- imagem de encantamento;
- ícones de equipamentos;
- imagem de dimensão;
- imagem de mecânica;
- imagens de economia.

Não salvar binários diretamente no Firestore.

Firestore deve guardar apenas URLs e metadados.

---

# 20. CLOUDINARY — ACESSO E UPLOAD PRESET

Foi discutida a criação de:

`Unsigned Upload Preset`

Nome sugerido:

`ethercraft_wiki`

Configuração planejada:

```text
Signing mode: Unsigned
Asset folder: EtherCraft/Wiki
Allowed formats: png, webp, jpg, jpeg
Unique filename: ON
Disallow public ID: ON
```

Nunca colocar no frontend:

- Cloudinary API Secret;
- senha;
- credenciais privadas.

Cloud name e preset unsigned podem ser usados pelo cliente.

O usuário informou que em outra instância consegue trabalhar no Cloudinary pelo navegador suspenso / Cloud Browser do ChatGPT Work.

Decisão:

Ao mudar de instância, usar Work/Cloud Browser para operar diretamente o Cloudinary e configurar tudo de uma vez.

Esta conversa NÃO possui o mesmo acesso de navegador da outra instância.

---

# 21. PRÓXIMO FLUXO RECOMENDADO NA NOVA INSTÂNCIA

Objetivo: fazer a próxima fase em bloco, evitando pequenos remendos separados.

Sequência recomendada:

1. Abrir o Cloudinary via Work/Cloud Browser.
2. Criar/verificar `Unsigned Upload Preset`.
3. Organizar pasta de assets da Wiki.
4. Definir `cloud_name` e `upload_preset` no frontend, sem segredo.
5. Criar upload direto pelo painel ADM da Wiki.
6. Salvar URLs no Firestore.
7. Integrar upload aos campos do editor da Wiki.
8. Adicionar a fonte Minecraft ao projeto.
9. Aplicar o novo visual de livro da Imagem 5 às categorias.
10. Manter Imagem 1 como direção visual da entrada da Wiki.
11. Criar comportamento mobile página esquerda → página direita.
12. Testar CRUD completo:

```text
Admin
 ↓
Adicionar conteúdo
 ↓
Upload imagem
 ↓
Cloudinary
 ↓
URL
 ↓
Firestore
 ↓
Wiki pública
```

---

# 22. COMMITS IMPORTANTES DESTA FASE

Perfil ADM / botão área administrativa:

```text
9e876aace6f6e8bf7472e5490c6a55c10a0af019
c2a84bd3af70d7fcf6630cad330e4ccb0136444e
```

Área administrativa:

```text
55e27ddccc56ecda743a202fe1d0c270d44afa27
b841c5d204d46c42db4b930682e1cc0b42e4adc7
```

Botão do perfil apontando para Admin:

```text
4a201c030d00ad9859eedbda70661c94381d6de8
```

Wiki + Firestore:

```text
88f3bf5c1f151c566cf999dd327116080cf20a91
e06884e859d5b5f43d766c1f1670657e773610dc
```

Atualizações das páginas da Wiki para nova integração:

```text
074f7aa791bb7b23304d5cf225952503e7cc5c16
ca4caa14957264e0fdadd709b198c12a0d3a6f53
73c68c881de95ccccee77f4f3aff9053971f4d96
af9c4d9c4fc3bbda2af8dc697d1c8f59a60961d3
23d3c5828df166614f3c7c851a9fd8d096a6d2b4
fd4be27f31cd03e3e3cd9062b8e5fb095c5c4db9
```

CRUD / delete / reconhecimento de Admin na Wiki:

```text
408884dfa5564dc350ba0bb800f521be2f976a23
f7a290b1653c08c4c13b786e1ea7651587b0f7f2
```

---

# 23. REGRAS DE PATHS DO GITHUB PAGES

Manter:

## Root

```text
index.html
```

usar:

```text
pages/...
js/...
css/...
```

## Dentro de `/pages/`

usar:

```text
../index.html
../js/...
../css/...
```

## Dentro de `/pages/wiki/`

usar:

```text
../../index.html
../../js/...
../../css/...
../../data/...
```

A pasta correta é minúscula:

`pages/`

GitHub Pages é case-sensitive.

---

# 24. ARQUIVOS PRINCIPAIS ATUAIS

```text
EtherCraft
│
├── index.html
│
├── pages/
│   ├── login.html
│   ├── perfil.html
│   ├── admin.html
│   ├── eventos.html
│   ├── regras.html
│   ├── wiki.html
│   └── wiki/
│       ├── mecanicas.html
│       ├── receitas.html
│       ├── bestiario.html
│       ├── dimensoes.html
│       ├── encantamentos.html
│       └── economia.html
│
├── js/
│   ├── firebase.js
│   ├── auth.js
│   ├── profile.js
│   ├── admin.js
│   ├── main.js
│   ├── wiki.js
│   ├── wiki-content.js
│   ├── wiki-firestore.js
│   └── wiki-motion.js
│
├── css/
│   ├── reset.css
│   ├── base.css
│   ├── components.css
│   └── pages/
│       ├── wiki.css
│       ├── wiki-content.css
│       └── wiki-motion.css
│
├── data/
│   └── wiki/
│       ├── receitas.json
│       ├── mobs.json
│       ├── encantamentos.json
│       ├── dimensoes.json
│       ├── economia.json
│       └── mecanicas.json
│
├── assets/
│   ├── images/
│   │   └── wiki/
│   │       ├── livro-inicial        ← PLANEJADO / referência enviada
│   │       └── livro-categoria      ← PLANEJADO / referência enviada
│   └── fonts/
│       └── Minecraft.ttf            ← ARQUIVO ENVIADO / AINDA INTEGRAR
│
└── Firebase EtherCraft
    ├── Authentication              ✅
    ├── Firestore usuarios          ✅
    ├── Roles                       ✅
    ├── Rules administrativas       ✅
    └── Wiki Firestore              ✅ estrutura/código
```

---

# 25. ESTADO ATUAL CONSOLIDADO

## CONFIRMADO / FUNCIONAL

Authentication:
✅

Perfil persistente:
✅

Firestore usuários:
✅

Sincronização entre sessões:
✅

Role `admin`:
✅

Security Rules administrativas:
✅ PUBLICADAS

Nome verde para Admin:
✅

Botão Área Administrativa:
✅ posição aprovada

Página Admin:
✅

Tabela de usuários:
✅

Listagem de nick Minecraft:
✅

Wiki com Firestore:
✅ CÓDIGO IMPLEMENTADO

CRUD Admin da Wiki:
✅ CÓDIGO IMPLEMENTADO

Leitura pública da Wiki via Rules:
✅ LIBERADA

JSON fallback:
✅

## AINDA PRECISA DE TESTE / FINALIZAÇÃO

Migração de todas as categorias para Firestore:
🟡 TESTAR categoria por categoria

Edição real de entrada e recarregamento:
🟡 TESTAR

Exclusão real:
🟡 TESTAR

Upload de imagens Cloudinary:
❌ AINDA NÃO IMPLEMENTADO

Unsigned Upload Preset:
❌ AINDA NÃO CONFIGURADO NESTA INSTÂNCIA

Novo visual de livro das categorias:
❌ AINDA NÃO IMPLEMENTADO

Fonte Minecraft no GitHub:
❌ AINDA NÃO INTEGRADA

Responsividade livro página esquerda/direita:
❌ AINDA NÃO IMPLEMENTADA

Progresso real de eventos:
❌ NÃO IMPLEMENTADO

---

# 26. DECISÕES IMPORTANTES PARA CONTINUIDADE

1. Não redesenhar a Wiki apenas por causa do Firestore.
2. Firestore é camada de dados; livro é camada visual.
3. Jogadores comuns não veem ferramentas ADM.
4. Admin pode adicionar, editar e excluir conteúdo.
5. Segurança real deve permanecer nas Rules.
6. Imagens da Wiki devem ir para Cloudinary; Firestore guarda URL.
7. Não colocar API Secret do Cloudinary no frontend.
8. Fonte Minecraft deve ser usada de forma temática, não global.
9. Desktop usa livro aberto com duas páginas.
10. Mobile deve apresentar as páginas separadamente em sequência/paginação, e não simplesmente encolher tudo.
11. A entrada da Wiki usa direção visual do livro genérico enviado como Imagem 1.
12. Categorias usam o novo fundo de livro enviado como Imagem 5.
13. Preservar design já aprovado do restante do site.
14. Continuar compatível com GitHub Pages.
15. Sempre verificar arquivos atuais no repositório antes de grandes alterações.

---

# 27. PRÓXIMA ETAPA NA NOVA INSTÂNCIA

Abrir o projeto em uma instância com **Work / Cloud Browser** disponível para operar o Cloudinary diretamente.

Começar por:

```text
Cloudinary
├── configurar/verificar unsigned upload preset
├── organizar EtherCraft/Wiki
└── obter cloud_name + preset público
```

Depois continuar no GitHub:

```text
Wiki
├── upload direto de imagem pelo editor ADM
├── URL salva no Firestore
├── integração da Minecraft.ttf
├── novo visual dos livros
└── mobile em páginas separadas
```

---

# STATUS FINAL DESTE UPDATE

```text
AUTHENTICATION              ✅ FUNCIONAL
PERFIL                      ✅ FUNCIONAL
FIRESTORE PERFIL            ✅ FUNCIONAL
ROLE ADMIN                  ✅ FUNCIONAL
RULES ADMIN                 ✅ PUBLICADAS
ÁREA ADMINISTRATIVA         ✅ FUNCIONAL
LISTA DE USUÁRIOS           ✅ FUNCIONAL
WIKI FIRESTORE              ✅ IMPLEMENTADO EM CÓDIGO
WIKI CRUD ADMIN             ✅ IMPLEMENTADO EM CÓDIGO
WIKI VISUAL NOVO            ❌ PENDENTE
CLOUDINARY                  ❌ PENDENTE NESTA INSTÂNCIA
MINECRAFT.TTF               🟡 ARQUIVO ENVIADO / PENDENTE INTEGRAÇÃO
PROGRESSO DE EVENTOS        ❌ PENDENTE
```

# MAPA FINAL PARA CONTINUIDADE

```text
EtherCraft
│
├── Site principal
│   ├── Home
│   ├── Eventos
│   ├── Regras
│   ├── Login
│   ├── Perfil
│   └── Área Administrativa
│
├── Conta
│   ├── Firebase Authentication
│   ├── Firestore usuarios/{uid}
│   ├── roles player/admin
│   └── sessão 12h
│
├── Wiki
│   ├── Entrada visual em livro
│   ├── Mecânicas
│   ├── Receitas
│   ├── Bestiário
│   ├── Dimensões
│   ├── Encantamentos
│   └── Economia
│
├── Backend
│   ├── usuarios/{uid}
│   └── wiki/{categoria}/entries/{id}
│
├── Administração Wiki
│   ├── + Adicionar
│   ├── Editar
│   └── Excluir
│
└── Próxima fase
    ├── Cloudinary
    ├── upload de imagens
    ├── Minecraft.ttf
    ├── novo fundo de livro
    └── mobile página esquerda → direita
```


---
# UPDATE — 18/12/2026 — Natal 2026 / coleção exclusiva
Decisão do usuário: usar agora os ícones originais no site; posteriormente criar pack independente ethercraft_natal_2026 no CraftEngine, preservando 2025. Recebidos 13 itens de inventário e versão 64x64 da lança. Materiais/encantamentos propostos, não aprovados definitivamente: chapéu LEATHER_HELMET Proteção IV; peitoral/calça/botas diamante Proteção IV (botas Peso Pena IV); espada diamante Afiação V; lança DIAMOND_SPEAR a validar; maça MACE Densidade V; picareta diamante Eficiência V Fortuna III; pá/enxada diamante Eficiência V; panetone BREAD, chocotone COOKIE, chocolate quente HONEY_BOTTLE. Durabilidade III e Remendo opcionais; GoldenPot encantamentos futuros. Lore exclusiva Natal 2026, nome personalizado, remetente/destinatário e mensagem do site no presente entregue; integração ainda não implementada. Armadura equipada requer texturas próprias. Java/Bedrock via CraftEngine/EtherTexture. Catálogo atual mantém oito opções autorizadas; pá, enxada e alimentos ainda sem decisão de elegibilidade. PNGs preparados para assets/images/eventos/amigo-secreto/2026/: 01 capacete, 02 peitoral, 03 calça, 04 botas, 0A espada, 0B picareta, 0C lança, 0D maça (chave legada MARTELO), pa, enxada, panetone, chocotone, chocolate-quente. Upload binário pendente; não alterar sorteio ou regras nesta etapa.


---
## DECISÃO — 19/12/2026 — MyPet (LEGADO)
- **Status:** legado / descontinuado no projeto EtherCraft; retirar MyPet dos planos de dependências e do catálogo de mecânicas ativas. Preservar seu registro histórico e créditos ao projeto original.
- **Motivo:** MyPet 3.15.0 é a última versão da linha 3 e, conforme diagnóstico, não suporta Minecraft 26.3; o usuário decidiu não migrar para a oferta comercial MyPet 4.
- **Direção:** desenvolver e integrar o sistema de pets com os plugins próprios do EtherCraft. O projeto responsável e a arquitetura ficam a definir; não prometer substituição funcional antes dos testes.
- **Migração:** manter backup dos dados antigos e, se necessário, desenvolver um importador que preserve vínculos, propriedade e dados relevantes. A desativação/remoção física do JAR no servidor ainda depende da execução operacional; não apagar mundos, configurações ou dados históricos.
