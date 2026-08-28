import { GoogleGenAI } from '@google/genai';
import { db } from '../db/database.js';

let geminiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!geminiClient && process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'MY_GEMINI_API_KEY') {
    try {
      geminiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    } catch (e) {
      console.warn('[AI] Failed to init Gemini client:', e);
    }
  }
  return geminiClient;
}

export interface ProblemDiagnosis {
  query: string;
  categoryCode: string;
  categoryName: string;
  identifiedProblem: string;
  recommendedServiceId: string;
  recommendedServiceName: string;
  recommendedTier: 'budget' | 'standard' | 'premium';
  estimatedPriceMin: number;
  estimatedPriceMax: number;
  urgency: 'routine' | 'same_day' | 'emergency';
  explanation: string;
}

export async function diagnoseServiceNeed(query: string): Promise<ProblemDiagnosis> {
  const client = getGeminiClient();
  const qLower = query.toLowerCase();

  // If Gemini API is configured, use Gemini 2.5 Flash for natural language reasoning
  if (client) {
    try {
      const response = await client.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `You are the AI Service Recommendation Agent for CoServe, a cooperative home services platform for middle-class families in India.
Analyze this user problem statement: "${query}"
Respond ONLY with valid JSON in this exact structure:
{
  "categoryCode": "plumbing" | "electrical" | "cleaning" | "ac_repair" | "carpentry" | "painting" | "appliance_repair",
  "categoryName": "Plumbing" | "Electrical" | "Home Cleaning" | "AC Repair & Service" | "Carpentry" | "Painting" | "Appliance Repair",
  "identifiedProblem": "short description of issue",
  "recommendedTier": "budget" | "standard" | "premium",
  "estimatedPriceMin": 199,
  "estimatedPriceMax": 399,
  "urgency": "routine" | "same_day" | "emergency",
  "explanation": "friendly explanation for middle-class customer focusing on budget and trust"
}`
      });

      const text = response.text || '';
      const cleanJson = text.replace(/```json/g, '').replace(/```/g, '').trim();
      const parsed = JSON.parse(cleanJson);

      // Find matching service from catalog
      const services = db.getServices();
      const match = services.find(s =>
        s.categoryId.toLowerCase().includes(parsed.categoryCode.slice(0, 4)) ||
        s.name.toLowerCase().includes(parsed.categoryCode)
      ) || services[0];

      return {
        query,
        categoryCode: parsed.categoryCode || 'plumbing',
        categoryName: parsed.categoryName || 'Plumbing',
        identifiedProblem: parsed.identifiedProblem || query,
        recommendedServiceId: match.id,
        recommendedServiceName: match.name,
        recommendedTier: parsed.recommendedTier || 'budget',
        estimatedPriceMin: parsed.estimatedPriceMin || match.budgetPrice,
        estimatedPriceMax: parsed.estimatedPriceMax || match.standardPrice,
        urgency: parsed.urgency || 'routine',
        explanation: parsed.explanation || 'Matched with affordable verified cooperative technicians nearby.'
      };
    } catch (err) {
      console.warn('[AI] Gemini diagnosis fallback triggered:', err);
    }
  }

  // Robust domain-rule fallback parser
  if (qLower.includes('pipe') || qLower.includes('leak') || qLower.includes('tap') || qLower.includes('plumb') || qLower.includes('water') || qLower.includes('flush') || qLower.includes('drain')) {
    const isEmerg = qLower.includes('burst') || qLower.includes('overflow') || qLower.includes('urgent');
    return {
      query,
      categoryCode: 'plumbing',
      categoryName: 'Plumbing',
      identifiedProblem: 'Water leakage & pipe fitting issue',
      recommendedServiceId: 'srv-plumb-pipe',
      recommendedServiceName: 'Pipe Leakage & Tap Repair',
      recommendedTier: 'budget',
      estimatedPriceMin: 199,
      estimatedPriceMax: 349,
      urgency: isEmerg ? 'emergency' : 'same_day',
      explanation: 'Identified plumbing pipe issue. Ponmar & Medavakkam cooperative plumbers are available with basic budget starting at just ₹199.'
    };
  }

  if (qLower.includes('shock') || qLower.includes('spark') || qLower.includes('mcb') || qLower.includes('fuse') || qLower.includes('fan') || qLower.includes('light') || qLower.includes('switch') || qLower.includes('current') || qLower.includes('power') || qLower.includes('elec')) {
    const isEmerg = qLower.includes('spark') || qLower.includes('shock') || qLower.includes('fire') || qLower.includes('blackout');
    return {
      query,
      categoryCode: 'electrical',
      categoryName: 'Electrical',
      identifiedProblem: 'Circuit breaker & electrical connection issue',
      recommendedServiceId: 'srv-elec-mcb',
      recommendedServiceName: 'Switchboard & MCB Fuse Repair',
      recommendedTier: 'budget',
      estimatedPriceMin: 199,
      estimatedPriceMax: 329,
      urgency: isEmerg ? 'emergency' : 'same_day',
      explanation: 'Identified electrical safety issue. Licensed cooperative electricians available starting at ₹199 with safety testing.'
    };
  }

  if (qLower.includes('ac') || qLower.includes('cool') || qLower.includes('filter') || qLower.includes('gas') || qLower.includes('air conditioner')) {
    return {
      query,
      categoryCode: 'ac_repair',
      categoryName: 'AC Repair & Service',
      identifiedProblem: 'Air conditioner cooling & maintenance issue',
      recommendedServiceId: 'srv-ac-service',
      recommendedServiceName: 'AC Jet Foam Servicing',
      recommendedTier: 'budget',
      estimatedPriceMin: 349,
      estimatedPriceMax: 499,
      urgency: 'same_day',
      explanation: 'High-pressure foam jet cleaning recommended to restore 100% cooling and reduce electricity bills.'
    };
  }

  if (qLower.includes('clean') || qLower.includes('dust') || qLower.includes('deep') || qLower.includes('scrub') || qLower.includes('stain')) {
    return {
      query,
      categoryCode: 'cleaning',
      categoryName: 'Home Cleaning',
      identifiedProblem: 'Comprehensive apartment deep sanitization',
      recommendedServiceId: 'srv-clean-deep',
      recommendedServiceName: 'Full House Deep Cleaning',
      recommendedTier: 'budget',
      estimatedPriceMin: 999,
      estimatedPriceMax: 1599,
      urgency: 'routine',
      explanation: 'Specialized apartment cleaning guild equipped with industrial vacuum cleaners and eco-safe descalers.'
    };
  }

  // Default fallback
  return {
    query,
    categoryCode: 'plumbing',
    categoryName: 'General Home Maintenance',
    identifiedProblem: 'General household repair requirement',
    recommendedServiceId: 'srv-plumb-pipe',
    recommendedServiceName: 'Pipe Leakage & Tap Repair',
    recommendedTier: 'budget',
    estimatedPriceMin: 199,
    estimatedPriceMax: 349,
    urgency: 'routine',
    explanation: 'Recommended budget cooperative technician visit for inspection and transparent price quote.'
  };
}
