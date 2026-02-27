import React from 'react'
Gemini-Api-key="AIzaSyBxDvLr6cv2MWd3qoqy5mn_FI6x5nhXcTE"
export default function \() {
  return (
    <div>
      import { GoogleGenAI } from "@google/genai";

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Explain how AI works in a few words",
  });
  console.log(response.text);
}

main();
    </div>
  )
}
