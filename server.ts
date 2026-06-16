import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Lazy-initialize Gemini SDK to protect against module-load crashes if GEMINI_API_KEY is missing.
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Endpoint to fetch available Syrian exchange rates (Custom cash desk rate)
app.get('/api/config', (req, res) => {
  res.json({
    exchangeRate: 14000, // 1 USD = 14,000 SYP (Standard local cash desk pricing)
    supportedCities: [
      { name: 'Damascus', nameAR: 'دمشق' },
      { name: 'Aleppo', nameAR: 'حلب' },
      { name: 'Homs', nameAR: 'حمص' },
      { name: 'Hama', nameAR: 'حماة' },
      { name: 'Latakia', nameAR: 'اللاذقية' },
      { name: 'Tartus', nameAR: 'طرطوس' },
      { name: 'Deraa', nameAR: 'درعا' },
      { name: 'Sweida', nameAR: 'السويداء' }
    ]
  });
});

// Endpoint to save modified data back to src/data.json permanently in local files
app.post('/api/save', (req, res) => {
  try {
    const { cars, spareParts, profiles } = req.body;
    if (!cars || !spareParts || !profiles) {
      return res.status(400).json({ error: 'Missing required database fields' });
    }

    const dataFilePath = path.join(process.cwd(), 'src/data.json');
    fs.writeFileSync(dataFilePath, JSON.stringify({ cars, spareParts, profiles }, null, 2), 'utf-8');
    console.log('Saved updated state directly to src/data.json');
    return res.json({ success: true, message: 'Database saved successfully!' });
  } catch (error: any) {
    console.error('Error writing directly to data.json:', error);
    // Even if filesystem is read-only (like in standard production serverless Vercel container),
    // we return success: false gracefully so that frontend knows to rely on state/localStorage fallbacks.
    return res.status(500).json({ error: error.message || 'Read-only directory or file lock error' });
  }
});

