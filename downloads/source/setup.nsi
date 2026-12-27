Unicode true
!include "MUI2.nsh"
!include "LogicLib.nsh"
!include "WinVer.nsh"
Name "RTM Web"
OutFile "${OUT}"
InstallDir "$LOCALAPPDATA\Programs\RTM Web App"
RequestExecutionLevel user
SetCompressor /SOLID lzma
ShowInstDetails show
VIProductVersion "1.0.0.0"
VIAddVersionKey "ProductName" "RTM Web"
VIAddVersionKey "CompanyName" "RTM Robô Trader Mágico"
VIAddVersionKey "FileDescription" "Instalador RTM Web para Windows"
VIAddVersionKey "FileVersion" "1.0.0"
!define MUI_ICON "${ICON}"
!define MUI_UNICON "${ICON}"
!define MUI_FINISHPAGE_RUN "$INSTDIR\RTM-Web.exe"
!define MUI_FINISHPAGE_RUN_TEXT "Abrir RTM Web"
!insertmacro MUI_PAGE_WELCOME
!insertmacro MUI_PAGE_INSTFILES
!insertmacro MUI_PAGE_FINISH
!insertmacro MUI_UNPAGE_CONFIRM
!insertmacro MUI_UNPAGE_INSTFILES
!insertmacro MUI_LANGUAGE "PortugueseBR"
Function .onInit
  ${IfNot} ${AtLeastWin10}
    MessageBox MB_ICONSTOP "O RTM Web requer Windows 10 ou Windows 11."
    Abort
  ${EndIf}
FunctionEnd
Section "RTM Web"
  SetShellVarContext current
  SetOutPath "$INSTDIR"
  File /oname=RTM-Web.exe "${LAUNCHER}"
  File /oname=RTM.ico "${ICON}"
  WriteUninstaller "$INSTDIR\Desinstalar-RTM-Web.exe"
  CreateDirectory "$SMPROGRAMS\RTM Web"
  CreateShortcut "$SMPROGRAMS\RTM Web\RTM Web.lnk" "$INSTDIR\RTM-Web.exe" "" "$INSTDIR\RTM.ico"
  CreateShortcut "$DESKTOP\RTM Web.lnk" "$INSTDIR\RTM-Web.exe" "" "$INSTDIR\RTM.ico"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\RTMWebApp" "DisplayName" "RTM Web"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\RTMWebApp" "DisplayVersion" "1.0.0"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\RTMWebApp" "Publisher" "RTM Robô Trader Mágico"
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\RTMWebApp" "UninstallString" '$\"$INSTDIR\Desinstalar-RTM-Web.exe$\"'
  WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\RTMWebApp" "DisplayIcon" "$INSTDIR\RTM-Web.exe"
SectionEnd
Section "Uninstall"
  SetShellVarContext current
  Delete "$DESKTOP\RTM Web.lnk"
  Delete "$SMPROGRAMS\RTM Web\RTM Web.lnk"
  RMDir "$SMPROGRAMS\RTM Web"
  DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\RTMWebApp"
  Delete "$INSTDIR\RTM-Web.exe"
  Delete "$INSTDIR\RTM.ico"
  Delete "$INSTDIR\Desinstalar-RTM-Web.exe"
  RMDir "$INSTDIR"
SectionEnd
