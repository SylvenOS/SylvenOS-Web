"use client";

import Link from "next/link";
import WorkflowRunbook, { type WorkflowPhase } from "./WorkflowRunbook";

interface ResourceNode {
  title: string;
  description: string;
  ctaText: string;
  href: string;
  isExternal: boolean;
}

const projectRepo = "https://github.com/SylvenOS/SylvenOS-Web";

const WORKFLOW_PHASES: WorkflowPhase[] = [
  {
    name: "Set up",
    steps: [
      {
        id: "fork",
        title: "Fork Repository",
        description: "Create your own copy of the project under your GitHub account to serve as your personal remote workspace.",
        link: { label: "Fork on GitHub", href: `${projectRepo}/fork` }
      },
      {
        id: "clone",
        title: "Clone Repository",
        command: "git clone https://github.com/your-username/SylvenOS-Web.git\ncd SylvenOS-Web",
        description: "Clone your fork to your local machine so you can develop and test changes safely."
      },
      {
        id: "dependencies",
        title: "Install Dependencies",
        command: "npm install\n# or\npnpm install",
        description: "Install all necessary project development dependencies to configure your local runtime environment correctly."
      },
      {
        id: "dev-server",
        title: "Start Development Server",
        command: "npm run dev",
        description: "Verify everything builds correctly before making changes. The local application server should spin up cleanly without errors."
      },
    ],
  },
  {
    name: "Build",
    steps: [
      {
        id: "branch",
        title: "Create Feature Branch",
        command: "git checkout -b feat/improve-navbar",
        description: "Isolate your changes into a dedicated feature branch. Keep your branch targets narrow and focused on a single task."
      },
      {
        id: "implement",
        title: "Implement Changes",
        description: "Write clean, documented code following the project's coding standards. Ensure your work remains clear and organized."
      },
      {
        id: "quality-checks",
        title: "Run Quality Checks",
        command: "npm run lint\nnpm run test\nnpm run build",
        description: "Ensure all checks pass before pushing code upstream. Resolving formatting issues and test errors early protects project stability."
      },
    ],
  },
  {
    name: "Ship",
    steps: [
      {
        id: "commit-push",
        title: "Commit & Push",
        command: "git add .\ngit commit -m \"feat: changes you made\"\ngit push origin feat/improve-navbar",
        description: "Push your branch to GitHub and prepare to open a Pull Request describing what you changed and why."
      },
      {
        id: "open-pr",
        title: "Open Pull Request",
        description: "Navigate to the main repository and initialize your PR. Fill out the submission template carefully by detailing:",
        details: ["The problem being addressed", "Your technical solution approach", "Visual screenshots or recordings", "Testing steps performed locally"],
        link: { label: "Open a pull request", href: `${projectRepo}/compare` }
      },
      {
        id: "review-merge",
        title: "Review & Merge",
        description: "Maintainers review your contribution. After community feedback, required approval, and passing CI checks, your PR is safely merged into the main branch."
      }
    ],
  },
];

