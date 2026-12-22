# ຂັ້ນຕອນເປີດໃຊ້ LaoBike (ພາສາລາວ)

ທີ່ຢູ່ເວັບ: **https://laobike.la**

ເວັບນີ້ໃຊ້ 4 ບໍລິການ. ທຸກອັນມີແພັກເກັດຟຣີ ພໍສຳລັບເລີ່ມຕົ້ນ:

| ບໍລິການ | ໃຊ້ເຮັດຫຍັງ | ເວັບໄຊ |
|---|---|---|
| **Supabase** | ຖານຂໍ້ມູນ, ການເຂົ້າລະບົບ Google/Facebook, ບ່ອນເກັບຮູບລົດ | supabase.com |
| **Vercel** | ເອົາເວັບຂຶ້ນອອນລາຍ (hosting) | vercel.com |
| **Resend** | ສົ່ງ email ແຈ້ງເຕືອນແອັດມິນ ເວລາມີປະກາດໃໝ່ | resend.com |
| ໂດເມນຂອງຕົນເອງ | laobike.la (ເຊື່ອມກັບ Vercel ແລ້ວ) | ຕໍ່ອາຍຸທຸກປີ |

> ກ່ອນເຊື່ອມຕໍ່ Supabase ເວັບຈະສະແດງ **ຂໍ້ມູນຕົວຢ່າງ** 12 ຄັນ ແລະ ປິດການລົງປະກາດໄວ້. ເຈົ້າເອົາຂຶ້ນ Vercel ເພື່ອເບິ່ງໜ້າຕາກ່ອນກໍໄດ້.

ໃຫ້ກຽມບ່ອນຈົດ ຄ່າ (keys) ຕ່າງໆໄວ້. ຈະໃຊ້ໃນຂັ້ນຕອນທີ 5.

---

## ຂັ້ນຕອນທີ 1 — ສ້າງ Supabase

1. ເຂົ້າ **supabase.com** → Sign up ດ້ວຍ GitHub ຫຼື Gmail.
2. ກົດ **New project**:
   - Name: `laobike`
   - Database password: ຕັ້ງລະຫັດຍາວໆ ແລະ ຈົດໄວ້
   - Region: **Southeast Asia (Singapore)** (ໃກ້ລາວທີ່ສຸດ)
3. ລໍຖ້າ 1–2 ນາທີ ໃຫ້ project ພ້ອມ.
4. ໄປທີ່ **SQL Editor** (ເມນູຊ້າຍ) → **New query** → ເປີດໄຟລ໌ [`supabase/schema.sql`](../supabase/schema.sql) ໃນ GitHub, ກັອບປີ້ທັງໝົດ ມາວາງ → ກົດ **Run**. ຕ້ອງຂຶ້ນ "Success".
   - ຖ້າເຄີຍ Run ໄຟລ໌ເກົ່າແລ້ວ ໃຫ້ Run ໄຟລ໌ໃໝ່ນີ້ຊ້ຳອີກເທື່ອໜຶ່ງ. Run ຊ້ຳໄດ້ ບໍ່ລຶບຂໍ້ມູນ.
5. ໄປທີ່ **Project Settings → API** ແລ້ວຈົດ 3 ຄ່ານີ້:
   - `Project URL` → ໃຊ້ເປັນ `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` key → ໃຊ້ເປັນ `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` key → ໃຊ້ເປັນ `SUPABASE_SERVICE_ROLE_KEY` ⚠️ **ຄ່ານີ້ເປັນຄວາມລັບ ຫ້າມສົ່ງໃຫ້ໃຜ**

## ຂັ້ນຕອນທີ 2 — ເປີດການເຂົ້າລະບົບດ້ວຍ Google

1. ເຂົ້າ **console.cloud.google.com** → ສ້າງ project ໃໝ່ຊື່ `LaoBike`.
2. **APIs & Services → OAuth consent screen**: ເລືອກ **External**, ໃສ່ຊື່ App `LaoBike`, email ຂອງເຈົ້າ, ກົດ Save. ຈາກນັ້ນກົດ **Publish app** ເພື່ອໃຫ້ທຸກຄົນເຂົ້າໄດ້.
3. **APIs & Services → Credentials → Create credentials → OAuth client ID**:
   - Application type: **Web application**
   - Authorized redirect URIs: ໃສ່ `https://<project-id>.supabase.co/auth/v1/callback`
     (ເອົາ Project URL ຈາກຂັ້ນຕອນທີ 1 ແລ້ວຕໍ່ທ້າຍດ້ວຍ `/auth/v1/callback`)
4. ຈະໄດ້ **Client ID** ແລະ **Client secret**.
5. ກັບໄປ Supabase → **Authentication → Sign In / Providers → Google** → ເປີດ (Enable) → ວາງ Client ID ແລະ Client secret → Save.

## ຂັ້ນຕອນທີ 3 — ເປີດການເຂົ້າລະບົບດ້ວຍ Facebook

