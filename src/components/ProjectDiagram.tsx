import React, {useState} from 'react';
import {PROFILE_CONFIG, ProjectId} from '../data/profile.config';

interface ProjectDiagramProps {
  projectId: ProjectId;
  title: string;
  imageSrc?: string | null;
  hoverZoom?: boolean;
}

export function ProjectDiagram({
  projectId,
  title,
  imageSrc,
  hoverZoom = false,
}: ProjectDiagramProps) {
  const [imageError, setImageError] = useState(false);
  const screenshotUrl =
    imageSrc !== undefined ? imageSrc : PROFILE_CONFIG.projectScreenshots[projectId];
  const showScreenshot = Boolean(screenshotUrl) && !imageError;

  if (showScreenshot) {
    return (
      <div className="aspect-[2/1] w-full overflow-hidden rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
        <img
          src={screenshotUrl!}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className={`block h-full w-full object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            hoverZoom ? 'group-hover:scale-[1.03]' : ''
          }`}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={title}
      className="flex aspect-[2/1] w-full flex-col items-center justify-center rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 text-center"
    >
      <p className="font-serif-display text-lg font-semibold text-[var(--text-primary)]">
        {title}
      </p>
      <p className="mt-1 font-mono-code text-xs text-[var(--text-muted)]">
        {PROFILE_CONFIG.universityShort}
      </p>
    </div>
  );
}
