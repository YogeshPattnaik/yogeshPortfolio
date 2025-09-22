/**
 * @fileOverview Defines the Zod schemas and TypeScript types for structured resume data.
 *
 * - ResumeDataSchema - The Zod schema for the resume data.
 * - ResumeData - The TypeScript type derived from the schema.
 */
import { z } from "zod";

const ExperienceSchema = z.object({
  id: z.number().describe("A unique numeric ID for the experience entry."),
  date: z.string().describe("The start and end dates of the employment (e.g., '2021 - Present')."),
  title: z.string().describe("The job title or role."),
  company: z.string().describe("The name of the company."),
  description: z.string().describe("A summary of the role, responsibilities, and achievements."),
});

const EducationSchema = z.object({
  id: z.number().describe("A unique numeric ID for the education entry."),
  date: z.string().describe("The start and end dates of the education (e.g., '2012 - 2016')."),
  degree: z.string().describe("The degree or certification obtained."),
  institution: z.string().describe("The name of the university or institution."),
});

export const ResumeDataSchema = z.object({
  experience: z.array(ExperienceSchema).describe("The professional work experience listed in the resume."),
  education: z.array(EducationSchema).describe("The educational qualifications listed in the resume."),
  skills: z.array(z.string()).describe("A list of technical skills, programming languages, and tools mentioned in the resume."),
});
export type ResumeData = z.infer<typeof ResumeDataSchema>;
