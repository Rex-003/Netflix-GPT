import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY, // This is the default and can be omitted
  dangerouslyAllowBrowser: true,
});
export default groq;
