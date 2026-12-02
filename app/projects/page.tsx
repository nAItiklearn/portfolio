import type { Metadata } from "next";
import { PageHeader, Row, Spacer } from "@/components/layout";
import { ProjectGrid } from "@/components/sections";
import { projects, site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  description: "Open-source projects and software I've built.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader title="Work" description="Open-source projects and software I've built." />
      <Spacer />
      <h2 className="sr-only">All projects</h2>
      <ProjectGrid items={projects} />
      <Row innerClassName="py-5 text-center">
        <a
          href={`https://github.com/${site.githubUser}`}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-muted transition-colors hover:text-foreground"
        >
          More on GitHub ↗
        </a>
      </Row>
    </>
  );
}
