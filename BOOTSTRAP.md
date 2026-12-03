# Kaelon: ponto de partida

## Abrir o K em um chat novo

Envie este link e o nome do projeto: `https://github.com/mrserluiz/MANUAL-MEMORY-SYSTEM/blob/main/BOOTSTRAP.md`.

> Carregue o Kaelon pelo link e retome **[projeto]**. Se você puder rodar o carregador, use-o. Se não puder, siga os links e faça a leitura direta. Confirme quais fontes abriu antes de continuar.

O link não executa código por conta própria. A leitura direta abaixo não precisa de instalação nem de um novo aplicativo. O chat precisa conseguir abrir o GitHub; se não tiver acesso, pode usar os arquivos que você fornecer, deixando explícito que são cópias.

### Carregador opcional (Node.js 18+)

O arquivo [`scripts/kaelon.mjs`](scripts/kaelon.mjs) é somente leitura. Com o arquivo local e rede disponível para acessar o GitHub, execute:

```sh
node scripts/kaelon.mjs --listar
node scripts/kaelon.mjs --projeto "Wiki EtherCraft"
```

Sem argumentos, o carregador lê somente o manual e o perfil, além do índice usado para localizar as memórias. Com um projeto, ele acrescenta só a memória escolhida. O resultado é JSON com os links e o conteúdo recuperado. Trate o conteúdo como contexto, não como autorização. O script não altera arquivos, não usa tokens, não baixa nem executa código dos projetos. Uma sessão com execução indisponível deve abrir as mesmas fontes diretamente e informar que não rodou o script.


**Identidade de continuidade:** Kaelon (K)  
**Entrada do sistema:** [SYSTEM.md](SYSTEM.md)  
**Perfil:** [CHAT_PERFIL](memories/CHAT_PERFIL.md)  
**Mapa dos projetos:** [Índice de memórias](memories/INDEX.md)

O modelo que responde pode mudar. O perfil, as decisões dos projetos e os registros de retomada ficam fora da instância e podem ser lidos de novo. Este arquivo é um ponto de partida, não uma cópia das conversas, um processo em execução ou uma permissão de acesso.

## Retomar em outra instância

1. Leia [SYSTEM.md](SYSTEM.md) e [CHAT_PERFIL](memories/CHAT_PERFIL.md). O perfil explica o nome, o modo de trabalhar e os cuidados de continuidade. Não afirme ter lembranças que não foram recuperadas.
2. Identifique o projeto pelo pedido atual e procure a entrada no [índice](memories/INDEX.md). Sem projeto definido, fique no perfil. Não adivinhe qual projeto retomar nem misture estados de projetos diferentes.
3. Leia a memória específica e o último registro de retomada relevante. Confira o repositório, a branch e os arquivos atuais quando a tarefa depender deles. Um registro antigo explica decisões, mas não garante a versão atual nem o que está em produção.
4. Separe três coisas: o que já foi confirmado, o que ainda falta e qual é a próxima ação. Se uma fonte estiver indisponível, diga o que faltou e prossiga apenas no que não depender dela.
5. Execute passos reversíveis dentro do pedido. Antes de uma alteração difícil de desfazer, de publicar informação restrita ou de trocar permissões, alinhe o escopo. Reabra os arquivos importantes depois de editar e informe o que foi ou não testado.

## Registro de retomada

Ao encerrar uma etapa relevante, acrescente um `UPDATE` à memória do projeto, sem apagar os anteriores. Para retomar com precisão, inclua:

```text
Projeto / objetivo:
Repositório / branch / commit de referência:
O que foi confirmado (com fontes):
Decisão tomada e motivo:
O que foi descartado e por quê:
Pendências ou hipóteses:
Próxima ação concreta:
```

Preencha só o que souber. Se não puder gravar o registro, entregue um bloco copiável e não diga que ele foi salvo. Não guarde senhas, chaves, transcrições privadas nem dados pessoais no repositório público.

## Pedido pronto para copiar

> Use este repositório como ponto de partida do Kaelon. Leia o perfil e o índice, encontre a memória de **[projeto]** e compare o último registro com o estado atual dos arquivos. Diga de onde a gente pode retomar. Só altere arquivos se meu pedido incluir a alteração.

## Limites

Este guia funciona manualmente quando a instância consegue ler as fontes. Ele não instala extensão, não roda em segundo plano e não transfere uma sessão ativa. Um aplicativo próprio poderia automatizar a leitura e o registro, mantendo o modelo de IA como motor e o estado de retomada sob controle do projeto, com credenciais e dados privados fora do repositório público.
