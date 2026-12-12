# निवारण ज्योतिष (Nivaran Jyotish)

Gemini API संचालित वैदिक ज्योतिष वेबसाइट — हिन्दी + English, INR/USD भुगतान।

## चलाने का तरीका
```
npm install
copy .env.example .env      # फिर .env में अपनी GEMINI_API_KEY भरें
npm start                   # http://localhost:3000
```

## Gemini फ़ीचर
| सुविधा | Gemini फ़ीचर |
|---|---|
| ज्योतिषी चैट | `generateContentStream` + system instruction (स्ट्रीमिंग) |
| दैनिक राशिफल, उपाय खोजक | Structured output (`responseSchema`) |
| हस्तरेखा पाठन | मल्टीमॉडल इमेज इनपुट |
| प्रीमियम कुंडली रिपोर्ट / 30-दिन योजना | `gemini-2.5-pro` + structured output (भुगतान के बाद) |

## सुरक्षा
- API keys सिर्फ़ `.env` / सर्वर environment में; ब्राउज़र को केवल Razorpay की public key id मिलती है।
- क़ीमतें सर्वर तय करता है; भुगतान Razorpay signature (HMAC) से सत्यापित; हर ख़रीद से एक बार ही रिपोर्ट बनती है।
- रेट-लिमिट, CSP व सुरक्षा हेडर शामिल।

## भुगतान (Razorpay)
`.env` में `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` भरें (पहले Test mode में आज़माएँ)।
विदेशी कार्ड/USD के लिए Razorpay डैशबोर्ड में International Payments चालू कराएँ।
ऑर्डर `data/orders.json` में सहेजे जाते हैं; प्रोडक्शन में इसे डेटाबेस से बदलें।
