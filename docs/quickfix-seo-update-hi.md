# QuickFix SEO update — existing repository mein apply karna

Yeh ZIP sirf SEO update ki changed files rakhta hai; isme `.env.local`, credentials, `.git`, `node_modules` ya build output nahi hai. ZIP ko **apne existing** `quickfix-app` Git clone ke root par extract karo—naya repository ya project mat banao.

## PowerShell: ZIP auto-extract + guarded upload

```powershell
$Zip = Join-Path $HOME 'Downloads\quickfix-seo-update.zip'
$Repo = Join-Path $HOME 'Downloads\quickfix-vercel' # Isko apne existing repo ke exact path se badlo

if (-not (Test-Path -LiteralPath $Zip)) { throw "ZIP nahi mila: $Zip" }
if (-not (Test-Path -LiteralPath (Join-Path $Repo '.git'))) { throw "Existing Git repo nahi mila: $Repo" }
Expand-Archive -LiteralPath $Zip -DestinationPath $Repo -Force
Set-Location $Repo

git status --short
node --version
```

`git status` mein changed files dhyan se review karo. Node.js 22+ ho, tabhi optional local typecheck/build ke saath upload:

```powershell
.\APPLY.ps1 -VerifyBuild
```

Script remote `sudhanshuc613/quickfix-app`, branch `main`, ignored/untracked environment files aur explicit `YES` approval check karta hai. `YES` se pehle listed files aur destination dobara check karo. `YES` dene par commit/push hoga aur Vercel Production deployment trigger ho sakta hai. Agar abhi deploy nahi karna, `APPLY.ps1` mat chalao.

## Deployment ke baad

- Production homepage aur `/contact` par address check karo. Walk-in visit ko confirm na samjho; contact page mein pehle call karne ka note diya gaya hai.
- `/robots.txt`, `/sitemap.xml`, canonical URL aur homepage JSON-LD inspect karo.
- Google meta verification ke liye Search Console mein **Verify** click karo; deploy ya meta tag apne aap verification complete nahi karta. Domain-property TXT verification alag tareeka hai.
- Search Console sitemap submit/indexing request sirf signal hai; indexing ya ranking ki guarantee nahi.

Agar business address, phone, opening hours ya actual service coverage badle, public site, owner settings aur Google Business Profile ko ek jaisa sahi rakho. Is update mein koi ranking promise nahi hai.
