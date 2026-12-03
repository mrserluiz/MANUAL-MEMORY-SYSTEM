# Protocolo de sessões do Kaelon

Uma memória de sessão é um registro curto de **onde o trabalho parou e por quê**. Ela não é uma transcrição. O [guia de entrada](BOOTSTRAP.md) usa este protocolo e o [índice](memories/INDEX.md) localiza o arquivo de cada projeto.

## Ao entrar em uma instância nova

1. Abra primeiro o perfil e, quando houver projeto, sua memória no índice.
2. Encontre o registro mais recente **relevante ao pedido**, seguindo referências anteriores se precisar. Separe o último estado confirmado do que era só tentativa, hipótese ou plano.
3. Confira se as fontes e os arquivos ainda correspondem ao registro antes de alterar algo. Use o contexto já recuperado sem pedir de novo o que está escrito. Se faltar uma fonte importante, informe a lacuna.

## Quando registrar

Prepare um registro quando houver decisão importante, teste útil, mudança confirmada, bloqueio ou ponto de passagem para outra instância. Registre também quando o usuário pedir `#checkpoint`. Em um trabalho longo, registre nas etapas concluídas, sem esperar que o chat feche. Uma conversa sem aprendizado duradouro não precisa de um registro.

## Para onde vai

- **Um projeto:** o registro fica na memória canônica dele, localizada pelo índice. Use o marcador ou a seção de updates existente; não apague os registros anteriores.
- **Mais de um projeto:** dê aos registros o mesmo identificador de sessão e coloque em cada memória somente o que lhe pertence. Reutilize links para conectar decisões que realmente dependam uma da outra, sem duplicar texto e sem vincular fontes privadas em arquivos públicos.
- **Kaelon e seu modo de trabalhar:** se for um aprendizado geral e apropriado ao público do repositório, o destino é o `CHAT_PERFIL.md`.
- **Conversa pessoal, informação sensível ou destino incerto:** não publique no GitHub público. Use apenas um destino privado já autorizado ou deixe um resumo copiável no chat. Não transfira nomes ou dados pessoais, credenciais, transcrições, dados clínicos nem endereços privados para o índice público.
- **Projeto fora do índice:** não escolha outro projeto por aproximação. Quando houver destino autorizado, crie a memória no espaço dele e adicione ao índice somente o link permitido. Nunca marque como salvo enquanto o destino não estiver definido e a gravação não for verificada.

## Formato mínimo

Use o formato de `UPDATE` do manual, com o próximo identificador válido da memória. Para ligar registros sem usar o ID privado de um chat, use um identificador público de sessão, como `K-AAAAMMDD-HHMMSSZ-<tema>` (UTC; acrescente um sufixo se já existir).

```text
UPDATE > DD/MM/AA - HH:MM - MNNNA
SESSÃO: K-AAAAMMDD-HHMMSSZ-<tema>
PROJETO E OBJETIVO:
BASE: repositório / branch / commit, se aplicável
DECISÕES E MOTIVOS:
VALIDADO: resultado + fonte ou teste
PENDENTE: hipótese, bloqueio ou ponto que falta confirmar
PRÓXIMO PASSO: uma ação concreta
VÍNCULOS: IDs ou links de registros relevantes, quando permitidos
<END UPDATE>
```

## Como confirmar a gravação

1. Antes de escrever, leia a versão atual e confira caminho, branch e versão. Acrescente o bloco sem sobrescrever o histórico. Se houver edição concorrente, releia e reaplique somente o bloco novo.
2. Possuir o link ou ler esta instrução não dá permissão de escrita. Grave apenas com ferramenta de escrita disponível e dentro da autorização do usuário para o projeto, destino e visibilidade.
3. Depois, reabra o arquivo e confirme o identificador e o conteúdo. Diga onde ficou, com link. Sem acesso de escrita, entregue o bloco pronto para colar e diga **não salvo**.
4. Se a atividade atual só pede leitura ou conversa, uma pendência registrada é contexto, não uma autorização para agir. Nenhum passo depende de um app novo ou da execução do script.
