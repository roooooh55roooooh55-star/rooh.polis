
import { GoogleGenAI, Type } from "@google/genai";
import { PolicyState } from "../types";

export async function generateSmartPolicy(state: PolicyState) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const languageName = state.language === 'ar' ? 'Arabic' : 'English';
  
  const customNotesText = Object.entries(state.customNotes)
    .filter(([_, value]) => value.trim() !== '')
    .map(([key, value]) => `- Section [${key}]: ${value}`)
    .join('\n');

  const systemInstruction = `
    You are a Global Privacy Architect & Legal Consultant.
    You will generate a modular, professional privacy policy and a FULL LEGAL DISCLAIMER.
    
    PROTOCOL:
    1. Use a standard professional structure.
    2. Use placeholders strictly for dynamic data: {{APP_NAME}}, {{APP_URL}}, {{EMAIL}}, {{ENTITY_NAME}}.
    3. Include specific "Atomic Content Blocks" for each selected law: ${state.selectedLaws.join(', ')}.
    4. INTEGRATION RULE: The user has provided custom clauses for certain sections. You MUST integrate these custom clauses into the appropriate sections of the policy.
    5. DISCLAIMER RULE: You MUST include a dedicated section for "Full Legal Disclaimer" at the end of the document.
    6. CUSTOM USER NOTES TO INTEGRATE:
    ${customNotesText}
    
    OUTPUT FORMAT:
    - Clear headings starting with '#' (Markdown style).
    - Clear bullet points.
    - No conversational filler, just the legal document.
    - Match the requested language: ${languageName}.
  `;

  const prompt = `
    Generate a policy with these variables:
    {{APP_NAME}} = ${state.appInfo.name}
    {{APP_URL}} = ${state.appInfo.website}
    {{EMAIL}} = ${state.appInfo.email}
    {{ENTITY_NAME}} = ${state.appInfo.devName}
    
    App Features: ${state.selectedFeatures.join(', ')}
    Data Collected: ${state.selectedData.join(', ')}
    Third Parties: ${state.selectedThirdParties.join(', ')}
    Laws: ${state.selectedLaws.join(', ')}
    Disclaimers: ${state.selectedDisclaimers.join(', ')}
    Language: ${languageName}
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.2,
      },
    });

    return response.text || "Failed to generate policy content.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "An error occurred while generating the policy. Please try again.";
  }
}

export async function auditPolicy(state: PolicyState, currentPolicy: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const languageName = state.language === 'ar' ? 'Arabic' : 'English';

  const systemInstruction = `
    You are a Senior Legal Compliance Auditor. 
    Analyze the provided privacy policy and the user's application configuration.
    
    CRITERIA:
    1. Check if all selected features (${state.selectedFeatures.join(', ')}) are adequately covered.
    2. Check if the laws selected (${state.selectedLaws.join(', ')}) have their specific mandatory clauses.
    3. Identify if any essential module is MISSING (e.g. if they collect Location but didn't select GDPR/CCPA).
    4. Suggest specific improvements to make the policy "Ironclad".
    5. Ask why certain high-level protections weren't chosen if relevant.

    OUTPUT FORMAT:
    - Return a concise, high-impact report in ${languageName}.
    - Use Markdown for formatting.
    - Use professional, constructive legal tone.
    - Include a "Rating" (e.g. 85/100).
  `;

  const prompt = `
    User Config:
    - App Name: ${state.appInfo.name}
    - App Category: ${state.appInfo.category}
    - Selected Data: ${state.selectedData.join(', ')}
    - Features: ${state.selectedFeatures.join(', ')}
    
    Current Generated Policy Text:
    ---
    ${currentPolicy}
    ---
    
    Perform a deep audit and suggest fixes.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { systemInstruction, temperature: 0.5 },
    });
    return response.text || "Audit failed.";
  } catch (error) {
    return "Error during audit.";
  }
}
