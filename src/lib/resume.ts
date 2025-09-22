import { parseResume } from "@/ai/flows/parse-resume-flow";
import type { ResumeData } from "@/ai/schemas/resume-data";
import { promises as fs } from "fs";
import path from "path";
import {
  experienceData as fallbackExperience,
  educationData as fallbackEducation,
  skills as fallbackSkills,
} from "./data";

let cachedData: {
  resumeData: ResumeData;
  error: string | null;
} | null = null;

// This function fetches and parses resume data. It's cached to avoid re-parsing on every request.
export async function getResumeData() {
  if (cachedData) {
    return cachedData;
  }

  const resumePath = path.join(process.cwd(), "public", "resume.pdf");

  // Fallback data in case of errors
  const fallbackData: ResumeData = {
    experience: fallbackExperience,
    education: fallbackEducation,
    skills: fallbackSkills,
  };

  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error("GEMINI_API_KEY is not set. Showing fallback resume data. Add the key to your .env file to enable AI-powered resume parsing.");
    }

    const resumeBuffer = await fs.readFile(resumePath);
    const resumeDataUri = `data:application/pdf;base64,${resumeBuffer.toString("base64")}`;
    
    const parsedData = await parseResume({ resumeDataUri });

    cachedData = {
      resumeData: {
        experience: parsedData.experience || fallbackData.experience,
        education: parsedData.education || fallbackData.education,
        skills: parsedData.skills || fallbackData.skills,
      },
      error: null,
    };

    return cachedData;

  } catch (e: any) {
    console.error("Error parsing resume:", e);
    
    let errorMessage = "Could not parse resume.pdf. Showing fallback data.";
    if (e.code === 'ENOENT') {
      errorMessage = "resume.pdf not found in public folder. Please add it to enable AI parsing. Showing fallback data.";
    } else if (e.message.includes("GEMINI_API_KEY")) {
      errorMessage = e.message;
    }

    cachedData = {
      resumeData: fallbackData,
      error: errorMessage,
    };
    return cachedData;
  }
}
