# Atividades gerais de plugins — EtherCraft

================================
UPDATES
================================

UPDATE > 16/12/26 - horário não aferido - M001B

SESSÃO: K-20261216-planejamento-atualizacoes-plugins
CORREÇÃO CONFIRMADA PELO USUÁRIO: a versão-alvo é 26.4; "23.4" em M001A foi erro de digitação. A dúvida sobre o número está encerrada.
OBJETIVO: manter os plugins do EtherCraft atualizados, incluindo a próxima rodada para Minecraft Java Edition/Paper 26.4 e a verificação do suporte ao Java/JDK adequado.
ORIGEM: Sérgio informou que a 26.4 foi lançada recentemente. O lançamento e a disponibilidade de builds Paper não foram verificados independentemente neste registro.
DECISÃO: usar 26.4 como alvo do levantamento. Manter a distinção entre versão do jogo e runtime Java/JDK; conferir requisitos e compatibilidade oficialmente antes de compilar ou instalar.
PENDENTE: inventário atual, disponibilidade de builds Paper 26.4, requisitos Java/JDK e compatibilidade dos plugins, Geyser e Floodgate; testes antes de produção.
PRÓXIMO PASSO: consultar fontes oficiais para montar a matriz de compatibilidade da 26.4 e priorizar as atualizações. Este registro não cria nova automação nem confirma compatibilidade ou atualização do servidor.
<END UPDATE>

UPDATE > 16/12/26 - horário não aferido - M001A

SESSÃO: K-20261216-planejamento-atualizacoes-plugins
PROJETO E OBJETIVO: organizar a próxima rodada de atualização dos plugins do EtherCraft, acompanhando compatibilidade com Minecraft Java Edition, Paper e ambiente Java/JDK.
AUTORIA E ORIGEM: Sérgio solicitou esta memória geral e definiu que o processo começará em breve. Kaelon organizou o plano; nenhuma atualização de servidor foi executada neste registro.
BASE: pedido atual; servidor anteriormente trabalhado em Paper 26.3. Esta memória coordena atividades entre plugins; implementação e testes detalhados permanecem nas memórias próprias de cada projeto.

VERSÃO-ALVO A CONFIRMAR:
- O usuário escreveu literalmente "23.4".
- O contexto anterior menciona Paper 26.3 e uma futura migração para 26.4. Possível erro de digitação, ainda não confirmado; não substituir silenciosamente a versão-alvo.
- "Nova versão do Java" também deve ser distinguida: versão do jogo Minecraft Java Edition versus versão do runtime Java/JDK usado para executar e compilar o servidor. Verificar ambos antes da migração.

DECISÕES E PLANO:
1. Confirmar versão-alvo e inventariar versões efetivamente instaladas dos plugins, dependências, Paper e Java.
2. Consultar fontes oficiais: releases/documentação PaperMC e Minecraft Java Edition; requisitos Java do Paper; releases/notas dos mantenedores de cada plugin.
3. Verificar separadamente Java/JDK mínimo exigido, runtime recomendado/suportado e alvo de compilação de cada plugin. Existência de um JDK mais recente não prova suporte de Paper ou dos plugins.
4. Priorizar dependências compartilhadas e conexão Java/Bedrock: Paper, Geyser, Floodgate e componentes de protocolo utilizados; depois bibliotecas, plugins de terceiros e plugins/addons próprios.
5. Para cada plugin, registrar versão atual, versão candidata, suporte declarado, evidência, dependências, resultado de compilação e teste real, pendências e possibilidade de retorno.
6. Fazer backup e validar em ambiente de teste antes da troca em produção. Testar inicialização, persistência, comandos, integrações e funcionalidades relevantes em Java e Bedrock.
7. Alterar código apenas quando necessário e dentro da tarefa autorizada; preservar configurações e dados. Registrar incompatibilidades, correções e motivos nas memórias específicas.
8. Ao concluir cada etapa, atualizar este acompanhamento com links para os registros específicos, sem copiar todo o histórico técnico.

ESTADO INICIAL:
- Planejamento iniciado; versão-alvo pendente de confirmação.
- Nenhuma consulta atual de releases ou suporte Java/JDK foi realizada neste checkpoint.
- Nenhum plugin está declarado compatível com a nova versão apenas com base neste plano.
- EtherNPCplus possui memória própria com artefato 1.3.0-Paper26.3 e verificações anteriores; isso não confirma suporte a uma versão posterior.
- O inventário completo e a ordem exata de atualização serão definidos a partir dos arquivos e versões atuais, sem presumir que listas antigas continuam válidas.

MODELO DE ACOMPANHAMENTO:
Plugin | Versão instalada | Candidata | Paper/Minecraft alvo | Java/JDK | Fonte oficial e data | Testes | Estado/próxima ação

PENDENTE: esclarecer "23.4"; confirmar disponibilidade da versão-alvo e suporte do conjunto Paper/plugins ao Java/JDK correspondente.
PRÓXIMO PASSO: confirmar a versão pretendida e começar pelo levantamento oficial de Paper + Java/JDK + compatibilidade Geyser/Floodgate, antes de editar ou instalar builds.
VÍNCULOS: [Índice de projetos](INDEX.md); [EtherNPCplus](EtherNPCplus.md). Consultar no índice as memórias próprias dos demais projetos quando entrarem na rodada.

<END UPDATE>
