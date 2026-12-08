import { useMemo, useState } from 'react';
import {
  Button,
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  Tooltip,
} from '@mui/material';
import {
  FolderPlus,
  LayoutGrid,
  List,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { EmptyState } from '@/components/common/EmptyState';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectFormModal } from '@/components/projects/ProjectFormModal';
import { useToast } from '@/context/ToastContext';
import { useWorkspace } from '@/context/WorkspaceContext';
import type { ProjectInput, ProjectStatus, ResearchProject } from '@/types/workspace';

type StatusFilter = 'All' | ProjectStatus;
type SortOption = 'updated_desc' | 'created_desc' | 'title_asc' | 'papers_desc';

const STATUS_FILTERS: StatusFilter[] = ['All', 'Planning', 'In Progress', 'Completed'];

export function ProjectsPage() {
  const {
    state,
    createProject,
    updateProject,
    duplicateProject,
    deleteProject,
    updatePreferences,
  } = useWorkspace();
  const { showToast } = useToast();

  const viewMode = state.preferences.projectsViewMode;
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [sortBy, setSortBy] = useState<SortOption>('updated_desc');

  const [formOpen, setFormOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ResearchProject | null>(null);
  const [deletingProject, setDeletingProject] = useState<ResearchProject | null>(null);

  const papersCountByProject = useMemo(() => {
    const map = new Map<string, number>();
    state.documents.forEach((doc) => {
      doc.projectIds.forEach((pid) => {
        map.set(pid, (map.get(pid) ?? 0) + 1);
      });
    });
    return map;
  }, [state.documents]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = state.projects.filter((project) => {
      const matchesStatus = statusFilter === 'All' || project.status === statusFilter;
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.researchDomain.toLowerCase().includes(q) ||
        project.keywords.some((k) => k.toLowerCase().includes(q));

      return matchesStatus && matchesSearch;
    });

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'created_desc':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'title_asc':
          return a.title.localeCompare(b.title);
        case 'papers_desc':
          return (
            (papersCountByProject.get(b.id) ?? 0) - (papersCountByProject.get(a.id) ?? 0)
          );
        case 'updated_desc':
        default:
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      }
    });
  }, [state.projects, searchQuery, statusFilter, sortBy, papersCountByProject]);

  const handleOpenCreate = () => {
    setEditingProject(null);
    setFormOpen(true);
  };

  const handleOpenEdit = (project: ResearchProject) => {
    setEditingProject(project);
    setFormOpen(true);
  };

  const handleSaveProject = async (input: ProjectInput) => {
    try {
      if (editingProject) {
        await updateProject(editingProject.id, input);
        showToast(`Updated "${input.title}".`);
      } else {
        await createProject(input);
        showToast(`Project "${input.title}" created.`);
      }
    } catch {
      showToast('Project could not be saved. Please check the project-service.');
    }
  };

  const handleDuplicate = (project: ResearchProject) => {
    const copy = duplicateProject(project.id);
    if (copy) {
      showToast(`Duplicated "${project.title}".`);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingProject) return;
    const title = deletingProject.title;
    try {
      await deleteProject(deletingProject.id);
      showToast(`Deleted "${title}".`, 'info');
      setDeletingProject(null);
    } catch {
      showToast('Project could not be deleted.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-editorial text-3xl font-semibold text-[#202B3C]">My Projects</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            Manage all your personal research projects.
          </p>
        </div>

        <Button
          variant="contained"
          onClick={handleOpenCreate}
          startIcon={<Plus className="h-4 w-4" />}
          sx={{
            bgcolor: '#E97861',
            color: '#FFFFFF',
            px: 2.5,
            height: 42,
            whiteSpace: 'nowrap',
            '&:hover': { bgcolor: '#D5644E' },
          }}
        >
          Create New Project
        </Button>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col gap-3 rounded-[14px] border border-[#EAE7E1] bg-white p-3.5 lg:flex-row lg:items-center lg:justify-between">
        {/* Search & Status Filters */}
        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects..."
              aria-label="Search research projects"
              className="h-10 w-full rounded-[10px] border border-[#EAE7E1] bg-[#FAF9F6] pl-9 pr-8 text-sm text-[#202B3C] placeholder:text-[#777777] focus:border-[#E97861] focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear project search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#202B3C] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Segmented Status Filter */}
          <div
            role="group"
            aria-label="Filter projects by status"
            className="flex flex-wrap items-center gap-1 rounded-[10px] bg-[#FAF9F6] p-1 border border-[#EAE7E1]"
          >
            {STATUS_FILTERS.map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-[8px] px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-white text-[#202B3C] shadow-[0_1px_4px_rgba(32,43,60,0.08)]'
                      : 'text-[#6B7280] hover:text-[#202B3C]'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sort + View Toggle */}
        <div className="flex items-center justify-between gap-2.5 sm:justify-end">
          <FormControl size="small" sx={{ minWidth: 185 }}>
            <InputLabel id="projects-sort-label">Sort by</InputLabel>
            <Select
              labelId="projects-sort-label"
              label="Sort by"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              sx={{ height: 40, fontSize: '0.82rem' }}
            >
              <MenuItem value="updated_desc">Recently updated</MenuItem>
              <MenuItem value="created_desc">Recently created</MenuItem>
              <MenuItem value="title_asc">Title (A–Z)</MenuItem>
              <MenuItem value="papers_desc">Most papers</MenuItem>
            </Select>
          </FormControl>

          <div className="flex items-center rounded-[10px] border border-[#EAE7E1] bg-[#FAF9F6] p-0.5">
            <Tooltip title="Grid view">
              <IconButton
                size="small"
                aria-label="Grid view"
                onClick={() => updatePreferences({ projectsViewMode: 'grid' })}
                sx={{
                  borderRadius: '8px',
                  bgcolor: viewMode === 'grid' ? '#FFFFFF' : 'transparent',
                  color: viewMode === 'grid' ? '#E97861' : '#6B7280',
                }}
              >
                <LayoutGrid className="h-4 w-4" />
              </IconButton>
            </Tooltip>
            <Tooltip title="List view">
              <IconButton
                size="small"
                aria-label="List view"
                onClick={() => updatePreferences({ projectsViewMode: 'list' })}
                sx={{
                  borderRadius: '8px',
                  bgcolor: viewMode === 'list' ? '#FFFFFF' : 'transparent',
                  color: viewMode === 'list' ? '#E97861' : '#6B7280',
                }}
              >
                <List className="h-4 w-4" />
              </IconButton>
            </Tooltip>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between text-xs text-[#6B7280] tabular-nums">
        <span>
          Showing {filteredProjects.length} of {state.projects.length}{' '}
          {state.projects.length === 1 ? 'project' : 'projects'}
        </span>
        {(searchQuery || statusFilter !== 'All') && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setStatusFilter('All');
            }}
            className="font-semibold text-[#E97861] hover:text-[#D5644E] cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Projects Display */}
      {state.projects.length === 0 ? (
        <EmptyState
          icon={FolderPlus}
          title="Start your first research project"
          description="Create a personal project to gather academic papers, refine your research questions, and keep structured study notes."
          action={
            <Button
              variant="contained"
              onClick={handleOpenCreate}
              startIcon={<Plus className="h-4 w-4" />}
              sx={{ bgcolor: '#E97861', '&:hover': { bgcolor: '#D5644E' } }}
            >
              Create New Project
            </Button>
          }
        />
      ) : filteredProjects.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No matching projects"
          description="No research projects match your current search query or status filter."
          action={
            <Button
              variant="outlined"
              onClick={() => {
                setSearchQuery('');
                setStatusFilter('All');
              }}
              sx={{ borderColor: '#EAE7E1', color: '#202B3C' }}
            >
              Clear filters
            </Button>
          }
        />
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              papersCount={papersCountByProject.get(project.id) ?? 0}
              viewMode="grid"
              onEdit={handleOpenEdit}
              onDuplicate={handleDuplicate}
              onDelete={setDeletingProject}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              papersCount={papersCountByProject.get(project.id) ?? 0}
              viewMode="list"
              onEdit={handleOpenEdit}
              onDuplicate={handleDuplicate}
              onDelete={setDeletingProject}
            />
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      <ProjectFormModal
        open={formOpen}
        initialProject={editingProject}
        onClose={() => setFormOpen(false)}
        onSave={handleSaveProject}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={Boolean(deletingProject)}
        title="Delete research project?"
        description={
          deletingProject
            ? `Are you sure you want to delete "${deletingProject.title}"? Project notes will be permanently removed, while linked PDFs will stay safely in My Library.`
            : ''
        }
        confirmLabel="Delete Project"
        onConfirm={handleConfirmDelete}
        onClose={() => setDeletingProject(null)}
      />
    </div>
  );
}
