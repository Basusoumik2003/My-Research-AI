import type { IconType } from 'react-icons';
import {
  LuBookMarked,
  LuBookOpen,
  LuBuilding2,
  LuCircleHelp,
  LuCompass,
  LuFileSearch,
  LuFileText,
  LuGitCompare,
  LuGraduationCap,
  LuLayers,
  LuLibrary,
  LuLightbulb,
  LuMicroscope,
  LuNewspaper,
  LuQuote,
  LuSearch,
  LuSparkles,
  LuUsers,
} from 'react-icons/lu';

export interface NavItem {
  label: string;
  description: string;
  href: string;
  icon: IconType;
}

export interface MegaMenuColumn {
  heading: string;
  items: NavItem[];
}

export const PLATFORM_ITEMS: NavItem[] = [
  {
    label: 'Research Discovery',
    description: 'Search academic papers across scholarly sources with canonical metadata.',
    href: '/#feature-discovery',
    icon: LuSearch,
  },
  {
    label: 'AI Research Copilot',
    description: 'Ask multi-document questions and receive evidence-grounded answers.',
    href: '/#copilot',
    icon: LuSparkles,
  },
  {
    label: 'Research Library',
    description: 'Upload, organize, tag, and search your private PDF and DOCX documents.',
    href: '/#feature-library',
    icon: LuLibrary,
  },
  {
    label: 'Literature Review',
    description: 'Extract objectives, methodologies, datasets, and findings into matrices.',
    href: '/#feature-literature',
    icon: LuLayers,
  },
  {
    label: 'Research Gap Analysis',
    description: 'Explore underrepresented topics and open questions in your corpus.',
    href: '/#feature-gaps',
    icon: LuCompass,
  },
  {
    label: 'Citation Management',
    description: 'Verify source passages and export BibTeX, RIS, and formatted references.',
    href: '/#feature-citations',
    icon: LuQuote,
  },
];

export const SOLUTIONS_ITEMS: NavItem[] = [
  {
    label: 'For Students',
    description: 'Understand complex papers faster and organize thesis literature.',
    href: '/#audience-students',
    icon: LuGraduationCap,
  },
  {
    label: 'For Researchers',
    description: 'Build private knowledge bases and connect evidence across studies.',
    href: '/#audience-researchers',
    icon: LuMicroscope,
  },
  {
    label: 'For Professors',
    description: 'Supervise projects, share reading lists, and review literature syntheses.',
    href: '/#audience-professors',
    icon: LuBookOpen,
  },
  {
    label: 'For Institutions',
    description: 'Deploy shared workspaces, role-based access, and usage administration.',
    href: '/#institutions',
    icon: LuBuilding2,
  },
];

export const RESOURCES_ITEMS: NavItem[] = [
  {
    label: 'Research Guides',
    description: 'Practical guides on evidence-grounded synthesis and RAG workflows.',
    href: '/resources/guides',
    icon: LuBookMarked,
  },
  {
    label: 'Documentation',
    description: 'Platform reference for ingestion, citations, and workspace policies.',
    href: '/resources/documentation',
    icon: LuFileText,
  },
  {
    label: 'Blog',
    description: 'Notes on scholarly discovery, evaluation rigor, and product updates.',
    href: '/resources/blog',
    icon: LuNewspaper,
  },
  {
    label: 'Help Center',
    description: 'Answers on document privacy, supported formats, and licensing.',
    href: '/resources/help-center',
    icon: LuCircleHelp,
  },
];

export const EXPLORE_COLUMNS: MegaMenuColumn[] = [
  {
    heading: 'Discover',
    items: [
      {
        label: 'Research Discovery',
        description: 'Unified metadata search across open scholarly sources.',
        href: '/#feature-discovery',
        icon: LuSearch,
      },
      {
        label: 'Academic Papers',
        description: 'Inspect abstracts, authors, DOIs, and reference trails.',
        href: '/#hero-preview',
        icon: LuFileSearch,
      },
      {
        label: 'Advanced Search',
        description: 'Filter by year, venue, open access status, and corpus scope.',
        href: '/#workflow',
        icon: LuCompass,
      },
    ],
  },
  {
    heading: 'Analyze',
    items: [
      {
        label: 'AI Research Copilot',
        description: 'Multi-document answers linked directly to page passages.',
        href: '/#copilot',
        icon: LuSparkles,
      },
      {
        label: 'Paper Comparison',
        description: 'Compare methodologies, datasets, and reported limitations.',
        href: '/#feature-literature',
        icon: LuGitCompare,
      },
      {
        label: 'Research Insights',
        description: 'Surface potential research gaps within your selected corpus.',
        href: '/#feature-gaps',
        icon: LuLightbulb,
      },
    ],
  },
  {
    heading: 'Organize',
    items: [
      {
        label: 'Research Library',
        description: 'Private collections, tags, and versioned document storage.',
        href: '/#feature-library',
        icon: LuLibrary,
      },
      {
        label: 'Literature Review',
        description: 'Structured evidence matrices with human verification.',
        href: '/#feature-literature',
        icon: LuLayers,
      },
      {
        label: 'Citation Management',
        description: 'Traceable source references with BibTeX and RIS export.',
        href: '/#feature-citations',
        icon: LuQuote,
      },
    ],
  },
  {
    heading: 'For You',
    items: [
      {
        label: 'Students & Scholars',
        description: 'Structured reading and synthesis for theses and dissertations.',
        href: '/#audience-students',
        icon: LuGraduationCap,
      },
      {
        label: 'Professors',
        description: 'Supervise lab projects and guide collaborative literature reviews.',
        href: '/#audience-professors',
        icon: LuUsers,
      },
      {
        label: 'Institutions',
        description: 'Departmental governance, private libraries, and usage oversight.',
        href: '/#institutions',
        icon: LuBuilding2,
      },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    heading: 'Platform',
    links: [
      { label: 'Research Discovery', href: '/#feature-discovery' },
      { label: 'AI Research Copilot', href: '/#copilot' },
      { label: 'Private Research Library', href: '/#feature-library' },
      { label: 'Literature Review', href: '/#feature-literature' },
      { label: 'Research Gap Analysis', href: '/#feature-gaps' },
      { label: 'Citation Management', href: '/#feature-citations' },
    ],
  },
  {
    heading: 'Solutions',
    links: [
      { label: 'Students & PhD Scholars', href: '/#audience-students' },
      { label: 'Professors & Academics', href: '/#audience-professors' },
      { label: 'Independent Researchers', href: '/#audience-researchers' },
      { label: 'Universities & Institutions', href: '/#institutions' },
      { label: 'Plans & Licensing', href: '/#pricing' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Research Guides', href: '/resources/guides' },
      { label: 'Documentation', href: '/resources/documentation' },
      { label: 'Blog', href: '/resources/blog' },
      { label: 'Help Center', href: '/resources/help-center' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About My Research', href: '/company/about' },
      { label: 'Research Integrity', href: '/company/integrity' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];