1. ເຂົ້າ **developers.facebook.com** → My Apps → **Create App** → ເລືອກ "Authenticate and request data from users with Facebook Login".
2. ໃນ App → **Facebook Login → Settings** → Valid OAuth Redirect URIs: ໃສ່ URL ດຽວກັນກັບ Google:
   `https://<project-id>.supabase.co/auth/v1/callback`
3. **App settings → Basic**: ຈົດ **App ID** ແລະ **App secret**. ໃສ່ Privacy Policy URL (`https://www.laobike.la/privacy`), User data deletion → Data deletion instructions URL (`https://www.laobike.la/privacy#delete`) ແລະ ເລືອກໝວດໝູ່.
4. ໃນ **Use cases → Customize** ໃຫ້ແນ່ໃຈວ່າມີສິດ `email` ແລະ `public_profile`.
5. ປ່ຽນ App ເປັນ **Live** (ດ້ານເທິງຂອງໜ້າ).
6. ກັບໄປ Supabase → **Authentication → Sign In / Providers → Facebook** → Enable → ວາງ App ID ແລະ App secret → Save.

## ຂັ້ນຕອນທີ 4 — ສ້າງ Resend (email ແຈ້ງເຕືອນ)

1. ເຂົ້າ **resend.com** → Sign up ດ້ວຍ email ຂອງເຈົ້າ.
2. **API Keys → Create API Key** → ຈົດໄວ້ (ຂຶ້ນຕົ້ນດ້ວຍ `re_`) → ໃຊ້ເປັນ `RESEND_API_KEY`.
3. ໃຊ້ `EMAIL_FROM=LaoBike <onboarding@resend.dev>` ໄປກ່ອນ. (ສົ່ງໄດ້ສະເພາະຫາ email ທີ່ສະໝັກ Resend ເທົ່ານັ້ນ ເຊິ່ງພໍສຳລັບແຈ້ງເຕືອນແອັດມິນ.)

## ຂັ້ນຕອນທີ 5 — ເອົາເວັບຂຶ້ນ Vercel

1. ເຂົ້າ **vercel.com** → Sign up ດ້ວຍ **GitHub** (ບັນຊີດຽວກັນກັບ repo `laobike`).
2. **Add New → Project** → ເລືອກ repo `laobike` → Import.
3. ໃນສ່ວນ **Environment Variables** ໃສ່ຄ່າເຫຼົ່ານີ້ (ເບິ່ງຕົວຢ່າງໃນ [`.env.example`](../.env.example)):

   | ຊື່ | ຄ່າ |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | ຈາກຂັ້ນຕອນທີ 1 |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | ຈາກຂັ້ນຕອນທີ 1 |
   | `SUPABASE_SERVICE_ROLE_KEY` | ຈາກຂັ້ນຕອນທີ 1 (ລັບ) |
   | `NEXT_PUBLIC_SITE_URL` | `https://www.laobike.la` |
   | `ADMIN_EMAILS` | Gmail ຂອງເຈົ້າ (ຫຼາຍອັນ ຂັ້ນດ້ວຍ `,`) |
   | `RESEND_API_KEY` | ຈາກຂັ້ນຕອນທີ 4 |
   | `EMAIL_FROM` | ຈາກຂັ້ນຕອນທີ 4 |

4. ກົດ **Deploy**. ປະມານ 1–2 ນາທີ ຈະໄດ້ລິ້ງ ເຊັ່ນ `laobike.vercel.app`. ຈາກນັ້ນ Settings → Domains → ເພີ່ມ `laobike.la` ແລະ `www.laobike.la`.
5. ກັບໄປ Supabase → **Authentication → URL Configuration**:
   - Site URL: `https://www.laobike.la` (laobike.la ຈະສົ່ງຕໍ່ໄປ www ເອງ)
   - Redirect URLs: ເພີ່ມ `https://laobike.la/**`, `https://www.laobike.la/**` ແລະ `https://laobike.vercel.app/**`

## ຂັ້ນຕອນທີ 6 — (ບໍ່ບັງຄັບ) ຖ້າຊື້ໂດເມນຂອງຕົນເອງໃນອະນາຄົດ

1. Vercel → Project → **Settings → Domains** → ໃສ່ໂດເມນທີ່ຊື້ມາ. ແລ້ວປ່ຽນ `NEXT_PUBLIC_SITE_URL` ແລະ Site URL ໃນ Supabase ໃຫ້ເປັນໂດເມນໃໝ່.
2. Vercel ຈະບອກ DNS records (A ຫຼື CNAME). ເອົາໄປໃສ່ໃນບ່ອນທີ່ຊື້ໂດເມນ.
3. ລໍຖ້າ 5 ນາທີ – 24 ຊົ່ວໂມງ ໃຫ້ DNS ອັບເດດ.

## ຂັ້ນຕອນທີ 7 — ທົດສອບ

