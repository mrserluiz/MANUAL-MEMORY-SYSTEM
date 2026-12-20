# Zio.Bot-WAEth — Memória de desenvolvimento
UPDATE > 20/12/2026 — WAE-M001
## Escopo aprovado
Projeto independente da ZioIA e Zio.Bot-DSEth, com ciclo de versões e falhas isolados. Administradora de comunicação, não chatbot. Publicar somente comunicados oficiais no grupo de anúncios EtherCraft: eventos, manutenções e atualizações. Publicação automática desejada; sem conversas privadas, coleta de contatos ou respostas automáticas. Não depende de Llama nem Firebase.
## Arquitetura escolhida
GitHub como central editorial de comunicados Markdown; SQLite local como fila persistente, agendamento, histórico e deduplicação; Playwright + Chromium como agente de navegação; Node.js proposto. Licenças gratuitas, hospedagem e número podem ter custos. Repositório de código proposto: Zio.Bot-WAEth, ainda não criado.
## Etapas
1. Verificar termos e suporte oficial da Meta, viabilidade do navegador na hospedagem e alternativa de publicação manual assistida. Automação do WhatsApp Web não é integração oficialmente autorizada; baixa frequência não elimina risco de restrição. Não usar conta pessoal em testes; número dedicado é recomendação.
2. Criar repositório independente, README, configuração, estrutura announcements/eventos, manutencoes, atualizacoes; src, data, sessions e logs locais. Ignorar credenciais, sessão, banco e logs no Git.
3. Definir formato Markdown com ID estável, categoria, texto, aprovação, data e destino permitido. GitHub fornece conteúdo, não comandos executáveis.
4. Implementar consulta periódica ao GitHub e SQLite com estados pendente, aprovado, agendado, enviado, falha e revisão; deduplicação e reconciliação de envio incerto sem reenvio cego.
5. Implementar modo de preparação/preview e publicação manual assistida; avaliar automação somente após revisão de conformidade e autorização de implantação.
6. Restringir destino ao grupo oficial, não ler conversas particulares; limites configuráveis, silêncio noturno, pausa em alertas, botão de desligamento e auditoria. Dois anúncios/dia e silêncio 22h–8h são propostas, não limites oficiais da Meta.
7. Testar destino incorreto, sessão expirada, reinício, duplicação, falhas de rede e confirmação de publicação. Isolar falhas de ZioIA e Discord.
8. Futuramente integrar central editorial e painel administrativo do site por contrato independente, sem tornar Firebase obrigatório.
## Estado
Escopo documentado; nenhum código, repositório de implementação, sessão WhatsApp ou serviço criado. Próximo passo: validar viabilidade e conformidade, depois iniciar V1 mediante autorização.
<END UPDATE>
