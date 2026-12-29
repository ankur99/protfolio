"use client";

import { useState } from "react";
import { ProjectMockup } from "./ProjectMockups";

interface ProjectMediaProps {
  id: string;
  src?: string | null;
  alt: string;
  className?: string;
}

export function ProjectMedia({
  id,
  src,
  alt,
  className = "",
}: ProjectMediaProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return <ProjectMockup id={id} />;
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-paper-main">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover object-top ${className}`}
      />
    </div>
  );
}
