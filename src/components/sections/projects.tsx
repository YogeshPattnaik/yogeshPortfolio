import { Section } from "@/components/shared/section";
import { GlassCard } from "@/components/ui/glass-card";
import { highlightImpactfulProjects } from "@/ai/flows/highlight-impactful-projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { getRepositories, GitHubRepo } from "@/lib/github";
import { SoundButton } from "@/components/shared/sound-button";

// A function to extract a readable name from a GitHub URL
function getProjectNameFromUrl(url: string) {
  try {
    const path = new URL(url).pathname;
    const parts = path.split("/").filter(Boolean);
    return parts.length >= 2 ? `${parts[0]} / ${parts[1]}` : url;
  } catch {
    return url;
  }
}

export async function Projects() {
  let projects: (GitHubRepo | { html_url: string })[] = [];
  let error: string | null = null;
  let title = "Impactful Projects";
  let description = "Highlighting my most significant projects, curated by AI.";

  try {
    const repos = await getRepositories();
    const repoUrls = repos.map(repo => repo.html_url);

    // Check if the API key is present
    if (process.env.GEMINI_API_KEY) {
      const result = await highlightImpactfulProjects({ repositories: repoUrls });
      // Filter original repos to keep their data based on impactful URLs
      const impactfulUrls = new Set(result.impactfulProjects || []);
      projects = repos.filter(repo => impactfulUrls.has(repo.html_url));
      description = `Highlighting ${projects.length} of my most significant projects, curated by AI.`;
    } else {
      // Fallback if no API key is provided
      title = "Latest Projects";
      description = "My most recently updated projects on GitHub.";
      projects = repos.slice(0, 6); // Show latest 6 repos
      error = "GEMINI_API_KEY is not set. Showing latest projects as a fallback. Add the key to your .env file to enable AI-powered curation.";
    }
  } catch (e: any) {
    console.error(e);
    // General error handling
    if (e.message.includes("GEMINI_API_KEY")) {
       error = "Could not verify Gemini API Key. Please add it to your .env file to enable AI-powered curation.";
    } else {
       error = "Could not fetch projects from GitHub. Please check the username in the .env file and try again.";
    }
    title = "Latest Projects";
    description = "There was an error fetching projects. Showing latest as a fallback.";
    // Attempt to get repos even if AI fails
    try {
      const repos = await getRepositories();
      projects = repos.slice(0, 6);
    } catch (repoError) {
      console.error(repoError);
    }
  }

  return (
    <Section id="projects">
      <div className="text-center">
        <h2 className="text-3xl font-bold font-headline">{title}</h2>
        <p className="mt-2 text-muted-foreground">{description}</p>
      </div>
      
      {error && (
        <div className="mt-8 text-center p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
          <p className="text-yellow-700 dark:text-yellow-300 text-sm">{error}</p>
        </div>
      )}

      <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.length > 0 ? (
          projects.map((project) => (
            <GlassCard key={project.html_url} className="p-6 flex flex-col group">
              <h3 className="font-bold text-lg truncate">
                {getProjectNameFromUrl(project.html_url)}
              </h3>
              <p className="text-sm text-muted-foreground mt-1 flex-grow">
                {'description' in project && project.description ? project.description : "A repository showcasing key skills and project impact."}
              </p>
              {'language' in project && project.language && (
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge variant="secondary">{project.language}</Badge>
                </div>
              )}
              <div className="mt-6">
                <SoundButton variant="outline" asChild className="w-full">
                  <a href={project.html_url} target="_blank" rel="noopener noreferrer">
                    View on GitHub
                    <ArrowUpRight className="ml-2 h-4 w-4 transform-gpu transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </SoundButton>
              </div>
            </GlassCard>
          ))
        ) : !error ? (
          <div className="md:col-span-2 lg:col-span-3 text-center">
            <p className="text-muted-foreground">No projects could be determined at this time.</p>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
