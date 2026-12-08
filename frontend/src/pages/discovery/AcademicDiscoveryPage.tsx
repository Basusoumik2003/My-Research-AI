import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  MenuItem,
  Select,
  Snackbar,
  TextField,
} from '@mui/material';
import {
  ArrowUpRight,
  Bookmark,
  BookmarkCheck,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  ExternalLink,
  FileDown,
  FileText,
  Filter,
  Link2,
  Loader2,
  Quote,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { searchPapers, listSavedPapers, savePaper } from '@/api/services/discovery.api';
import type { ApiPaper } from '@/api/types';
import { useWorkspace } from '@/context/WorkspaceContext';

type Provider = 'openalex' | 'crossref' | 'semantic_scholar' | 'arxiv';
type DetailsTab = 'overview' | 'abstract' | 'metadata' | 'references' | 'citations';

const providers: Array<{ id: Provider; label: string }> = [
  { id: 'openalex', label: 'OpenAlex' },
  { id: 'crossref', label: 'Crossref' },
  { id: 'semantic_scholar', label: 'Semantic Scholar' },
  { id: 'arxiv', label: 'arXiv' },
];

const providerLabel = (provider: string) => provider === 'semantic_scholar' ? 'Semantic Scholar' : provider === 'openalex' ? 'OpenAlex' : provider === 'crossref' ? 'Crossref' : 'arXiv';
const paperKey = (paper: ApiPaper) => `${paper.provider}:${paper.providerPaperId}`;
const authors = (paper: ApiPaper) => paper.authors?.map((author) => author.name).filter(Boolean).join(', ') || 'Author information unavailable';
const venue = (paper: ApiPaper) => paper.journalName || paper.conferenceName || paper.publisher || 'Publication venue unavailable';
const year = (paper: ApiPaper) => paper.publicationYear ?? 'Year unavailable';
const compactNumber = (value?: number | null) => value == null ? '—' : new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 }).format(value);

function downloadText(filename: string, content: string, type: string) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function bibtex(paper: ApiPaper) {
  const key = `${(paper.authors?.[0]?.name ?? 'paper').split(' ').at(-1)?.toLowerCase() ?? 'paper'}${paper.publicationYear ?? ''}`;
  return `@article{${key},\n  title = {${paper.title}},\n  author = {${authors(paper)}},\n  year = {${paper.publicationYear ?? ''}},\n  doi = {${paper.doi ?? ''}},\n  url = {${paper.url ?? ''}}\n}`;
}

function ris(paper: ApiPaper) {
  return `TY  - JOUR\nTI  - ${paper.title}\nAU  - ${authors(paper).replaceAll(', ', '\nAU  - ')}\nPY  - ${paper.publicationYear ?? ''}\nDO  - ${paper.doi ?? ''}\nUR  - ${paper.url ?? ''}\nER  -`;
}

