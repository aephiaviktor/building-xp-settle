[Setup]
AppId=org.aephia.building-xp-settle
AppName=Building XP Settle
AppVersion={#Version}
AppPublisher=Aephia
DefaultDirName={localappdata}\Programs\Building XP Settle
DisableDirPage=yes
DisableProgramGroupPage=yes
PrivilegesRequired=lowest
ArchitecturesAllowed=x64compatible
ArchitecturesInstallIn64BitMode=x64compatible
OutputDir=..\dist
OutputBaseFilename=Building-XP-Settle-Setup
Compression=lzma2/fast
SolidCompression=yes
WizardStyle=modern
UninstallDisplayIcon={app}\Building XP Settle.exe

[Files]
Source: "..\node_modules\electron\dist\electron.exe"; DestDir: "{app}"; DestName: "Building XP Settle.exe"; Flags: ignoreversion
Source: "..\node_modules\electron\dist\*"; Excludes: "electron.exe,resources\default_app.asar"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs
Source: "..\dist\app\*"; DestDir: "{app}\resources\app"; Flags: ignoreversion recursesubdirs

[Icons]
Name: "{userprograms}\Building XP Settle"; Filename: "{app}\Building XP Settle.exe"

[Run]
Filename: "{app}\Building XP Settle.exe"; Description: "Launch Building XP Settle"; Flags: postinstall nowait skipifsilent
