/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Camera } from "lucide-react";
import { EmptyState, PageHeader, Row, Spacer } from "@/components/layout";
import { clicks } from "@/lib/data";

export const metadata: Metadata = {
  title: "Clicks",
  description: "A small archive of moments I've captured.",
};

export default function ClicksPage() {
  return (
    <>
      <PageHeader title="Clicks" description="A small archive of moments I've captured." />
      <Spacer />
      <Row innerClassName="py-8">
        {clicks.length === 0 ? (
          <EmptyState
            icon={<Camera className="size-5" strokeWidth={1.75} />}
            title="No clicks yet"
            text="Photos coming soon."
          />
        ) : (
          <div className="columns-2 gap-4 md:columns-3">
            {clicks.map((c) => (
              <img
                key={c.src}
                src={c.src}
                alt={c.alt}
                loading="lazy"
                className="mb-4 w-full break-inside-avoid rounded-lg border"
              />
            ))}
          </div>
        )}
      </Row>
    </>
  );
}
