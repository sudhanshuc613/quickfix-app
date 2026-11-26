# QuickFix Patna — Windows PowerShell se Vercel par upload

Yeh guide ZIP se **Vercel Preview** upload karta hai. ZIP ko unzip karke folder se Vercel CLI chalana hai; Vercel ZIP ko direct project ki tarah deploy nahi karta.

## A. ZIP download ke baad preview upload

1. Arena se latest `quickfix-patna-refresh.zip` download karo. Browser Downloads folder mein exact naam `quickfix-patna-refresh.zip` rehne do.
2. Windows PowerShell kholo. Neeche ke commands **isi order mein** chalao. Har command khatam hone do; agar error aaye to agla command mat chalao.

```powershell
$Zip = Join-Path $HOME 'Downloads\quickfix-patna-refresh.zip'
$Target = Join-Path $HOME 'quickfix-patna'
Expand-Archive -LiteralPath $Zip -DestinationPath $Target -Force
Set-Location (Join-Path $Target 'quickfix-app')
npm install
npx vercel login
npx vercel
```

3. `npx vercel login` browser kholega—apne Vercel account mein sign in karo.
4. `npx vercel` ke prompts par apna account/scope select karo, **new project** banao (naam jaise `quickfix-patna`), aur detected Next.js defaults accept karo. Ye pehle **Preview deployment** upload karega; aakhir mein Vercel preview URL dikhayega.

Agar ZIP Downloads ke alawa kisi folder mein hai, `$Zip` wali line mein us file ka actual Windows path set karo. `npm install`/Vercel commands se pehle current directory `...\quickfix-patna\quickfix-app` honi chahiye.

## B. Production se pehle zaroori setup

Preview ko dekhne ke liye database ki zaroorat nahi; project ka safe local database fallback sirf public preview render karne mein madad karta hai. **Iska matlab live database nahi hai.** Database ke bina website enquiries save nahi karegi, product/admin data load nahi hoga, aur admin sign-in disabled rahega. Isliye abhi Production deploy karke customers ko link mat bhejo.

Production se pehle:

1. Neon par apna PostgreSQL database banao. Apne PC par project ke andar `.env.example` ko `.env.local` mein copy karke private values khud bhar sakte ho:

   ```powershell
   Copy-Item .env.example .env.local
   notepad .env.local
   ```

   `DATABASE_URL` mein Neon pooled URL aur `DIRECT_URL` mein direct URL bharna. Admin username/hash, TOTP aur session secret locally generate/set karo. `.env.local` Git/ZIP mein commit ya kisi chat mein share **mat** karo.
2. Usi project folder ke PowerShell mein schema aur starter data database par apply karo:

   ```powershell
   npm run db:push
   npm run db:generate
   npm run db:seed
   ```

3. Vercel Dashboard → project → **Settings → Environment Variables** mein production variables set karo: `DATABASE_URL`, `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `ADMIN_TOTP_SECRET`, `SESSION_SECRET`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_BUSINESS_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`. Sensitive secrets dashboard mein hi enter karo—PowerShell command mein password/URL mat likho. Cloudinary upload ke liye uski credentials optional hain.
4. Admin TOTP/password configure karke login test karo; actual business address, products, prices, stock aur policy terms owner khud verify kare. Razorpay/OTP credentials jab tak configure aur test na hon, payment/OTP flows disabled hi rahenge.
5. Tab project folder mein production deploy command chalao:

   ```powershell
   npx vercel --prod
   ```

`.env.local` local schema operation ke liye hai; Vercel par apne environment variables Dashboard mein alag se set karne padte hain. Deployment se pehle database backup, admin security aur policy review karna.