1. ເປີດເວັບ → ກົດ **ເຂົ້າສູ່ລະບົບ** → ລອງທັງ Google ແລະ Facebook.
2. ກົດ **ລົງປະກາດຟຣີ** → ໃສ່ຮູບ ແລະ ຂໍ້ມູນ → ລົງປະກາດ. ປະກາດຕ້ອງຂຶ້ນທັນທີ.
3. ກວດ Gmail ຂອງແອັດມິນ: ຕ້ອງໄດ້ email "ປະກາດໃໝ່: ...".
4. ເປີດປະກາດ → ກົດ **ກົດເພື່ອເບິ່ງເບີ** → ເບີຂຶ້ນ ແລະ ຕົວເລກ "ມີຄົນກົດເບິ່ງເບີແລ້ວ" ເພີ່ມ 1.
5. ເຂົ້າ `https://laobike.la/admin` (ດ້ວຍ email ທີ່ຢູ່ໃນ `ADMIN_EMAILS`) → ເຫັນປະກາດທັງໝົດ, ຈຳນວນກົດເບິ່ງເບີ, ແລະ ປຸ່ມ ເຊື່ອງ/ສະແດງ.
6. ເຂົ້າ **ບັນຊີ** → ເຫັນ "ປະກາດຂອງຂ້ອຍ" → ກົດ **ຂາຍແລ້ວ (ລຶບ)** → ປະກາດ ແລະ ຮູບ ຖືກລຶບ.

---

## ເມື່ອມີຄົນຂໍລຶບບັນຊີ

ຄຳຂໍຈະຢູ່ໃນ **ກ່ອງຄຳເຫັນ** ຂອງໜ້າ `/admin` (ບໍ່ມີ email ແຈ້ງເຕືອນ). ໜ້າ `/privacy` ສັນຍາວ່າຈະລຶບພາຍໃນ 30 ມື້.

1. Supabase → **Authentication → Users** → ຊອກຫາ email ຂອງຜູ້ຂໍ → ກັອບປີ້ **User UID**. ຖ້າຄຳຂໍບໍ່ໄດ້ສົ່ງຈາກບັນຊີນັ້ນ ໃຫ້ຢືນຢັນກັບເຈົ້າຂອງກ່ອນ.
2. **Storage → bike-photos** → ລຶບໂຟນເດີທີ່ຊື່ດຽວກັນກັບ User UID.
3. **SQL Editor** → ປ່ຽນ `USER-UID` ທັງສອງບ່ອນ ແລ້ວ Run:
   ```sql
   update public.sales_log set seller_name = '-' where user_id = 'USER-UID';
   delete from public.feedback where user_id = 'USER-UID';
   ```
4. **Authentication → Users** → ລຶບຜູ້ໃຊ້ນັ້ນ. ປະກາດ ແລະ ເບີ WhatsApp ຈະຖືກລຶບນຳ. (ເຮັດຂັ້ນຕອນນີ້ສຸດທ້າຍ.)
5. ລຶບ email "ປະກາດໃໝ່" ແລະ "ຂາຍແລ້ວ" ຂອງຜູ້ນັ້ນ ຢູ່ໃນ Gmail ຂອງແອັດມິນ.

## ການປ່ຽນແປງທີ່ເຮັດເອງໄດ້

- **ສະກຸນເງິນ**: ຜູ້ຂາຍເລືອກເອງ (ກີບ, ໂດລາ, ບາດ). ເວັບບໍ່ແປງອັດຕາແລກປ່ຽນ, ລາຄາສະແດງຕາມທີ່ຜູ້ຂາຍໃສ່.
- **ຂັ້ນລາຄາໃນຕົວກອງ "ລາຄາສູງສຸດ"**: `lib/constants.ts` → `PRICE_STEPS`.
- **ຈຳນວນລົງຟຣີ** (ຕອນນີ້ 1,000 ຄັນ): `lib/constants.ts` → `FREE_LISTING_LIMIT`.
- **ຂໍ້ຄວາມທັງໝົດ ລາວ/ອັງກິດ**: `lib/i18n.ts`.
- **ຍີ່ຫໍ້ລົດ**: `lib/constants.ts` → `BRANDS`.
- **ກັນສະແປມ**: ລົງປະກາດໄດ້ສູງສຸດ 10 ປະກາດ/ບັນຊີ/24 ຊົ່ວໂມງ (`MAX_POSTS_PER_DAY`). ຄົນດຽວເປີດເບີໄດ້ສູງສຸດ 60 ປະກາດ/ຊົ່ວໂມງ, ແລະ ນັບການເປີດເບີ 1 ຄັ້ງ/ຄົນ/ມື້ (ໃນ `supabase/schema.sql`).

## ແຜນຕໍ່ໄປ (ຍັງບໍ່ໄດ້ເຮັດ)

- ເກັບເງິນຫຼັງຮອດ 1,000 ຄັນ: ດັນປະກາດ (boost) ແບບເສຍເງິນ, ຈ່າຍຜ່ານ QR ທະນາຄານ.
- ໃຫ້ຜູ້ຂາຍແກ້ໄຂປະກາດຂອງຕົນເອງ (ຕອນນີ້ລຶບໄດ້ແລ້ວ).
