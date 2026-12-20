# tailwind.css 다시 만들기 (index.html 의 클래스를 바꾼 뒤 실행)
# 1) Tailwind 공식 실행 파일 v3.4.17 (windows-x64)을 한 번 내려받아 아래 경로에 tailwindcss.exe 로 둠
#    https://github.com/tailwindlabs/tailwindcss/releases/tag/v3.4.17
# 2) 이 스크립트 실행:  powershell -File tools\build-css.ps1 [-Exe 실행파일경로]
param([string]$Exe = "$PSScriptRoot\..\..\tailwind-bin\tailwindcss.exe")
$root = Resolve-Path "$PSScriptRoot\.."
Push-Location $root   # content 경로가 현재 폴더 기준이라 저장소 폴더에서 실행
& $Exe -c "$root\tailwind.config.js" -i "$root\tailwind.input.css" -o "$root\tailwind.css" --minify
Pop-Location
