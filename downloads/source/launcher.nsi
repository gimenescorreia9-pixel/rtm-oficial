Unicode true
Name "RTM Web"
OutFile "${OUT}"
RequestExecutionLevel user
SilentInstall silent
AutoCloseWindow true
SetCompressor zlib
Icon "${ICON}"
VIProductVersion "1.0.0.0"
VIAddVersionKey "ProductName" "RTM Web"
VIAddVersionKey "CompanyName" "RTM Robô Trader Mágico"
VIAddVersionKey "FileDescription" "RTM Web - Aplicativo"
VIAddVersionKey "FileVersion" "1.0.0"
!include "LogicLib.nsh"
!include "x64.nsh"
Var Browser
Section
  SetShellVarContext current
  StrCpy $Browser ""
  IfFileExists "$PROGRAMFILES32\Microsoft\Edge\Application\msedge.exe" 0 +3
    StrCpy $Browser "$PROGRAMFILES32\Microsoft\Edge\Application\msedge.exe"
    Goto start
  ${If} ${RunningX64}
    IfFileExists "$PROGRAMFILES64\Microsoft\Edge\Application\msedge.exe" 0 +3
      StrCpy $Browser "$PROGRAMFILES64\Microsoft\Edge\Application\msedge.exe"
      Goto start
  ${EndIf}
  IfFileExists "$PROGRAMFILES32\Google\Chrome\Application\chrome.exe" 0 +3
    StrCpy $Browser "$PROGRAMFILES32\Google\Chrome\Application\chrome.exe"
    Goto start
  ${If} ${RunningX64}
    IfFileExists "$PROGRAMFILES64\Google\Chrome\Application\chrome.exe" 0 +3
      StrCpy $Browser "$PROGRAMFILES64\Google\Chrome\Application\chrome.exe"
      Goto start
  ${EndIf}
  IfFileExists "$LOCALAPPDATA\Google\Chrome\Application\chrome.exe" 0 missing
    StrCpy $Browser "$LOCALAPPDATA\Google\Chrome\Application\chrome.exe"
    Goto start
  missing:
    MessageBox MB_ICONINFORMATION "Para abrir o RTM em uma janela de aplicativo, instale o Microsoft Edge ou o Google Chrome. Você também pode usar o RTM Web pelo site oficial."
    Quit
  start:
    ClearErrors
    Exec '"$Browser" --app="https://rtm-web-demo-diag.onrender.com/painel.html" --user-data-dir="$LOCALAPPDATA\RTM Web App\Perfil" --no-first-run'
    IfErrors 0 +2
      MessageBox MB_ICONSTOP "Não foi possível iniciar o RTM Web. Confira a instalação do navegador."
SectionEnd
