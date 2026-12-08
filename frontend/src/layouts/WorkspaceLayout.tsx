import { useMemo, useRef, useState, type ReactNode } from 'react';
import {
  Avatar,
  Badge,
  Divider,
  Drawer,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Popover,
  Tooltip,
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  Bell,
  BookOpen,
  CheckCheck,
  Compass,
  ChevronRight,
  ExternalLink,
  FileText,
  FolderKanban,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu as MenuIcon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  Sparkles,
  StickyNote,
  Upload,
  X,
} from 'lucide-react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useToast } from '@/context/ToastContext';
import { useWorkspace } from '@/context/WorkspaceContext';
import { formatRelativeTime, getInitials } from '@/utils/formatters';

interface WorkspaceLayoutProps {
  children: ReactNode;
}

const PRIMARY_NAV = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'My Projects', to: '/projects', icon: FolderKanban },
  { label: 'My Library', to: '/library', icon: BookOpen },
  { label: 'Upload Documents', to: '/upload', icon: Upload },
  { label: 'Academic Discovery', to: '/discovery', icon: Compass },
  { label: 'AI Research Copilot', to: '/copilot', icon: Sparkles },
  { label: 'Project Notes', to: '/notes', icon: StickyNote },
];

const SECONDARY_NAV = [
  { label: 'Settings', to: '/settings', icon: Settings },
  { label: 'Help & Support', to: '/help', icon: HelpCircle },
];

