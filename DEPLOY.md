# Render पर मुफ़्त में लाइव करना (बिना डोमेन ख़रीदे)

साइट को `https://<आपका-नाम>.onrender.com` जैसा स्थायी पता मिलेगा।

## 1. कोड GitHub पर रखें
1. https://github.com पर मुफ़्त अकाउंट बनाएँ और **New repository** → नाम `nivaran-jyotish` → **Private** → Create।
2. इस फ़ोल्डर में टर्मिनल खोलकर चलाएँ (GitHub जो commands दिखाए, वही):
   ```
   git add .
   git commit -m "Nivaran Jyotish Kendra website"
   git branch -M main
   git remote add origin https://github.com/<आपका-यूज़रनेम>/nivaran-jyotish.git
   git push -u origin main
   ```
   `.env` और `data/` अपने-आप बाहर रहते हैं ([.gitignore](.gitignore)), इसलिए आपकी keys GitHub पर नहीं जाएँगी।

## 2. Render पर बनाएँ
1. https://render.com पर GitHub से sign up करें।
2. **New → Blueprint** → अपनी `nivaran-jyotish` repo चुनें। [render.yaml](render.yaml) से सारी सेटिंग अपने-आप भर जाएगी (Free plan)।
3. जब keys माँगे:
   - `GEMINI_API_KEY` – https://aistudio.google.com/apikey से। **खाली छोड़ने पर साइट डेमो मोड में चलेगी** (AI के नमूना उत्तर)।
   - `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` – पहले *Test mode* की keys। खाली रखने पर भुगतान बटन छिपा रहता है और "WhatsApp से बुक करें" चलता है।
4. Deploy पूरा होने पर ऊपर आपका `.onrender.com` लिंक दिखेगा।

## 3. बुकिंग देखना
`ADMIN_TOKEN` Render → Environment में दिखता है। बुकिंग देखने के लिए:
```
curl -H "Authorization: Bearer <ADMIN_TOKEN>" https://<आपका-नाम>.onrender.com/api/admin/consultations
```

## ज़रूरी सीमाएँ (Free plan)
- **15 मिनट कोई न आए तो साइट सो जाती है**; अगली बार खुलने में ~1 मिनट लगता है।
- **डेटा स्थायी नहीं:** Free plan में फ़ाइलें हर redeploy/restart पर मिट जाती हैं, यानी `data/orders.json` और `data/consultations.json` भी। इसलिए **असली भुगतान चालू करने से पहले** इनमें से एक करें:
  - Render का paid plan + **Disk** (mount path `/var/data`) लेकर `DATA_DIR=/var/data` सेट करें, या
  - बुकिंग डेटाबेस (जैसे Supabase/Postgres) में रखवाएँ (मैं यह बदलाव कर सकता हूँ)।
  
  तब तक डेमो/दिखाने के लिए (भुगतान बंद) Free plan ठीक है।
- Razorpay को **Live mode** में ले जाने के लिए KYC और वेबसाइट पर Privacy Policy, Terms, Refund Policy पेज चाहिए होंगे।