const RESOURCE_NODES: ResourceNode[] = [
  {
    title: "Contribution Guide",
    description: "Everything you need before opening your first PR.",
    ctaText: "Read Guide",
    href: "/docs/contributing",
    isExternal: false
  },
  {
    title: "Project Architecture",
    description: "Understand the application structure, packages, and system design.",
    ctaText: "View Docs",
    href: "https://github.com/SylvenOS/SylvenOS-Web#project-structure",
    isExternal: true
  },
  {
    title: "Development Setup",
    description: "Requirements, Node version, installation, and environment variables.",
    ctaText: "Setup Project",
    href: "/docs/contributing#getting-started",
    isExternal: false
  },
  {
    title: "Good First Issues",
    description: "Small, beginner-friendly issues explicitly scoped for first-time contributors.",
    ctaText: "Browse Issues",
    href: getGoodFirstIssueLink(projectRepo),
    isExternal: true
  },
  {
    title: "Issue Tracker",
    description: "View current bugs, feature requests, and ongoing technical discussions.",
    ctaText: "Open GitHub",
    href: "https://github.com/SylvenOS/SylvenOS-Web/issues",
    isExternal: true
  },
  {
    title: "Code Style Guide",
    description: "Formatting rules, lint setups, folder structure, and naming conventions.",
    ctaText: "View Standards",
    href: "/docs/contributing#making-changes",
    isExternal: false
  },
  {
    title: "Code of Conduct",
    description: "Community behavioral expectations and respectful open-source collaboration rules.",
    ctaText: "Read Policy",
    href: "https://github.com/SylvenOS/SylvenOS-Web/blob/main/.github/CODE_OF_CONDUCT.md",
    isExternal: true
  },
  {
    title: "Discussions",
    description: "Ask technical questions, share architectural ideas, and talk with the community.",
    ctaText: "Join Discussions",
    href: "https://github.com/SylvenOS/SylvenOS-Web/discussions",
    isExternal: true
  }
];



export function getGoodFirstIssueLink(repoUrl: string): string {
  // Ensure we don't append to a broken or empty string
  if (!repoUrl) return "#";
  
  // Clean trailing slashes if any
  const cleanUrl = repoUrl.replace(/\/$/, "");
  
  // Append the standard GitHub filtering query
  return `${cleanUrl}/issues?q=is%3Aopen+is%3Aissue+label%3A%22good+first+issue%22`;
}

export default function ContributionGuide() {
  return (
    <section data-fx="rise" className="relative px-6 md:px-[max(8%,calc((100%-80rem)/2))] py-16 md:py-28  text-[var(--text)]">

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Grounded Header Blocks */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--heading)] mb-4">
            Contribute to Sylven OS
          </h2>
          <p className="text-sm md:text-base text-[var(--subtitle)] font-normal leading-relaxed max-w-2xl mx-auto">
            Help improve Sylven OS by fixing bugs, building features, improving documentation, or reviewing pull requests. Every contribution, large or small, helps move the project forward.
          </p>
        </div>

        <WorkflowRunbook phases={WORKFLOW_PHASES} />

        {/* Community Reference Grid Matrix */}
        <div className="border-t border-[var(--card-border)] pt-16">
          <div className="mb-10 text-left">
            <h3 className="text-xl font-bold tracking-tight text-[var(--heading)] mb-2">
              Resources & Documentation
            </h3>
            <p className="text-xs text-[var(--subtitle)] font-normal">
              Everything you need to set up your environment, follow project standards, and get support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            {RESOURCE_NODES.map((resource) => {
              const cardStyles = "p-5 rounded-[var(--radius-md)] border border-[var(--card-border)] bg-[var(--card-bg)] flex flex-col justify-between transition-all duration-200 group hover:border-[var(--border)] hover:bg-[var(--glass)] cursor-pointer text-left";
              
              const cardContent = (
                <>
                  <div className="mb-6">
                    <h4 className="text-sm font-bold text-[var(--heading)] mb-2 group-hover:text-[var(--accent)] transition-colors">
                      {resource.title}
                    </h4>
                    <p className="text-xs text-[var(--subtitle)] font-normal leading-relaxed">
                      {resource.description}
                    </p>
                  </div>

                  <span className="font-mono text-xs font-bold text-[var(--accent)] group-hover:text-[var(--text)] transition-colors flex items-center gap-1 mt-auto">
                    {resource.ctaText} {resource.isExternal ? "↗" : "→"}
                  </span>
                </>
              );

              if (resource.isExternal) {
                return (
                  <a 
                    key={resource.title}
                    href={resource.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardStyles}
                  >
                    {cardContent}
                  </a>
                );
              }

              return (
                <Link 
                  key={resource.title}
                  href={resource.href}
                  className={cardStyles}
                >
                  {cardContent}
                </Link>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}