export function WorkspaceLayout({ children }: WorkspaceLayoutProps) {
  const { state, updatePreferences, logout, markAllNotificationsRead, markNotificationRead } =
    useWorkspace();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  const collapsed = state.preferences.sidebarCollapsed;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [globalQuery, setGlobalQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [notifAnchor, setNotifAnchor] = useState<HTMLElement | null>(null);
  const [profileAnchor, setProfileAnchor] = useState<HTMLElement | null>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const unreadCount = useMemo(
    () => state.notifications.filter((item) => !item.read).length,
    [state.notifications]
  );

  // Build dynamic breadcrumb & page title from current path
  const pageHeader = useMemo(() => {
    const path = location.pathname;
    if (path === '/dashboard') {
      return { crumbs: ['Workspace'], title: 'Dashboard' };
    }
    if (path === '/projects') {
      return { crumbs: ['Workspace'], title: 'My Projects' };
    }
    if (path === '/projects/new') {
      return { crumbs: ['My Projects'], title: 'New Project' };
    }
    if (path.startsWith('/projects/')) {
      const id = path.replace('/projects/', '').split('/')[0];
      const matched = state.projects.find((p) => p.id === id);
      return {
        crumbs: ['My Projects'],
        title: matched ? matched.title : 'Project Workspace',
      };
    }
    if (path === '/library') {
      return { crumbs: ['Workspace'], title: 'My Library' };
    }
    if (path === '/upload') {
      return { crumbs: ['Workspace'], title: 'Upload Documents' };
    }
    if (path === '/discovery') {
      return { crumbs: ['Workspace'], title: 'Academic Discovery' };
    }
    if (path === '/copilot') {
      return { crumbs: ['Workspace'], title: 'AI Research Copilot' };
    }
    if (path === '/notes') {
      return { crumbs: ['Workspace'], title: 'Project Notes' };
    }
    if (path === '/settings') {
      return { crumbs: ['Workspace'], title: 'Settings' };
    }
    if (path === '/help') {
      return { crumbs: ['Workspace'], title: 'Help & Support' };
    }
    return { crumbs: ['Workspace'], title: 'My Research' };
  }, [location.pathname, state.projects]);

  // Global search results across projects & documents
  const searchResults = useMemo(() => {
    const q = globalQuery.trim().toLowerCase();
    if (!q) return { projects: [], documents: [] };
    return {
      projects: state.projects
        .filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.researchDomain.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q)
        )
        .slice(0, 4),
      documents: state.documents
        .filter(
          (d) =>
            d.title.toLowerCase().includes(q) ||
            d.authors.toLowerCase().includes(q) ||
            (d.doi && d.doi.toLowerCase().includes(q))
        )
        .slice(0, 4),
    };
  }, [globalQuery, state.projects, state.documents]);

  const handleToggleCollapse = () => {
    updatePreferences({ sidebarCollapsed: !collapsed });
  };

  const handleSignOut = () => {
    setProfileAnchor(null);
    logout();
    showToast('Signed out of your workspace.', 'info');
    navigate('/login');
  };

  const renderSidebarContent = (isCompact: boolean, onItemClick?: () => void) => (
    <div className="workspace-sidebar-content flex h-full flex-col bg-white text-[#202B3C]">
      {/* Brand Row */}
      <div
        className={`flex h-[68px] shrink-0 items-center border-b border-[#EAE7E1] ${
          isCompact ? 'justify-center px-2' : 'justify-between px-5'
        }`}
      >
        <Link
          to="/dashboard"
          onClick={onItemClick}
          aria-label="My Research Dashboard"
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97861]"
        >
          {isCompact ? (
            <span className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#E97861] font-editorial text-sm font-bold text-white">
              MR
            </span>
          ) : (
            <img
              src="/assets/my-research-logo.png"
              alt="My Research"
              referrerPolicy="no-referrer"
              className="h-auto w-[96px] object-contain select-none"
            />
          )}
        </Link>

        {!isCompact && !onItemClick && (
          <Tooltip title="Collapse sidebar" placement="right">
            <IconButton
              size="small"
              onClick={handleToggleCollapse}
              aria-label="Collapse sidebar"
              sx={{ color: '#6B7280', '&:hover': { color: '#202B3C', bgcolor: '#FAF9F6' } }}
            >
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
            </IconButton>
          </Tooltip>
        )}
      </div>

      {/* Primary Navigation */}
      <nav
        aria-label="Workspace navigation"
        className="workspace-sidebar-nav flex-1 space-y-1 overflow-y-auto px-3 py-4"
      >
        {isCompact && !onItemClick && (
          <div className="mb-3 flex justify-center">
            <Tooltip title="Expand sidebar" placement="right">
              <IconButton
                size="small"
                onClick={handleToggleCollapse}
                aria-label="Expand sidebar"
                sx={{ color: '#6B7280', '&:hover': { color: '#202B3C', bgcolor: '#FAF9F6' } }}
              >
                <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
              </IconButton>
            </Tooltip>
          </div>
        )}

        {PRIMARY_NAV.map(({ label, to, icon: Icon }) => (
          <Tooltip key={to} title={isCompact ? label : ''} placement="right">
            <NavLink
              to={to}
              onClick={onItemClick}
              className={({ isActive }) =>
                `workspace-nav-link group flex min-h-[42px] items-center rounded-[10px] text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97861] ${
                  isCompact ? 'justify-center px-2' : 'gap-3 px-3.5'
                } ${
                  isActive
                    ? 'bg-[#FDF0ED] font-semibold text-[#D5644E]'
                    : 'font-medium text-[#4B5563] hover:bg-[#FAF9F6] hover:text-[#202B3C]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 ${
                      isActive
                        ? 'text-[#E97861]'
                        : 'text-[#6B7280] group-hover:text-[#202B3C]'
                    }`}
                    aria-hidden="true"
                  />
                  {!isCompact && <span className="truncate">{label}</span>}
                </>
              )}
            </NavLink>
          </Tooltip>
        ))}
      </nav>

      {/* Bottom Section: Settings, Help, User Profile */}
      <div className="workspace-sidebar-bottom border-t border-[#EAE7E1] px-3 py-3 space-y-1">
        {SECONDARY_NAV.map(({ label, to, icon: Icon }) => (
          <Tooltip key={to} title={isCompact ? label : ''} placement="right">
            <NavLink
              to={to}
              onClick={onItemClick}
              className={({ isActive }) =>
                `workspace-nav-link group flex min-h-[40px] items-center rounded-[10px] text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97861] ${
                  isCompact ? 'justify-center px-2' : 'gap-3 px-3.5'
                } ${
                  isActive
                    ? 'bg-[#FDF0ED] font-semibold text-[#D5644E]'
                    : 'font-medium text-[#4B5563] hover:bg-[#FAF9F6] hover:text-[#202B3C]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 ${
                      isActive
                        ? 'text-[#E97861]'
                        : 'text-[#6B7280] group-hover:text-[#202B3C]'
                    }`}
                    aria-hidden="true"
                  />
                  {!isCompact && <span className="truncate">{label}</span>}
                </>
              )}
            </NavLink>
          </Tooltip>
        ))}

        {/* User Profile Row */}
        <div className="pt-2">
          <Link
            to="/settings"
            onClick={onItemClick}
            className={`workspace-profile flex items-center rounded-[12px] border border-[#EAE7E1] bg-[#FAF9F6] transition-colors hover:border-[#D6D0C5] ${
              isCompact ? 'justify-center p-1.5' : 'gap-2.5 p-2.5'
            }`}
          >
            <Avatar
              sx={{
                width: 34,
                height: 34,
                bgcolor: '#202B3C',
                color: '#FFFFFF',
                fontSize: '0.78rem',
                fontWeight: 600,
              }}
            >
              {getInitials(state.user.fullName)}
            </Avatar>
            {!isCompact && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-[#202B3C]">
                  {state.user.fullName}
                </p>
                <p className="truncate text-[11px] text-[#6B7280]">
                  {state.user.researcherType}
                </p>
              </div>
            )}
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="workspace-shell flex min-h-screen bg-[#FAF9F6] text-[#202B3C]">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`workspace-sidebar ${
          collapsed ? 'workspace-sidebar-collapsed' : ''
        } hidden shrink-0 border-r border-[#EAE7E1] bg-white transition-[width] duration-200 ease-out lg:sticky lg:top-0 lg:block lg:h-screen`}
      >
        {renderSidebarContent(collapsed)}
      </aside>

      {/* Mobile Navigation Drawer */}
      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        PaperProps={{
          sx: {
            width: 272,
            borderRight: '1px solid #EAE7E1',
          },
        }}
        sx={{ display: { xs: 'block', lg: 'none' } }}
      >
        {renderSidebarContent(false, () => setMobileOpen(false))}
      </Drawer>

      {/* Main Content Shell */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-[68px] items-center justify-between gap-4 border-b border-[#EAE7E1] bg-white/95 px-4 backdrop-blur-sm sm:px-6 lg:px-8">
          {/* Left: Mobile Trigger + Breadcrumb & Title */}
          <div className="flex min-w-0 items-center gap-3">
            <IconButton
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              sx={{
                display: { xs: 'inline-flex', lg: 'none' },
                color: '#202B3C',
                border: '1px solid #EAE7E1',
                borderRadius: '10px',
                width: 40,
                height: 40,
              }}
            >
              <MenuIcon className="h-5 w-5" aria-hidden="true" />
            </IconButton>

            <div className="min-w-0">
              <div className="flex items-center gap-1 text-[11px] font-medium text-[#6B7280]">
                {pageHeader.crumbs.map((crumb, idx) => (
                  <span key={crumb} className="inline-flex items-center gap-1">
                    {idx > 0 && <ChevronRight className="h-3 w-3" aria-hidden="true" />}
                    <span>{crumb}</span>
                  </span>
                ))}
                <ChevronRight className="h-3 w-3" aria-hidden="true" />
                <span className="truncate text-[#202B3C]">{pageHeader.title}</span>
              </div>
              <h1 className="truncate text-base font-semibold text-[#202B3C] sm:text-lg">
                {pageHeader.title}
              </h1>
            </div>
          </div>

          {/* Right: Global Search + Notifications + Profile Menu */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Global Search */}
            <div ref={searchContainerRef} className="relative hidden md:block md:w-64 lg:w-80">
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-3 h-4 w-4 text-[#6B7280]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={globalQuery}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => setGlobalQuery(e.target.value)}
                  placeholder="Search projects or papers..."
                  aria-label="Search projects and library documents"
                  className="h-10 w-full rounded-[10px] border border-[#EAE7E1] bg-[#FAF9F6] pl-9 pr-8 text-sm text-[#202B3C] placeholder:text-[#777777] transition-colors focus:border-[#E97861] focus:bg-white focus:outline-none"
                />
                {globalQuery && (
                  <button
                    type="button"
                    onClick={() => setGlobalQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 rounded p-0.5 text-[#6B7280] hover:text-[#202B3C] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {searchFocused && globalQuery.trim().length > 0 && (
                <div className="absolute right-0 top-full z-40 mt-2 w-[360px] rounded-[14px] border border-[#EAE7E1] bg-white p-2 shadow-[0_16px_40px_rgba(32,43,60,0.12)]">
                  {searchResults.projects.length === 0 &&
                  searchResults.documents.length === 0 ? (
                    <p className="px-3 py-5 text-center text-xs text-[#6B7280]">
                      No projects or documents match &ldquo;{globalQuery}&rdquo;.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {searchResults.projects.length > 0 && (
                        <div>
                          <p className="px-2.5 py-1 text-[11px] font-semibold text-[#6B7280]">
                            Projects
                          </p>
                          {searchResults.projects.map((project) => (
                            <button
                              key={project.id}
                              type="button"
                              onMouseDown={() => {
                                setGlobalQuery('');
                                navigate(`/projects/${project.id}`);
                              }}
                              className="flex w-full items-start gap-2.5 rounded-[10px] px-2.5 py-2 text-left transition-colors hover:bg-[#FAF9F6] cursor-pointer"
                            >
                              <FolderKanban
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#E97861]"
                                aria-hidden="true"
                              />
                              <div className="min-w-0">
                                <p className="truncate text-xs font-semibold text-[#202B3C]">
                                  {project.title}
                                </p>
                                <p className="truncate text-[11px] text-[#6B7280]">
                                  {project.researchDomain}
                                </p>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}

                      {searchResults.documents.length > 0 && (
                        <div>
                          <p className="px-2.5 py-1 text-[11px] font-semibold text-[#6B7280]">
                            Library Documents
                          </p>
                          {searchResults.documents.map((doc) => (
                            <button
                              key={doc.id}
                              type="button"
                              onMouseDown={() => {
                                setGlobalQuery('');
                                navigate(`/library?q=${encodeURIComponent(doc.title)}`);
                              }}
                              className="flex w-full items-start gap-2.5 rounded-[10px] px-2.5 py-2 text-left transition-colors hover:bg-[#FAF9F6] cursor-pointer"
                            >
                              <FileText
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#202B3C]"
                                aria-hidden="true"
                              />
                              <div className="min-w-0">
                                <p className="truncate text-xs font-semibold text-[#202B3C]">
                                  {doc.title}
                                </p>
                                <p className="truncate text-[11px] text-[#6B7280]">
                                  {doc.authors} · {doc.publicationYear}
                                </p>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Notification Bell */}
            <Tooltip title="Notifications">
              <IconButton
                onClick={(e) => setNotifAnchor(e.currentTarget)}
                aria-label="Open notifications"
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '10px',
                  border: '1px solid #EAE7E1',
                  color: '#202B3C',
                  '&:hover': { bgcolor: '#FAF9F6' },
                }}
              >
                <Badge
                  badgeContent={unreadCount}
                  color="primary"
                  sx={{
                    '& .MuiBadge-badge': {
                      fontSize: '0.68rem',
                      minWidth: 17,
                      height: 17,
                      bgcolor: '#E97861',
                    },
                  }}
                >
                  <Bell className="h-[18px] w-[18px]" aria-hidden="true" />
                </Badge>
              </IconButton>
            </Tooltip>

            <Popover
              open={Boolean(notifAnchor)}
              anchorEl={notifAnchor}
              onClose={() => setNotifAnchor(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              PaperProps={{
                sx: {
                  mt: 1,
                  width: 340,
                  borderRadius: '14px',
                  border: '1px solid #EAE7E1',
                  boxShadow: '0 16px 40px rgba(32, 43, 60, 0.12)',
                },
              }}
            >
              <div className="flex items-center justify-between border-b border-[#EAE7E1] px-4 py-3">
                <p className="text-sm font-semibold text-[#202B3C]">Notifications</p>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={() => markAllNotificationsRead()}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#E97861] hover:text-[#D5644E] cursor-pointer"
                  >
                    <CheckCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Mark all read</span>
                  </button>
                )}
              </div>

              <div className="max-h-80 divide-y divide-[#F0EDE7] overflow-y-auto">
                {state.notifications.length === 0 ? (
                  <p className="px-4 py-8 text-center text-xs text-[#6B7280]">
                    You are all caught up.
                  </p>
                ) : (
                  state.notifications.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        markNotificationRead(item.id);
                        setNotifAnchor(null);
                        if (item.targetPath) navigate(item.targetPath);
                      }}
                      className={`block w-full px-4 py-3 text-left transition-colors hover:bg-[#FAF9F6] cursor-pointer ${
                        item.read ? 'bg-white' : 'bg-[#FDF0ED]/45'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-semibold text-[#202B3C]">{item.title}</p>
                        <span className="shrink-0 text-[11px] text-[#6B7280] tabular-nums">
                          {formatRelativeTime(item.timestamp)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#5F6672]">{item.message}</p>
                    </button>
                  ))
                )}
              </div>
            </Popover>

            {/* User Profile Menu */}
            <Tooltip title="Account & profile">
              <button
                type="button"
                onClick={(e) => setProfileAnchor(e.currentTarget)}
                aria-label="Open profile menu"
                className="flex items-center gap-2 rounded-[10px] border border-[#EAE7E1] bg-white p-1 pr-2.5 transition-colors hover:bg-[#FAF9F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97861] cursor-pointer"
              >
                <Avatar
                  sx={{
                    width: 32,
                    height: 32,
                    bgcolor: '#202B3C',
                    color: '#FFFFFF',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                  }}
                >
                  {getInitials(state.user.fullName)}
                </Avatar>
                <span className="hidden max-w-[120px] truncate text-xs font-semibold text-[#202B3C] sm:inline">
                  {state.user.fullName}
                </span>
              </button>
            </Tooltip>

            <Menu
              anchorEl={profileAnchor}
              open={Boolean(profileAnchor)}
              onClose={() => setProfileAnchor(null)}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              PaperProps={{
                sx: {
                  mt: 1,
                  minWidth: 224,
                  borderRadius: '14px',
                  border: '1px solid #EAE7E1',
                  boxShadow: '0 16px 40px rgba(32, 43, 60, 0.12)',
                },
              }}
            >
              <div className="px-4 py-2.5">
                <p className="text-sm font-semibold text-[#202B3C]">{state.user.fullName}</p>
                <p className="truncate text-xs text-[#6B7280]">{state.user.email}</p>
                <p className="mt-1 text-[11px] font-medium text-[#E97861]">
                  {state.user.researcherType}
                </p>
              </div>
              <Divider />
              <MenuItem
                onClick={() => {
                  setProfileAnchor(null);
                  navigate('/settings');
                }}
              >
                <ListItemIcon>
                  <Settings className="h-4 w-4 text-[#4B5563]" />
                </ListItemIcon>
                <span className="text-sm">Profile &amp; Settings</span>
              </MenuItem>
              <MenuItem
                onClick={() => {
                  setProfileAnchor(null);
                  navigate('/help');
                }}
              >
                <ListItemIcon>
                  <HelpCircle className="h-4 w-4 text-[#4B5563]" />
                </ListItemIcon>
                <span className="text-sm">Help &amp; Support</span>
              </MenuItem>
              <MenuItem
                onClick={() => {
                  setProfileAnchor(null);
                  navigate('/');
                }}
              >
                <ListItemIcon>
                  <ExternalLink className="h-4 w-4 text-[#4B5563]" />
                </ListItemIcon>
                <span className="text-sm">Public Website</span>
              </MenuItem>
              <Divider />
              <MenuItem onClick={handleSignOut} sx={{ color: '#C03F3F' }}>
                <ListItemIcon>
                  <LogOut className="h-4 w-4 text-[#C03F3F]" />
                </ListItemIcon>
                <span className="text-sm font-medium">Sign Out</span>
              </MenuItem>
            </Menu>
          </div>
        </header>

        {/* Page Viewport */}
        <main className="workspace-main mx-auto w-full max-w-[1360px] flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
