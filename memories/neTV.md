# neTV — instalação e diagnóstico

## UPDATES

UPDATE > 15/12/26 - horário não aferido - M001A

SESSÃO: K-20261215-netv

PROJETO E OBJETIVO: instalar o player web neTV no Windows sem Docker e configurar uma fonte IPTV autorizada.

BASE: https://github.com/jvdillon/netv (main; commit instalado não confirmado). Memória dedicada ausente no índice consultado. Não confundir com IPTV.PRO.

AUTORIA E ORIGEM: neTV é projeto de terceiros, mantido no repositório jvdillon/netv. O usuário executou os comandos e forneceu os resultados; Kaelon orientou a instalação. Nenhuma alteração no código-fonte foi realizada.

DECISÕES E MOTIVOS:
- Docker Desktop descartado por espaço insuficiente (3379 MiB exigidos, 1992 MiB disponíveis no teste).
- Instalação nativa com Python e ambiente virtual. Python 3.15.0b4 e Git 2.53.0.windows.1 foram identificados. A versão beta exigiu compilação de algumas dependências; preferir Python estável compatível em novas instalações.
- O clone acabou em System32 porque a pasta de destino inicialmente indicada não existia. Recomenda-se reinstalar em pasta de usuário ou outra unidade, fora de System32.

VALIDADO EM 02/08/2026 (histórico visível): clone concluído; ambiente virtual criado; pip install . seguido de python main.py; Uvicorn iniciou na porta 8000 e a tela de criação de administrador abriu. O usuário relatou que a fonte foi adicionada e que filmes e séries apareciam em Live TV. Reprodução efetiva e funcionamento atual não confirmados.

## Comandos de referência (CMD)

```cmd
mkdir D:\Projetos
cd /d D:\Projetos
git clone https://github.com/jvdillon/netv.git
cd netv
python -m venv .venv
.venv\Scripts\activate
python -m pip install --no-cache-dir .
python main.py --port 8000
```

A unidade D: é apenas exemplo; confirmar existência e espaço. Acessar http://localhost:8000. Criar administrador local com senha exclusiva. Em Settings / Sources / Add Source, escolher Xtream API, informar URL base e credenciais do provedor. Max Streams deve respeitar o limite contratado. EPG opcional; timeout de 120 s e agenda 03:00, 15:00 foram sugeridos. Para M3U, formato genérico: `http://SERVIDOR/get.php?username=USUARIO&password=SENHA&type=m3u_plus&output=ts` (ou output=m3u8). Preferir HTTPS quando suportado.

PENDENTE: investigar por que VOD e séries aparecem em Live TV. As mensagens de preload anteriores à configuração não comprovam recebimento de dados do provedor. Verificar tipo de fonte, respostas de get_live_streams, get_vod_streams e get_series, logs e classificação no código. Não apagar toda a pasta cache sem identificar dados persistentes e fazer backup. FFmpeg, reprodução, acesso pela rede e inicialização automática não foram validados.

PRÓXIMO PASSO: confirmar se a fonte ativa é Xtream API ou M3U e diagnosticar a classificação com respostas sanitizadas e logs. Verificar FFmpeg se houver falha de reprodução.

VÍNCULOS: [neTV upstream](https://github.com/jvdillon/netv). Nenhuma credencial ou endereço de provedor real registrado.

<END UPDATE>