export function AcademicDiscoveryPage() {
  const { state } = useWorkspace();
  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [results, setResults] = useState<ApiPaper[]>([]);
  const [selected, setSelected] = useState<ApiPaper | null>(null);
  const [selectedProviders, setSelectedProviders] = useState<Provider[]>(['openalex', 'crossref', 'semantic_scholar']);
  const [yearFrom, setYearFrom] = useState('');
  const [yearTo, setYearTo] = useState('');
  const [authorFilter, setAuthorFilter] = useState('');
  const [venueFilter, setVenueFilter] = useState('');
  const [openAccessOnly, setOpenAccessOnly] = useState(false);
  const [sort, setSort] = useState('relevance');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [savedKeys, setSavedKeys] = useState<Set<string>>(new Set());
  const [savingKey, setSavingKey] = useState('');
  const [detailsTab, setDetailsTab] = useState<DetailsTab>('overview');
  const [linkOpen, setLinkOpen] = useState(false);
  const [citationOpen, setCitationOpen] = useState(false);
  const [notice, setNotice] = useState('');

  const filteredResults = useMemo(() => results.filter((paper) => {
    const authorMatches = !authorFilter.trim() || authors(paper).toLowerCase().includes(authorFilter.trim().toLowerCase());
    const venueMatches = !venueFilter.trim() || venue(paper).toLowerCase().includes(venueFilter.trim().toLowerCase());
    return authorMatches && venueMatches;
  }), [authorFilter, results, venueFilter]);

  useEffect(() => {
    listSavedPapers()
      .then((response) => {
        const saved = ((response.data as { data?: Array<{ provider?: string; providerPaperId?: string; paperIdentifier?: string; metadata?: ApiPaper }> }).data ?? [])
          .map((item) => item.metadata ? paperKey(item.metadata) : item.paperIdentifier ?? `${item.provider}:${item.providerPaperId}`)
          .filter(Boolean);
        setSavedKeys(new Set(saved));
      })
      .catch(() => undefined);
  }, []);

  const runSearch = async (nextPage = 1) => {
    const cleanQuery = query.trim() || submittedQuery.trim();
    if (!cleanQuery) {
      setError('Enter a topic, paper title, author, or DOI to search.');
      return;
    }
    const activeProviders = selectedProviders.filter((provider) => provider !== 'arxiv');
    if (activeProviders.length === 0) {
      setError('Select at least one connected source. arXiv integration is coming soon.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const response = await searchPapers({
        q: cleanQuery,
        provider: activeProviders.join(','),
        year_from: yearFrom || undefined,
        year_to: yearTo || undefined,
        open_access_only: openAccessOnly,
        sort,
        page: nextPage,
        page_size: 20,
      });
      const data = (response.data as { data?: { items?: ApiPaper[]; pagination?: { total?: number } } }).data;
      const items = data?.items ?? [];
      setResults(items);
      setSelected(items[0] ?? null);
      setSubmittedQuery(cleanQuery);
      setPage(nextPage);
      setTotal(data?.pagination?.total ?? items.length);
      setDetailsTab('overview');
    } catch {
      setError('Academic providers could not be reached. Check the discovery service and try again.');
      setResults([]);
      setSelected(null);
    } finally {
      setLoading(false);
    }
  };

  const toggleProvider = (provider: Provider) => {
    setSelectedProviders((current) => current.includes(provider) ? current.filter((item) => item !== provider) : [...current, provider]);
  };

  const handleSave = async (paper: ApiPaper) => {
    const key = paperKey(paper);
    if (savedKeys.has(key)) return;
    setSavingKey(key);
    try {
      await savePaper(paper);
      setSavedKeys((current) => new Set(current).add(key));
      setNotice('Paper saved to your discovery library.');
    } catch {
      setError('This paper could not be saved. Please try again.');
    } finally {
      setSavingKey('');
    }
  };

  const clearFilters = () => {
    setYearFrom('');
    setYearTo('');
    setAuthorFilter('');
    setVenueFilter('');
    setOpenAccessOnly(false);
    setSelectedProviders(['openalex', 'crossref', 'semantic_scholar']);
  };

  return (
    <div className="min-h-full space-y-5 pb-8 [font-family:var(--font-ui)]">
      <section className="rounded-[14px] border border-[#EAE7E1] bg-white p-3 shadow-[0_5px_20px_rgba(32,43,60,0.03)]">
        <form className="flex flex-col gap-2 sm:flex-row" onSubmit={(event) => { event.preventDefault(); void runSearch(1); }}>
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[#7C8594]" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search papers, topics, authors, or DOI..." className="h-12 w-full rounded-[10px] border border-[#E5E7EB] bg-[#FAF9F6] pl-11 pr-10 text-sm text-[#202B3C] outline-none transition focus:border-[#E97861] focus:bg-white" />
            {query && <button type="button" onClick={() => setQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7C8594]" aria-label="Clear search"><X className="h-4 w-4" /></button>}
          </div>
          <Button type="submit" variant="contained" disabled={loading} sx={{ minWidth: 112, borderRadius: '10px', bgcolor: '#E97861', fontWeight: 600, textTransform: 'none', boxShadow: 'none', '&:hover': { bgcolor: '#D5644E', boxShadow: 'none' } }}>
            {loading ? <Loader2 className="mx-auto h-4 w-4 animate-spin" /> : 'Search'}
          </Button>
        </form>
      </section>

      <div className="flex gap-2 overflow-x-auto pb-1">
        <button type="button" onClick={() => setSelectedProviders(['openalex', 'crossref', 'semantic_scholar'])} className={`shrink-0 rounded-[9px] border px-3.5 py-2 text-xs font-semibold transition ${selectedProviders.length === 3 && !selectedProviders.includes('arxiv') ? 'border-[#E97861] bg-[#FDF0ED] text-[#D5644E]' : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#E97861]'}`}>All connected sources</button>
        {providers.map((provider) => {
          const active = selectedProviders.includes(provider.id);
          const planned = provider.id === 'arxiv';
          return <button key={provider.id} type="button" disabled={planned} onClick={() => toggleProvider(provider.id)} className={`flex shrink-0 items-center gap-2 rounded-[9px] border px-3.5 py-2 text-xs font-semibold transition ${active ? 'border-[#E97861] bg-[#FDF0ED] text-[#D5644E]' : 'border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#E97861]'} ${planned ? 'cursor-not-allowed opacity-50' : ''}`}>{active && <Check className="h-3.5 w-3.5" />}{provider.label}{planned && <span className="text-[10px] font-medium">Planned</span>}</button>;
        })}
      </div>

      {error && <Alert severity="error" onClose={() => setError('')} sx={{ borderRadius: '10px' }}>{error}</Alert>}

      <div className="grid items-start gap-5 xl:grid-cols-[218px_minmax(0,1fr)_370px]">
        <aside className="rounded-[14px] border border-[#EAE7E1] bg-white p-4 shadow-[0_5px_20px_rgba(32,43,60,0.03)]">
          <div className="flex items-center justify-between"><h2 className="flex items-center gap-2 text-sm font-semibold text-[#202B3C]"><SlidersHorizontal className="h-4 w-4 text-[#E97861]" /> Filters</h2><button type="button" onClick={clearFilters} className="text-xs font-semibold text-[#E97861] hover:text-[#D5644E]">Clear all</button></div>
          <div className="mt-5 space-y-5">
            <fieldset><legend className="mb-2 text-xs font-semibold text-[#202B3C]">Publication year</legend><div className="grid grid-cols-2 gap-2"><input value={yearFrom} onChange={(event) => setYearFrom(event.target.value)} type="number" placeholder="From" className="h-9 w-full rounded-[8px] border border-[#E5E7EB] px-2.5 text-xs outline-none focus:border-[#E97861]" /><input value={yearTo} onChange={(event) => setYearTo(event.target.value)} type="number" placeholder="To" className="h-9 w-full rounded-[8px] border border-[#E5E7EB] px-2.5 text-xs outline-none focus:border-[#E97861]" /></div></fieldset>
            <label className="block text-xs font-semibold text-[#202B3C]">Author<input value={authorFilter} onChange={(event) => setAuthorFilter(event.target.value)} placeholder="Search author..." className="mt-2 h-9 w-full rounded-[8px] border border-[#E5E7EB] px-2.5 text-xs font-normal outline-none focus:border-[#E97861]" /></label>
            <label className="block text-xs font-semibold text-[#202B3C]">Venue / publication<input value={venueFilter} onChange={(event) => setVenueFilter(event.target.value)} placeholder="Search venue..." className="mt-2 h-9 w-full rounded-[8px] border border-[#E5E7EB] px-2.5 text-xs font-normal outline-none focus:border-[#E97861]" /></label>
            <label className="flex cursor-pointer items-center gap-2 text-xs text-[#4B5563]"><input type="checkbox" checked={openAccessOnly} onChange={(event) => setOpenAccessOnly(event.target.checked)} className="h-4 w-4 accent-[#E97861]" /> Open access only</label>
            <div><p className="mb-2 text-xs font-semibold text-[#202B3C]">Sources</p><div className="space-y-2">{providers.map((provider) => <label key={provider.id} className={`flex items-center gap-2 text-xs text-[#4B5563] ${provider.id === 'arxiv' ? 'opacity-50' : ''}`}><input type="checkbox" disabled={provider.id === 'arxiv'} checked={selectedProviders.includes(provider.id)} onChange={() => toggleProvider(provider.id)} className="h-4 w-4 accent-[#E97861]" /> {provider.label}</label>)}</div></div>
            <Button fullWidth variant="outlined" onClick={() => void runSearch(1)} disabled={loading} sx={{ borderColor: '#E97861', color: '#D5644E', borderRadius: '9px', textTransform: 'none', fontSize: '0.75rem', fontWeight: 600 }}>Apply filters</Button>
          </div>
        </aside>

        <main className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><div><p className="text-sm font-semibold text-[#202B3C]">{submittedQuery ? `${total.toLocaleString()} results for “${submittedQuery}”` : 'Search scholarly literature'}</p><p className="mt-0.5 text-xs text-[#7C8594]">{filteredResults.length ? 'Select a paper to inspect its metadata and actions.' : 'Results from connected providers will appear here.'}</p></div><Select value={sort} onChange={(event) => { setSort(event.target.value); if (submittedQuery) void runSearch(1); }} size="small" displayEmpty sx={{ minWidth: 140, borderRadius: '9px', fontSize: '0.75rem', '& .MuiSelect-select': { py: 1 } }}><MenuItem value="relevance">Sort: Relevance</MenuItem><MenuItem value="newest">Sort: Newest</MenuItem><MenuItem value="oldest">Sort: Oldest</MenuItem><MenuItem value="most_cited">Sort: Most cited</MenuItem></Select></div>
          {loading ? <div className="flex min-h-[430px] items-center justify-center rounded-[14px] border border-[#EAE7E1] bg-white"><Loader2 className="h-6 w-6 animate-spin text-[#E97861]" /></div> : filteredResults.length === 0 ? <div className="flex min-h-[430px] flex-col items-center justify-center rounded-[14px] border border-dashed border-[#D9D4CB] bg-white px-6 text-center"><span className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#FDF0ED] text-[#E97861]"><Search className="h-5 w-5" /></span><h2 className="mt-4 text-base font-semibold text-[#202B3C]">No papers to show yet</h2><p className="mt-1 max-w-sm text-sm text-[#6B7280]">Search a topic or author to explore real results from OpenAlex, Crossref and Semantic Scholar.</p></div> : <div className="space-y-2.5">{filteredResults.map((paper) => { const key = paperKey(paper); const active = selected?.providerPaperId === paper.providerPaperId && selected?.provider === paper.provider; return <motion.article layout key={key} onClick={() => { setSelected(paper); setDetailsTab('overview'); }} className={`cursor-pointer rounded-[12px] border bg-white p-4 transition hover:border-[#E97861] hover:shadow-[0_5px_18px_rgba(32,43,60,0.06)] ${active ? 'border-[#E97861] bg-[#FFF9F6]' : 'border-[#EAE7E1]'}`}><div className="flex gap-3"><div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-[8px] border border-[#EAE7E1] bg-[#FAF9F6] text-[#E97861] sm:flex"><FileText className="h-5 w-5" /></div><div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-3"><h3 className="line-clamp-2 text-sm font-semibold leading-snug text-[#202B3C]">{paper.title || 'Untitled paper'}</h3><IconButton size="small" onClick={(event) => { event.stopPropagation(); void handleSave(paper); }} aria-label={savedKeys.has(key) ? 'Saved paper' : 'Save paper'} sx={{ color: savedKeys.has(key) ? '#E97861' : '#6B7280', p: 0.5 }}>{savingKey === key ? <Loader2 className="h-4 w-4 animate-spin" /> : savedKeys.has(key) ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}</IconButton></div><p className="mt-1 text-xs text-[#4B5563]">{authors(paper)}</p><div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[#6B7280]"><span>{providerLabel(paper.provider)}</span><span>·</span><span>{year(paper)}</span><span>·</span><span>{venue(paper)}</span>{paper.isOpenAccess && <span className="rounded-full bg-[#E8F4ED] px-2 py-0.5 font-semibold text-[#287A57]">Open access</span>}</div><p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#5E6672]">{paper.abstract || 'Abstract unavailable from this provider.'}</p></div></div></motion.article>; })}</div>}
          {filteredResults.length > 0 && <div className="mt-4 flex items-center justify-center gap-2"><Button size="small" disabled={page <= 1 || loading} onClick={() => void runSearch(page - 1)} startIcon={<ChevronLeft className="h-4 w-4" />} sx={{ textTransform: 'none', color: '#4B5563' }}>Previous</Button><span className="rounded-[8px] bg-[#FDF0ED] px-3 py-1.5 text-xs font-semibold text-[#D5644E]">{page}</span><Button size="small" disabled={filteredResults.length < 20 || loading} onClick={() => void runSearch(page + 1)} endIcon={<ChevronRight className="h-4 w-4" />} sx={{ textTransform: 'none', color: '#4B5563' }}>Next</Button></div>}
        </main>

        <aside className="min-w-0 rounded-[14px] border border-[#EAE7E1] bg-white p-5 shadow-[0_5px_20px_rgba(32,43,60,0.03)] xl:sticky xl:top-24">{selected ? <div><div className="flex items-start justify-between gap-3"><span className="rounded-full bg-[#FDF0ED] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#D5644E]">{providerLabel(selected.provider)}</span><button type="button" onClick={() => setSelected(null)} aria-label="Close paper details" className="text-[#7C8594] hover:text-[#202B3C]"><X className="h-4 w-4" /></button></div><h2 className="mt-3 text-lg font-semibold leading-snug text-[#202B3C]">{selected.title}</h2><p className="mt-2 text-xs leading-relaxed text-[#5E6672]">{authors(selected)}</p><div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-[#6B7280]"><span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> {year(selected)}</span><span>·</span><span>{venue(selected)}</span>{selected.isOpenAccess && <span className="rounded-full bg-[#E8F4ED] px-2 py-0.5 font-semibold text-[#287A57]">Open access</span>}</div><div className="mt-4 flex flex-wrap gap-2"><Button onClick={() => void handleSave(selected)} disabled={savedKeys.has(paperKey(selected)) || savingKey === paperKey(selected)} startIcon={savedKeys.has(paperKey(selected)) ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />} variant="contained" sx={{ flex: 1, minWidth: 145, borderRadius: '8px', bgcolor: '#E97861', textTransform: 'none', fontSize: '0.75rem', fontWeight: 600, boxShadow: 'none', '&:hover': { bgcolor: '#D5644E', boxShadow: 'none' } }}>{savedKeys.has(paperKey(selected)) ? 'Saved' : 'Save to Library'}</Button><Button onClick={() => setLinkOpen(true)} startIcon={<Link2 className="h-4 w-4" />} variant="outlined" sx={{ flex: 1, minWidth: 125, borderRadius: '8px', borderColor: '#E5E7EB', color: '#202B3C', textTransform: 'none', fontSize: '0.75rem' }}>Link to Project</Button></div><div className="mt-4 flex border-b border-[#EAE7E1]">{(['overview', 'abstract', 'metadata', 'references', 'citations'] as DetailsTab[]).map((tab) => <button type="button" key={tab} onClick={() => setDetailsTab(tab)} className={`-mb-px flex-1 border-b-2 px-1 py-2 text-[10px] font-semibold capitalize ${detailsTab === tab ? 'border-[#E97861] text-[#D5644E]' : 'border-transparent text-[#7C8594]'}`}>{tab === 'references' ? `Refs (${compactNumber(selected.referenceCount)})` : tab === 'citations' ? `Cites (${compactNumber(selected.citationCount)})` : tab}</button>)}</div><div className="min-h-[185px] py-4">{detailsTab === 'overview' && <div className="space-y-3 text-xs text-[#4B5563]"><p>{selected.abstract || 'Abstract unavailable from this provider.'}</p><div className="rounded-[10px] border border-[#EAE7E1] bg-[#FAF9F6] p-3"><p className="font-semibold text-[#202B3C]">Key information</p><dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2"><dt>Publication date</dt><dd className="text-right font-medium text-[#202B3C]">{selected.publicationDate || year(selected)}</dd><dt>DOI</dt><dd className="truncate text-right font-medium text-[#202B3C]">{selected.doi || 'Not available'}</dd><dt>Citations</dt><dd className="text-right font-medium text-[#202B3C]">{compactNumber(selected.citationCount)}</dd></dl></div></div>}{detailsTab === 'abstract' && <p className="text-xs leading-relaxed text-[#4B5563]">{selected.abstract || 'Abstract unavailable from this provider.'}</p>}{detailsTab === 'metadata' && <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 text-xs text-[#6B7280]"><dt>Source</dt><dd className="text-right font-medium text-[#202B3C]">{providerLabel(selected.provider)}</dd><dt>Venue</dt><dd className="text-right font-medium text-[#202B3C]">{venue(selected)}</dd><dt>Type</dt><dd className="text-right font-medium text-[#202B3C]">{selected.publicationType || 'Article'}</dd><dt>Subjects</dt><dd className="text-right font-medium text-[#202B3C]">{selected.fieldsOfStudy?.join(', ') || selected.topics?.join(', ') || 'Not available'}</dd></dl>}{detailsTab === 'references' && <div className="rounded-[10px] bg-[#FAF9F6] p-4 text-xs text-[#4B5563]"><p className="font-semibold text-[#202B3C]">{compactNumber(selected.referenceCount)} references reported</p><p className="mt-1">Detailed reference records are not returned by the connected provider for this result.</p></div>}{detailsTab === 'citations' && <div className="rounded-[10px] bg-[#FAF9F6] p-4 text-xs text-[#4B5563]"><p className="font-semibold text-[#202B3C]">{compactNumber(selected.citationCount)} citations reported</p><p className="mt-1">Citation records are available from the provider link when supplied.</p></div>}</div><div className="border-t border-[#EAE7E1] pt-4"><p className="mb-2 text-xs font-semibold text-[#202B3C]">Actions</p><div className="grid grid-cols-2 gap-2"><Button size="small" disabled={!selected.pdfUrl} onClick={() => selected.pdfUrl && window.open(selected.pdfUrl, '_blank', 'noopener,noreferrer')} startIcon={<ExternalLink className="h-3.5 w-3.5" />} variant="outlined" sx={{ borderColor: '#E5E7EB', color: '#202B3C', textTransform: 'none', fontSize: '0.7rem' }}>View PDF</Button><Button size="small" onClick={() => downloadText('citation.bib', bibtex(selected), 'text/plain')} startIcon={<FileDown className="h-3.5 w-3.5" />} variant="outlined" sx={{ borderColor: '#E5E7EB', color: '#202B3C', textTransform: 'none', fontSize: '0.7rem' }}>BibTeX</Button><Button size="small" onClick={() => downloadText('citation.ris', ris(selected), 'text/plain')} startIcon={<FileDown className="h-3.5 w-3.5" />} variant="outlined" sx={{ borderColor: '#E5E7EB', color: '#202B3C', textTransform: 'none', fontSize: '0.7rem' }}>RIS</Button><Button size="small" onClick={() => setCitationOpen(true)} startIcon={<Quote className="h-3.5 w-3.5" />} variant="outlined" sx={{ borderColor: '#E5E7EB', color: '#202B3C', textTransform: 'none', fontSize: '0.7rem' }}>Cite</Button></div></div></div> : <div className="flex min-h-[380px] flex-col items-center justify-center text-center"><CircleHelp className="h-7 w-7 text-[#D9D4CB]" /><p className="mt-3 text-sm font-semibold text-[#202B3C]">Select a paper</p><p className="mt-1 text-xs text-[#7C8594]">Paper details, metadata and citation actions will appear here.</p></div>}</aside>
      </div>

      <Dialog open={linkOpen} onClose={() => setLinkOpen(false)} maxWidth="xs" fullWidth><DialogTitle>Link paper to project</DialogTitle><DialogContent dividers>{state.projects.length ? <div className="space-y-2">{state.projects.map((project) => <button type="button" key={project.id} onClick={() => { setLinkOpen(false); setNotice(`“${selected?.title}” is saved. Project linking will be connected when the project-paper API is available.`); }} className="flex w-full items-center justify-between rounded-[9px] border border-[#EAE7E1] px-3 py-3 text-left text-sm hover:border-[#E97861]"><span className="truncate font-medium text-[#202B3C]">{project.title}</span><ArrowUpRight className="h-4 w-4 shrink-0 text-[#E97861]" /></button>)}</div> : <p className="text-sm text-[#6B7280]">Create a project first to link papers.</p>}</DialogContent><DialogActions><Button onClick={() => setLinkOpen(false)} sx={{ color: '#202B3C', textTransform: 'none' }}>Close</Button></DialogActions></Dialog>
      <Dialog open={citationOpen} onClose={() => setCitationOpen(false)} maxWidth="sm" fullWidth><DialogTitle>Generated citation</DialogTitle><DialogContent dividers><p className="whitespace-pre-wrap text-sm leading-relaxed text-[#4B5563]">{selected ? `${authors(selected)} (${selected.publicationYear ?? 'n.d.'}). ${selected.title}. ${venue(selected)}.${selected.doi ? ` https://doi.org/${selected.doi}` : ''}` : ''}</p></DialogContent><DialogActions><Button onClick={() => { if (selected) navigator.clipboard?.writeText(`${authors(selected)} (${selected.publicationYear ?? 'n.d.'}). ${selected.title}. ${venue(selected)}.`); setCitationOpen(false); setNotice('Citation copied to clipboard.'); }} startIcon={<Quote className="h-4 w-4" />} sx={{ color: '#D5644E', textTransform: 'none' }}>Copy citation</Button><Button onClick={() => setCitationOpen(false)} sx={{ color: '#202B3C', textTransform: 'none' }}>Close</Button></DialogActions></Dialog>
      <Snackbar open={Boolean(notice)} autoHideDuration={3000} onClose={() => setNotice('')} message={notice} />
    </div>
  );
}
