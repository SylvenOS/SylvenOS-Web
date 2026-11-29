import type { Metadata } from "next";
import { getAllProjects } from "@/lib/github";
import { notFound } from "next/navigation";
import Link from "next/link";
import { absoluteUrl, SITE_NAME, DEFAULT_OG_IMAGE, projectJsonLd, webPageJsonLd } from "@/lib/seo";

import { avatarSrc } from "@/lib/avatar";
interface ProjectDetailsPageProps {
  params: Promise<{ slug: string }>;
}

// Generate static routing paths on build time
export async function generateStaticParams() {
  const projects = await getAllProjects("sylvenos");
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: ProjectDetailsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const projects = await getAllProjects("sylvenos");
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  const title = `${project.name} — ${SITE_NAME} Project`;
  const description = project.description || project.overview;
  // Social networks can't render SVG share images, so fall back to the site image.
  const shareImage = /\.svg(\?|$)/i.test(project.avatarUrl) ? DEFAULT_OG_IMAGE.url : project.avatarUrl;

  return {
    title,
    description,
    keywords: [project.name, ...project.techStack, "open source", "Sylven OS"],
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      modifiedTime: project.updatedAt,
      publishedTime: project.createdAt,
      authors: [SITE_NAME],
      title,
      description,
      url: `/projects/${project.slug}`,
      images: [{ url: shareImage }],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [shareImage],
    },
  };
}

export default async function ProjectDetailsPage({ params }: ProjectDetailsPageProps) {
  const { slug } = await params;
  const projects = await getAllProjects("sylvenos");
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const jsonLd = [
    ...projectJsonLd(project),
    webPageJsonLd({
      type: "WebPage",
      name: `${project.name} — ${SITE_NAME} Project`,
      description: project.description || project.overview,
      path: `/projects/${project.slug}`,
      dateModified: project.updatedAt,
      speakableSelectors: ["h1", "[data-speakable]"],
    }),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Projects", item: absoluteUrl("/projects") },
        { "@type": "ListItem", position: 3, name: project.name, item: absoluteUrl(`/projects/${project.slug}`) },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    <main data-hero="rise" className="min-h-screen bg-[var(--bg)] text-[var(--text)] py-24 px-6 md:px-[15%]">
      <div className="max-w-4xl  mx-auto">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-8 font-mono text-xs">
          <Link href="/projects#projects" className="text-[var(--disabled)] hover:text-[var(--accent)] transition-colors">
            ← Back to projects
          </Link>
        </div>

        {/* Hero Meta */}
        <div className="flex items-center gap-4 mb-10 pb-8 border-b border-[var(--card-border)]">
          <img src={avatarSrc(project.avatarUrl, 64)} alt={`${project.name} logo`} width={64} height={64} decoding="async" className="w-16 h-16 rounded border" />
          <div>
            <h1 className="text-3xl md:text-5xl font-bold text-[var(--heading)] tracking-tight">{project.name}</h1>
            <p data-speakable className="text-sm text-[var(--subtitle)] mt-2">{project.description}</p>
          </div>
        </div>

        {/* Dynamic Multi-column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Main detailed spec panels */}
          <div className="md:col-span-2 space-y-10">
            <section data-fx="curtain">
              <h2 className="text-xs font-mono text-[var(--accent)] uppercase tracking-wider mb-3">Overview</h2>
              <p data-speakable className="text-base leading-relaxed text-[var(--subtitle)]">{project.overview}</p>
            </section>

            {project.features.length > 0 && (
            <section data-fx="curtain">
              <h2 className="text-xs font-mono text-[var(--accent)] uppercase tracking-wider mb-4">Features</h2>
              <ul className="space-y-3">
                {project.features.map((feat, i) => (
                  <li key={i} className="text-sm text-[var(--text)] flex gap-2">
                    <span className="text-[var(--info)]">➔</span> {feat}
                  </li>
                ))}
              </ul>
            </section>
            )}

            {project.architecture.length > 0 && (
            <section data-fx="curtain">
              <h2 className="text-xs font-mono text-[var(--accent)] uppercase tracking-wider mb-4">Architecture</h2>
              <div className="space-y-4">
                {project.architecture.map((layer, i) => (
                  <div key={i} className="p-4 bg-[var(--card-bg)] border border-[var(--card-border)] rounded">
                    <div className="font-mono text-xs text-[var(--accent)] mb-1 font-bold">{layer.layer}</div>
                    <p className="text-xs text-[var(--subtitle)]">{layer.description}</p>
                  </div>
                ))}
              </div>
            </section>
            )}
          </div>

          {/* Right hand metadata sidebar panel */}
          <div className="space-y-8 bg-[var(--card-bg)] border border-[var(--card-border)] p-6 rounded-[var(--radius-md)] h-fit">
            <div>
              <h3 className="text-xs font-mono text-[var(--disabled)] uppercase mb-3">Details</h3>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-[var(--disabled)]">STATUS:</span>
                  <span className="font-bold text-green-400">{project.status}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--disabled)]">LEVEL:</span>
                  <span className="font-bold">{project.difficulty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--disabled)]">STARS:</span>
                  <span className="font-bold">{project.stars}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--disabled)]">LICENSE:</span>
                  <span className="font-bold">{project.license}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--disabled)]">UPDATED:</span>
                  <time dateTime={project.updatedAt} className="font-bold">
                    {new Date(project.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </time>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[var(--card-border)]">
              <h3 className="text-xs font-mono text-[var(--disabled)] uppercase mb-3">Tech Stack</h3>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span key={tech} className="text-xs font-mono bg-[var(--bg)] border border-[var(--card-border)] px-2 py-0.5 rounded text-[var(--subtitle)]">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-[var(--card-border)] space-y-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center w-full py-2.5 rounded border border-green-500/30 bg-green-500/10 text-green-400 hover:bg-green-500/20 font-mono text-xs font-bold transition-all"
                >
                  <span aria-hidden="true" className="inline-block w-1.5 h-1.5 mr-1.5 rounded-full bg-green-400 align-middle" />
                  Live Site ↗
                </a>
              )}
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center w-full py-2.5 rounded bg-[var(--primary)] text-white font-mono text-xs font-bold"
              >
                Go to GitHub
              </a>
              <a
                href={project.docsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center w-full py-2.5 rounded border border-[var(--card-border)] hover:bg-[var(--glass)] font-mono text-xs font-bold transition-all"
              >
                Documentation
              </a>
            </div>
          </div>

        </div>

      </div>
    </main>
    </>
  );
}