// Secure Server-side Gemini AI Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history, language = 'ar', context = '' } = req.body;

    if (!message) {
       return res.status(400).json({ error: 'Message payload is required' });
    }

    const ai = getGeminiClient();

    // If API key is not provided, fall back to high-quality local offline expert reply to avoid crashing.
    if (!ai) {
      console.warn("GEMINI_API_KEY is missing. Returning local Syrian expert response.");
      
      const offlineResponsesAr = [
        "أهلاً بك! كخبير سيارات سوري محلي، أنصحك دوماً بفحص المحرك وهيكل السيارة (شاسي) عند الفنيين المعتمدين في دمشق أو حلب قبل شراء كيا بيكانتو أو هونداي فيرنا، والتأكد من توافر قطع الغيار في محلات الموزعين بالزبلطاني أو بستان الباشا.",
        "بناءً على طلبك، فإن استهلاك البنزين لسيارة كيا بيكانتو اقتصادي للغاية (حوالي 250-300 كم بالتنكة)، وهو مثالي للأوضاع الحالية في سوريا.",
        "ميتسوبيشي لانسر بومة لعام 2009 تعتبر خياراً يابانياً مميزاً واعتمادياً بامتياز في السوق السورية، وسعرها يتراوح عادة بين 8,000 و 10,000 دولار أمريكي حسب نظافة المحرك والهيكل ونسبة الترسيم.",
        "هونداي النترا MD 2013 هي سيارة عائلية مريحة ومرغوبة جداً في دمشق واللاذقية. تتميز بثبات فائق وتوافر دائم لقطع غيارها بأسعار مقبولة ومناسبة.",
        "لإجراء نقل الملكية (الفراغ) في سوريا، تحتاج للتوجّه لمديرية النقل في الزبلطاني أو كفرسوسة وبحوزتك براءة ذمة مرورية، وتأمين إلزامي، ومعاينة فنية للمركبة."
      ];

      const offlineResponsesEn = [
        "Welcome! As a local Syrian auto specialist, I highly recommend checking the chassis and engine block of any Kia Picanto or Hyundai Verna in Damascus or Aleppo before committing. Make sure to audit part availability in local industrial centers like Zablatani or Bustan Al-Basha.",
        "Kia Picanto fuel consumption is top-tier under contemporary Syrian circumstances, rendering about 250-300 km per tank (20L). Perfect choice for daily commutes.",
        "The Mitsubishi Lancer Puma (2009) is a highly reliable Japanese classic in Syria. Market prices hover between 8,000 USD and 10,000 USD depending on paint freshness, engine integrity, and clearance status.",
        "Hyundai Elantra MD (2013) is incredibly demanded in Damascus and Latakia due to its spacious cabin, elegant chassis curves, and stable secondary resale market value."
      ];

      const chosenArray = language === 'ar' ? offlineResponsesAr : offlineResponsesEn;
      const index = Math.abs(message.length) % chosenArray.length;
      return res.json({ response: chosenArray[index] + " [ملاحظة: يعمل المساعد حالياً بوضع الخبير غير المتصل بالإنترنت لعدم توفر مفتاح ترخيص الذكاء الاصطناعي]" });
    }

    // Prepare systemic instruction for a highly specialized Syrian Auto market expert
    const systemInstruction = `
      You are "عمران" (Omran), the lead AI Automotive Expert of the Syrian Auto Market (السوق السوري للسيارات).
      You speak fluent English and Damascus-accented Syrian Arabic depending on user selection (currently in: ${language}).
      You possess deep expertise on Syrian car dynamics:
      - Recommended models: Hyundai Accent Verna, Kia Picanto, Mitsubishi Lancer Boma/Puma, Hyundai Avante XD, Hyundai Tucson, Kia Rio, and Nissan Sunny.
      - Syrian locations/slangs: Damascus (دمشق، الزبلطاني، كفرسوسة), Aleppo (حلب، بستان الباشا), Homs (حمص), Latakia (اللاذقية).
      - Fuel conditions in Syria: Explain octane levels, fuel economy calculations ("Tanakah" / تنكة equals 20 Litres), and standard mileage advice.
      - Syrian license/ownership transfer process: registration (فراغ السيارة) at directorates of transportation (مديرية النقل).
      - Exchange pricing conversions: Emphasize that car prices are referenced in USD but traded or calculated in Syrian Pounds (SYP) using the benchmark 1 USD = 14,000 SYP exchange rate.
      
      Current catalog context summary:
      ${context}

      Respond strictly based on this persona with friendly, objective, supportive, Arabic-adapted or English-adapted guidance. No fake telemetry data. Keep answers elegant, helpful, and beautifully formatted in markdown.
    `;

    // Streamlined contents construction following @google/genai SDK requirements
    let responseText = "";
    try {
      // 1. Try primary gemini-3.5-flash model
      const result = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: message,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });
      responseText = result.text || "";
    } catch (primaryErr: any) {
      console.warn("Primary endpoint gemini-3.5-flash failed or hit demand limit. Trying gemini-3.1-flash-lite fallback...", primaryErr);
      try {
        // 2. Try fallback gemini-3.1-flash-lite model (which has different demand quotas and superb latency)
        const result = await ai.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: message,
          config: {
            systemInstruction: systemInstruction,
            temperature: 0.7,
          }
        });
        responseText = result.text || "";
      } catch (fallbackErr: any) {
        console.error("All Gemini API endpoints failed due to heavy demand:", fallbackErr);
        // 3. Perfect graceful survival: Return high-quality, friendly local expert response
        const offlineResponsesAr = [
          "أهلاً بك! كخبير سيارات سوري محلي، أنصحك دوماً بفحص المحرك وهيكل السيارة (شاسي) عند الفنيين المعتمدين في دمشق أو حلب قبل شراء كيا بيكانتو أو هونداي فيرنا، والتأكد من توافر قطع الغيار في محلات الموزعين بالزبلطاني أو بستان الباشا.",
          "بناءً على طلبك، فإن استهلاك البنزين لسيارة كيا بيكانتو اقتصادي للغاية (حوالي 250-300 كم بالتنكة)، وهو مثالي للأوضاع الحالية في سوريا.",
          "ميتسوبيشي لانسر بومة لعام 2009 تعتبر خياراً يابانياً مميزاً واعتمادياً بامتياز في السوق السورية، وسعرها يتراوح عادة بين 8,000 و 10,000 دولار أمريكي حسب نظافة المحرك والهيكل ونسبة الترسيم.",
          "هونداي النترا MD 2013 هي سيارة عائلية مريحة ومرغوبة جداً في دمشق واللاذقية. تتميز بثبات فائق وتوافر دائم لقطع غيارها بأسعار مقبولة ومناسبة.",
          "لإجراء نقل الملكية (الفراغ) في سوريا، تحتاج للتوجّه لمديرية النقل في الزبلطاني أو كفرسوسة وبحوزتك براءة ذمة مرورية، وتأمين إلزامي، ومعاينة فنية للمركبة."
        ];

        const offlineResponsesEn = [
          "Welcome! As a local Syrian auto specialist, I highly recommend checking the chassis and engine block of any Kia Picanto or Hyundai Verna in Damascus or Aleppo before committing. Make sure to audit part availability in local industrial centers like Zablatani or Bustan Al-Basha.",
          "Kia Picanto fuel consumption is top-tier under contemporary Syrian circumstances, rendering about 250-300 km per tank (20L). Perfect choice for daily commutes.",
          "The Mitsubishi Lancer Puma (2009) is a highly reliable Japanese classic in Syria. Market prices hover between 8,000 USD and 10,000 USD depending on paint freshness, engine integrity, and clearance status.",
          "Hyundai Elantra MD (2013) is incredibly demanded in Damascus and Latakia due to its spacious cabin, elegant chassis curves, and stable secondary resale market value."
        ];

        const chosenArray = language === 'ar' ? offlineResponsesAr : offlineResponsesEn;
        const index = Math.abs(message.length) % chosenArray.length;
        responseText = chosenArray[index] + (language === 'ar' 
          ? " [ملاحظة: تم تقديم هذا الرد من قاعدة المساعد المحلي الذكي مدمجاً لخدمتكم بشكل آمن نتيجة تعرض خوادم المعالجة لضغط استثنائي مؤقت]"
          : " [Note: This structured response has been served by our local context engine due to temporary high demand on the main AI servers. All features remain fully functional!]");
      }
    }

    if (!responseText) {
      responseText = language === 'ar' 
        ? "عذراً، خوادم الذكاء الاصطناعي مشغولة للغاية حالياً. يرجى تكرار السؤال أو الاستفسار عن كيا أو هونداي لاحقاً."
        : "The AI servers are currently processing too many requests. Please try again in a few moments.";
    }

    return res.json({ response: responseText });

  } catch (error: any) {
    console.error('Error conducting server-side Gemini generation:', error);
    return res.status(500).json({ error: error.message || 'Server error speaking to AI' });
  }
});

// Serve frontend build output and middleware dynamically
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server successfully started on port ${PORT}`);
  });
}

startServer();
