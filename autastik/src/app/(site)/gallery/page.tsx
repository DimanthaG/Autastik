import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { galleryImages } from "@/lib/gallery";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos and moments from the Autastiq community.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        title="Gallery"
        description="A growing collection of moments—programs, milestones, and community support."
      />
      <Container className="py-12">
        <GalleryGrid images={galleryImages} />
      </Container>
    </>
  );
}

