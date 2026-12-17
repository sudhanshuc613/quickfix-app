# QuickFix refresh — 4-line PowerShell upload

ZIP extract folder mein `APPLY.ps1` hai. Script existing clone `Downloads\quickfix-upload-clean` par sirf package ki listed files overlay karta hai; agar us naam ka folder hai par Git repo nahi, pehle timestamped backup banakar official GitHub repo clone karta hai. Repo/branch verify karke Node 22+ check, typecheck aur build chalata hai; successful checks ke baad listed files commit/push karta hai. Previous failed build se expected source files modified hon to retry allow karta hai; unrelated changes par rukta hai. `.env.local`, credentials, database schema ya unrelated files push nahi karta. Vercel `main` se linked ho to production deployment start ho sakti hai.

1. ZIP ko Downloads mein save karo.
2. Neeche ka block paste karo. Yeh sirf temporary extracted update folder delete/recreate karta hai, Git repo delete nahi karta.
3. `APPLY.ps1` successful ho to upload ho chuka hai. Agar koi check/build error de to script ruk jayega aur Git push nahi karega.

```powershell
Add-Type -AssemblyName System.IO.Compression.FileSystem
Remove-Item "$HOME\Downloads\quickfix-patna-visual-seo-refresh" -Recurse -Force -ErrorAction SilentlyContinue
[IO.Compression.ZipFile]::ExtractToDirectory("$HOME\Downloads\quickfix-patna-visual-seo-refresh.zip", "$HOME\Downloads\quickfix-patna-visual-seo-refresh")
Set-Location "$HOME\Downloads\quickfix-patna-visual-seo-refresh"; powershell -ExecutionPolicy Bypass -File .\APPLY.ps1
```

Build ke liye Node.js 22+ chahiye. Map address text/schema included hai; exact office Maps share link milne tak pin/iframe intentionally nahi dala, kyunki address search kisi aur jagah resolve ho sakta hai.
