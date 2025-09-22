import { Section } from "@/components/shared/section";
import { GlassCard } from "@/components/ui/glass-card";
import { highlightImpactfulProjects } from "@/ai/flows/highlight-impactful-projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import { getRepositories } from "@/lib/github";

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
  let impactfulProjects: string[] = [];
  let error: string | null = null;

  try {
    const repos = await getRepositories();
    const repoUrls = repos.map(repo => repo.html_url);
    const result = await highlightImpactfulProjects({ repositories: repoUrls });
    impactfulProjects = result.impactfulProjects || [];
  } catch (e) {
    console.error(e);
    error = "Could not fetch projects from GitHub. Please check the username in the .env file and try again.";
  }


  return (
    <Section id="projects">
      <div className="text-center">
        <h2 className="text-3xl font-bold font-headline">Impactful Projects</h2>
        <p className="mt-2 text-muted-foreground">
          {error ? "There was an error." : `Highlighting ${impactfulProjects.length} of my most significant projects, curated by AI.`}
        </p>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {error ? (
           <div className="md:col-span-2 lg:col-span-3 text-center p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
             <p className="text-destructive">{error}</p>
           </div>
        ) : impactfulProjects.length > 0 ? (
          impactfulProjects.map((repoUrl) => (
            <GlassCard key={repoUrl} className="p-6 flex flex-col group">
              <h3 className="font-bold text-lg truncate">
                {getProjectNameFromUrl(repoUrl)}
              </h3>
              <p className="text-sm text-muted-foreground mt-1 flex-grow">
                An AI-selected repository demonstrating key skills and project impact.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="secondary">React</Badge>
                <Badge variant="secondary">TypeScript</Badge>
                <Badge variant="secondary">AI</Badge>
              </div>
              <div className="mt-6">
                <Button variant="outline" asChild className="w-full">
                  <a href={repoUrl} target="_blank" rel="noopener noreferrer">
                    View on GitHub
                    <ArrowUpRight className="ml-2 h-4 w-4 transform-gpu transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </Button>
              </div>
            </GlassCard>
          ))
        ) : (
          <div className="md:col-span-2 lg:col-span-3 text-center">
            <p className="text-muted-foreground">No impactful projects could be determined at this time.</p>
          </div>
        )}
      </div>
    </Section>
  );
}
