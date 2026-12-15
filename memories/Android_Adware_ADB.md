# Diagnóstico de adwares Android via ADB — memória técnica

Escopo: investigação de anúncios invasivos em celulares Android/Xiaomi usando ADB no PowerShell. Não registrar números de série, identificadores de aparelhos, dados pessoais de terceiros ou conteúdo privado.

## UPDATES

UPDATE > 15/12/26 - 00:22 - M001A

SESSÃO: K-20261215-adware-android-adb
OBJETIVO: preservar procedimentos e resultados verificáveis de duas investigações de anúncios em tela cheia, para reutilização em atendimentos futuros.

### Ambiente e método
- Windows PowerShell, Android Platform Tools em `D:\DownLoads 0.2.5\platform-tools-latest-windows\platform-tools`; executar `.\adb.exe` dentro da pasta, ou usar caminho absoluto com operador `&`.
- Confirmar dispositivo autorizado com `.\adb.exe devices -l`. ADB retorna `device` quando a depuração USB está autorizada.
- Capturar DURANTE o anúncio, sem fechá-lo:
```powershell
.\adb.exe shell dumpsys activity activities | Select-String "topResumedActivity|ResumedActivity|mFocusedApp"
.\adb.exe shell dumpsys window | Select-String "mCurrentFocus|mFocusedApp|mObscuringWindow"
.\adb.exe shell dumpsys activity recents | Select-String "Recent #|realActivity=|baseActivity=|Task\{"
```
- Distinguir pacote responsável pela janela/atividade visível de bibliotecas de publicidade, processos em segundo plano e pacotes apenas suspeitos.
- Desativação reversível: `.\adb.exe shell am force-stop PACOTE` e `.\adb.exe shell pm disable-user --user 0 PACOTE`. Reativar: `.\adb.exe shell pm enable --user 0 PACOTE`.
- Desinstalação para usuário principal (após confirmação e consentimento): `.\adb.exe shell pm uninstall --user 0 PACOTE`. Atenção: pode apagar dados do aplicativo. Verificar ausência com `.\adb.exe shell pm list packages -3 | Select-String "PACOTE"`.

### Caso 1 — anúncio identificado e remoção confirmada
- Relato: anúncios invasivos começaram em 07/11/2026. Modo avião suprimiu temporariamente anúncios; reinício/retorno da rede não comprovavam resolução.
- Evidência capturada enquanto o anúncio estava aberto:
  - `topResumedActivity` e `mCurrentFocus`: `com.svcapp.magic.new/com.mbridge.msdk.config.activity.MBRewardVideoActivity`.
  - `mObscuringWindow` e `realActivity`: `com.svcapp.magic.new/com.master.apps.manager.presentation.activity.MainActivity`.
  - `Recent #0`: tarefa de `com.svcapp.magic.new`.
- Conclusão confirmada: `com.svcapp.magic.new` exibiu o anúncio capturado. A atividade `MBRewardVideoActivity` corresponde a publicidade em vídeo do SDK MBridge/Mintegral. Atualização registrada em 07/11/2026 22:57:31; versão 1.2.09x.
- Ação do usuário: `pm uninstall --user 0 com.svcapp.magic.new` retornou `Success`; `pm list packages -3 | Select-String "svcapp"` não retornou pacotes. Usuário posteriormente confirmou que o problema daquele aparelho foi resolvido.
- Investigação paralela: `com.trimmo.androidclean.moci` (versão 1.0.2, instalado em 07/11/2026 22:10:30 pela Google Play) tinha `RECEIVE_BOOT_COMPLETED` concedido, atividades `LAUNCHER` e estava em `/data/app`. Foi desativado via `pm disable-user --user 0`, mas os anúncios voltaram; portanto sua responsabilidade NÃO foi comprovada. Estado final conhecido: desativado; não há confirmação de desinstalação.
- Outros candidatos não confirmados: `com.ezt.pdfreader.pdfviewer` (atualizado 07/11 22:59:34); `com.barataoapp` (instalado 08/11 15:18:10).
- `com.tiktok.manager` era pacote de sistema em `/product/app/TiktokSubPkg`, versão 1.1.0, com `pkgFlags SYSTEM`. Não foi implicado na captura; não remover por mera semelhança com nome TikTok.

### Caso 2 — segundo episódio, captura confirmada; resolução pendente
- Em outra investigação relatada pelo usuário, o ADB capturou anúncio visível:
  - `topResumedActivity`, `ResumedActivity`, `mFocusedApp`, `mCurrentFocus`: `com.mivo.gallery.app/com.corelib.engine.ui.chargingmonitor.ChargingMonitorActivity`.
  - `Recent #0`: `com.mivo.gallery.app`.
  - `mObscuringWindow`: `com.miui.miwallpaper.wallpaperservice.ImageWallpaper`, serviço de papel de parede, sem evidência de culpa.
- Conclusão confirmada: `com.mivo.gallery.app` controlava a atividade em primeiro plano durante o anúncio; associação forte com a tela indesejada, mas não há análise do APK nem confirmação de remoção.
- Ação recomendada: `am force-stop com.mivo.gallery.app` e `pm disable-user --user 0 com.mivo.gallery.app`; o usuário ainda NÃO forneceu resultado desses comandos. Não registrar como executados.
- Pergunta pendente: a tela aparecia ao conectar carregador? `ChargingMonitorActivity` sugere interface ligada a carregamento, mas gatilho não confirmado.

### Lições operacionais e próximos passos
- Não concluir que `RECEIVE_BOOT_COMPLETED`, biblioteca de anúncios ou instalação via Play Store sejam prova isolada de malware.
- Priorizar `dumpsys activity` e `dumpsys window` com o anúncio aberto; o histórico `recents` complementa a identificação.
- Testar uma mudança por vez, distinguir `force-stop`, desativação e desinstalação, e confirmar retorno do usuário.
- Em novas ocorrências: capturar pacote, verificar origem/atividades/permissões, preservar dados, desativar reversivelmente, observar recorrência e só então avaliar remoção.
- Proteção complementar discutida: Google Play Protect, Malwarebytes e Bitdefender; não houve instalação ou teste confirmados desses produtos nesta sessão.
- PENDENTE: confirmar se `com.mivo.gallery.app` foi desativado/removido e se anúncios cessaram; verificar se o segundo episódio ocorreu em aparelho físico diferente, pois o identificador de modelo informado pelo ADB era igual ao anterior.

<END UPDATE>
