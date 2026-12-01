import { IconButton, Tooltip } from '@mui/material';
import { ArrowUpRight, Copy, FileText, Pencil, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProjectStatusLabel } from '@/components/common/StatusIndicator';
import type { ResearchProject } from '@/types/workspace';
import { formatRelativeTime, formatShortDate } from '@/utils/formatters';

interface ProjectCardProps {
  project: ResearchProject;
  papersCount: number;
  viewMode: 'grid' | 'list';
  onEdit: (project: ResearchProject) => void;
  onDuplicate: (project: ResearchProject) => void;
  onDelete: (project: ResearchProject) => void;
}

export function ProjectCard({
  project,
  papersCount,
  viewMode,
  onEdit,
  onDuplicate,
  onDelete,
}: ProjectCardProps) {
  if (viewMode === 'list') {
    return (
      <article className="flex flex-col gap-4 rounded-[14px] border border-[#EAE7E1] bg-white p-5 transition-colors hover:border-[#D6D0C5] lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#6B7280]">
            <span className="font-medium text-[#202B3C]">{project.researchDomain}</span>
            <span aria-hidden="true">·</span>
            <ProjectStatusLabel status={project.status} />
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Created {formatShortDate(project.createdAt)}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">Updated {formatRelativeTime(project.updatedAt)}</span>
          </div>

          <Link
            to={`/projects/${project.id}`}
            className="font-editorial mt-1.5 block text-xl font-semibold text-[#202B3C] transition-colors hover:text-[#E97861]"
          >
            {project.title}
          </Link>

          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[#5F6672]">
            {project.description}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#F0EDE7] pt-3 lg:border-t-0 lg:pt-0">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4B5563] tabular-nums">
            <FileText className="h-3.5 w-3.5 text-[#6B7280]" aria-hidden="true" />
            {papersCount} {papersCount === 1 ? 'paper' : 'papers'}
          </span>

          <div className="flex items-center gap-1">
            <Tooltip title="Edit project">
              <IconButton
                size="small"
                onClick={() => onEdit(project)}
                aria-label={`Edit ${project.title}`}
                sx={{ color: '#5F6672', '&:hover': { color: '#202B3C', bgcolor: '#FAF9F6' } }}
              >
                <Pencil className="h-4 w-4" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Duplicate project">
              <IconButton
                size="small"
                onClick={() => onDuplicate(project)}
                aria-label={`Duplicate ${project.title}`}
                sx={{ color: '#5F6672', '&:hover': { color: '#202B3C', bgcolor: '#FAF9F6' } }}
              >
                <Copy className="h-4 w-4" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete project">
              <IconButton
                size="small"
                onClick={() => onDelete(project)}
                aria-label={`Delete ${project.title}`}
                sx={{ color: '#5F6672', '&:hover': { color: '#C03F3F', bgcolor: '#FCEAEA' } }}
              >
                <Trash2 className="h-4 w-4" />
              </IconButton>
            </Tooltip>
            <Link
              to={`/projects/${project.id}`}
              className="ml-1 inline-flex h-9 items-center gap-1 rounded-[10px] border border-[#EAE7E1] bg-[#FAF9F6] px-3 text-xs font-semibold text-[#202B3C] transition-colors hover:border-[#E97861] hover:bg-[#E97861] hover:text-white whitespace-nowrap"
            >
              <span>Open</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="flex flex-col justify-between rounded-[16px] border border-[#EAE7E1] bg-white p-6 transition-all duration-200 hover:border-[#D6D0C5] hover:shadow-[0_10px_28px_rgba(32,43,60,0.06)]">
      <div>
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="truncate font-medium text-[#6B7280]">{project.researchDomain}</span>
          <ProjectStatusLabel status={project.status} />
        </div>

        <Link
          to={`/projects/${project.id}`}
          className="font-editorial mt-3 block text-xl font-semibold leading-snug text-[#202B3C] transition-colors hover:text-[#E97861]"
        >
          {project.title}
        </Link>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#5F6672]">
          {project.description}
        </p>

        {project.objectives && (
          <p className="mt-3 line-clamp-2 border-t border-[#F0EDE7] pt-3 text-xs leading-relaxed text-[#6B7280]">
            <span className="font-semibold text-[#202B3C]">Objective:</span> {project.objectives}
          </p>
        )}
      </div>

      <div className="mt-5 border-t border-[#F0EDE7] pt-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6B7280] tabular-nums">
          <span className="font-medium text-[#202B3C]">
            {papersCount} {papersCount === 1 ? 'paper' : 'papers'}
          </span>
          <span aria-hidden="true">·</span>
          <span>Created {formatShortDate(project.createdAt)}</span>
          <span aria-hidden="true">·</span>
          <span>Updated {formatRelativeTime(project.updatedAt)}</span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex h-9 items-center gap-1.5 rounded-[10px] bg-[#FAF9F6] border border-[#EAE7E1] px-3.5 text-xs font-semibold text-[#202B3C] transition-colors hover:border-[#E97861] hover:bg-[#E97861] hover:text-white whitespace-nowrap"
          >
            <span>Open Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <div className="flex items-center gap-0.5">
            <Tooltip title="Edit project">
              <IconButton
                size="small"
                onClick={() => onEdit(project)}
                aria-label={`Edit ${project.title}`}
                sx={{ color: '#5F6672', '&:hover': { color: '#202B3C', bgcolor: '#FAF9F6' } }}
              >
                <Pencil className="h-4 w-4" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Duplicate project">
              <IconButton
                size="small"
                onClick={() => onDuplicate(project)}
                aria-label={`Duplicate ${project.title}`}
                sx={{ color: '#5F6672', '&:hover': { color: '#202B3C', bgcolor: '#FAF9F6' } }}
              >
                <Copy className="h-4 w-4" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Delete project">
              <IconButton
                size="small"
                onClick={() => onDelete(project)}
                aria-label={`Delete ${project.title}`}
                sx={{ color: '#5F6672', '&:hover': { color: '#C03F3F', bgcolor: '#FCEAEA' } }}
              >
                <Trash2 className="h-4 w-4" />
              </IconButton>
            </Tooltip>
          </div>
        </div>
      </div>
    </article>
  );
}
