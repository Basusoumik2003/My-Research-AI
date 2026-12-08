import { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Button, IconButton, MenuItem, Select, Snackbar, Tooltip } from '@mui/material';
import {
  Bold,
  Check,
  Code2,
  FileDown,
  FileText,
  FolderOpen,
  Heart,
  Italic,
  Link2,
  List,
  ListOrdered,
  Loader2,
  MoreVertical,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Pin,
  Plus,
  Redo2,
  Search,
  Strikethrough,
  Table2,
  Trash2,
  Underline,
  Undo2,
  X,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { useToast } from '@/context/ToastContext';
import { useWorkspace } from '@/context/WorkspaceContext';
import { createProjectNote, deleteProjectNote, listProjectNotes, updateProjectNote } from '@/api/services/projects.api';
import type { ApiNote } from '@/api/types';

type NoteTab = 'all' | 'topic' | 'tag' | 'recent' | 'favorites';
type Note = ApiNote & { topic:string; pinned:boolean; favorite:boolean };

const toNote = (note:ApiNote):Note => ({ ...note, topic:note.topic ?? '', pinned:note.isPinned, favorite:note.isFavorite });
const notePayload = (note:Note) => ({ title:note.title, content:note.content, topic:note.topic || null, tags:note.tags, isPinned:note.pinned, isFavorite:note.favorite, linkedDocumentIds:note.linkedDocumentIds, linkedPaperIds:note.linkedPaperIds });

function exec(command:string, value?:string) {
  document.execCommand(command, false, value);
}

export function ProjectNotesPage() {
  const { state } = useWorkspace();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();
  const [projectId, setProjectId] = useState(searchParams.get('projectId') ?? state.projects[0]?.id ?? '');
  const [notes, setNotes] = useState<Note[]>([]);
  const [selectedId, setSelectedId] = useState<string>();
  const [tab, setTab] = useState<NoteTab>('all');
  const [query, setQuery] = useState('');
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);
  const [tagDraft, setTagDraft] = useState('');
  const [saveState, setSaveState] = useState<'idle'|'loading'|'saving'|'saved'|'failed'>('loading');
  const [loadError, setLoadError] = useState('');
  const [dirtyNoteId, setDirtyNoteId] = useState<string>();
  const saveSequence = useRef(0);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const editorRef = useRef<HTMLDivElement>(null);

  const project = state.projects.find((item) => item.id === projectId);
  const projectDocuments = state.documents.filter((document) => document.projectIds.includes(projectId));
  const projectNotes = notes.filter((note) => note.projectId === projectId);
  const selectedNote = projectNotes.find((note) => note.id === selectedId) ?? projectNotes[0];
  const filteredNotes = useMemo(() => projectNotes.filter((note) => {
    const matchesSearch = !query.trim() || `${note.title} ${note.content} ${note.tags.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase());
    if (!matchesSearch) return false;
    if (tab === 'favorites') return note.favorite;
    if (tab === 'recent') return Date.now() - new Date(note.updatedAt).getTime() < 7 * 86400000;
    if (tab === 'topic') return Boolean(note.topic);
    if (tab === 'tag') return note.tags.length > 0;
    return true;
  }), [projectNotes, query, tab]);

  useEffect(() => {
    if (!projectId && state.projects[0]) setProjectId(state.projects[0].id);
  }, [projectId, state.projects]);

  useEffect(() => {
    if (!projectId) { setNotes([]); setSelectedId(undefined); setSaveState('idle'); return; }
    let active = true;
    setSaveState('loading');
    setLoadError('');
    setDirtyNoteId(undefined);
    listProjectNotes(projectId, { limit: 100 })
      .then(({ data }) => {
        if (!active) return;
        const loaded = (data.data?.items ?? []).map(toNote);
        setNotes(loaded);
        setSelectedId(loaded[0]?.id);
        setSaveState('saved');
      })
      .catch((error) => {
        if (!active) return;
        setNotes([]);
        setSelectedId(undefined);
        setLoadError(error?.response?.data?.message ?? 'Unable to load notes from the project service.');
        setSaveState('failed');
      });
    return () => { active = false; };
  }, [projectId]);

  useEffect(() => {
    if (!dirtyNoteId || !projectId) return;
    const note = notes.find((item) => item.id === dirtyNoteId);
    if (!note) return;
    const sequence = ++saveSequence.current;
    setSaveState('saving');
    const timer = window.setTimeout(() => {
      updateProjectNote(projectId, note.id, notePayload(note))
        .then(({ data }) => {
          if (sequence !== saveSequence.current) return;
          const saved = data.data ? toNote(data.data) : note;
          setNotes((current) => current.map((item) => item.id === note.id ? saved : item));
          setDirtyNoteId(undefined);
          setSaveState('saved');
        })
        .catch(() => {
          if (sequence === saveSequence.current) setSaveState('failed');
        });
    }, 700);
    return () => window.clearTimeout(timer);
  }, [dirtyNoteId, projectId, notes]);

  useEffect(() => {
    if (!selectedNote) {
      if (editorRef.current) editorRef.current.innerHTML = '';
      return;
    }
    if (editorRef.current && editorRef.current.innerHTML !== selectedNote.content) editorRef.current.innerHTML = selectedNote.content;
  }, [selectedNote?.id]);

  const updateNote = (updates:Partial<Note>) => {
    if (!selectedNote) return;
    setNotes((current) => current.map((note) => note.id === selectedNote.id ? { ...note, ...updates, updatedAt:new Date().toISOString() } : note));
    setDirtyNoteId(selectedNote.id);
  };

  const createNote = async () => {
    if (!projectId) { showToast('Create a project before adding notes.', 'warning'); return; }
    try {
      const { data } = await createProjectNote(projectId, { title:'Untitled note', content:'', topic:null, tags:[], isPinned:false, isFavorite:false, linkedDocumentIds:[], linkedPaperIds:[] });
      if (!data.data) throw new Error('The project service returned no note.');
      const note = toNote(data.data);
      setNotes((current) => [note, ...current]);
      setSelectedId(note.id);
      setTab('all');
      setNotice('New note created.');
      setSaveState('saved');
    } catch (error:any) {
      setNotice(error?.response?.data?.message ?? 'Unable to create note.');
      setSaveState('failed');
    }
  };

  const deleteNote = async () => {
    if (!selectedNote) return;
    try {
      await deleteProjectNote(projectId, selectedNote.id);
      setNotes((current) => current.filter((note) => note.id !== selectedNote.id));
      setSelectedId(undefined);
      setDeleteOpen(false);
      setNotice('Note deleted.');
    } catch (error:any) {
      setNotice(error?.response?.data?.message ?? 'Unable to delete note.');
    }
  };

  const handleEditorInput = () => {
    if (!editorRef.current || !selectedNote) return;
    updateNote({ content:editorRef.current.innerHTML });
  };

  const addTag = () => {
    const tag = tagDraft.trim();
    if (!tag || !selectedNote || selectedNote.tags.includes(tag)) return;
    updateNote({ tags:[...selectedNote.tags, tag] });
    setTagDraft('');
  };

  const toggleDocument = (documentId:string) => {
    if (!selectedNote) return;
    const linked = selectedNote.linkedDocumentIds.includes(documentId);
    updateNote({ linkedDocumentIds:linked ? selectedNote.linkedDocumentIds.filter((id) => id !== documentId) : [...selectedNote.linkedDocumentIds, documentId] });
  };

  const exportMarkdown = () => {
    if (!selectedNote) return;
    const text = selectedNote.content.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ');
    const blob = new Blob([`# ${selectedNote.title}\n\n${text}`], { type:'text/markdown' });
    const url = URL.createObjectURL(blob); const link = document.createElement('a'); link.href = url; link.download = `${selectedNote.title || 'research-note'}.md`; link.click(); URL.revokeObjectURL(url);
  };

  const printPdf = () => {
    if (!selectedNote) return;
    const popup = window.open('', '_blank');
    if (!popup) return;
    popup.document.write(`<html><head><title>${selectedNote.title}</title></head><body><h1>${selectedNote.title}</h1>${selectedNote.content}</body></html>`);
    popup.document.close(); popup.print();
  };

  const tabs:Array<{id:NoteTab;label:string;count?:number}> = [
    { id:'all', label:'All Notes', count:projectNotes.length },
    { id:'topic', label:'By Topic' },
    { id:'tag', label:'By Tag' },
    { id:'recent', label:'Recent' },
    { id:'favorites', label:'Favorites', count:projectNotes.filter((note) => note.favorite).length },
  ];

  return (
    <div className="flex min-h-[calc(100vh-68px)] flex-col gap-4 pb-4 [font-family:var(--font-ui)]">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[#EAE7E1] bg-white px-4 py-3 shadow-[0_5px_20px_rgba(32,43,60,0.03)]">
        <div className="flex min-w-0 items-center gap-2"><span className="flex h-9 w-9 items-center justify-center rounded-[9px] bg-[#FDF0ED] text-[#E97861]"><FileText className="h-4 w-4" /></span><p className="truncate text-sm text-[#6B7280]">Create, organize, and manage your research notes for this project.</p></div>
        <div className="flex items-center gap-2"><Select value={projectId} onChange={(event) => { setProjectId(event.target.value); setSelectedId(undefined); setSearchParams({ projectId:event.target.value }); }} displayEmpty size="small" sx={{ minWidth:190, borderRadius:'9px', fontSize:'0.75rem', '& .MuiSelect-select':{ py:1 } }}><MenuItem value="">Select project</MenuItem>{state.projects.map((item) => <MenuItem key={item.id} value={item.id}>{item.title}</MenuItem>)}</Select><Button onClick={createNote} variant="contained" startIcon={<Plus className="h-4 w-4" />} sx={{ bgcolor:'#E97861', borderRadius:'9px', textTransform:'none', fontWeight:600, boxShadow:'none', '&:hover':{ bgcolor:'#D5644E', boxShadow:'none' } }}>New Note</Button><IconButton sx={{ border:'1px solid #EAE7E1', borderRadius:'9px' }}><MoreVertical className="h-4 w-4" /></IconButton></div>
      </div>

      {loadError && <Alert severity="error" icon={<FolderOpen className="h-4 w-4" />} sx={{ borderRadius:'10px' }}>{loadError}</Alert>}

      <div className="flex gap-1 overflow-x-auto rounded-[12px] border border-[#EAE7E1] bg-white p-1"><div className="flex min-w-max gap-1">{tabs.map((item) => <button type="button" key={item.id} onClick={() => setTab(item.id)} className={`rounded-[8px] px-3 py-2 text-xs font-semibold transition ${tab === item.id ? 'bg-[#FDF0ED] text-[#D5644E]' : 'text-[#5E6672] hover:bg-[#FAF9F6]'}`}>{item.label}{item.count !== undefined && <span className="ml-1.5 text-[10px] opacity-70">({item.count})</span>}</button>)}</div></div>

      <div className="flex items-center gap-2 lg:hidden"><Button size="small" onClick={() => setLeftOpen((value) => !value)} startIcon={leftOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />} sx={{ textTransform:'none', color:'#202B3C' }}>Notes</Button><Button size="small" onClick={() => setRightOpen((value) => !value)} startIcon={rightOpen ? <PanelRightClose className="h-4 w-4" /> : <PanelRightOpen className="h-4 w-4" />} sx={{ textTransform:'none', color:'#202B3C' }}>Details</Button></div>

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[220px_minmax(0,1fr)_280px]">
        <aside className={`${leftOpen ? 'block' : 'hidden'} rounded-[14px] border border-[#EAE7E1] bg-white p-3 shadow-[0_5px_20px_rgba(32,43,60,0.03)] lg:block`}><div className="relative"><Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7C8594]" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search notes..." className="h-9 w-full rounded-[8px] border border-[#E5E7EB] bg-[#FAF9F6] pl-8 text-xs outline-none focus:border-[#E97861]" /></div><div className="mt-5 space-y-5"><NoteGroup label="Pinned" notes={filteredNotes.filter((note) => note.pinned)} selectedId={selectedNote?.id} onSelect={setSelectedId} /><NoteGroup label="Recent" notes={filteredNotes.filter((note) => !note.pinned).slice(0,5)} selectedId={selectedNote?.id} onSelect={setSelectedId} /><div><p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7C8594]">Topics</p>{Array.from(new Set(projectNotes.map((note) => note.topic).filter(Boolean))).map((topic) => <button type="button" key={topic} onClick={() => setQuery(topic)} className="flex w-full items-center justify-between rounded-[8px] px-2 py-2 text-left text-xs text-[#4B5563] hover:bg-[#FAF9F6]"><span className="flex items-center gap-2"><FolderOpen className="h-3.5 w-3.5 text-[#E97861]" />{topic}</span><span className="rounded-full bg-[#F0F3F7] px-2 py-0.5 text-[10px]">{projectNotes.filter((note) => note.topic === topic).length}</span></button>)}{projectNotes.every((note) => !note.topic) && <p className="text-xs text-[#9CA3AF]">Topics appear as you add them.</p>}</div></div></aside>

        <main className="flex min-h-[580px] min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#EAE7E1] bg-white shadow-[0_5px_20px_rgba(32,43,60,0.03)]">{selectedNote ? <><div className="border-b border-[#EAE7E1] p-4 sm:p-5"><div className="flex items-start justify-between gap-3"><input value={selectedNote.title} onChange={(event) => updateNote({ title:event.target.value })} className="min-w-0 flex-1 bg-transparent text-lg font-semibold text-[#202B3C] outline-none" aria-label="Note title" /><div className="flex shrink-0 items-center gap-1"><Tooltip title={selectedNote.favorite ? 'Remove favorite' : 'Add favorite'}><IconButton size="small" onClick={() => updateNote({ favorite:!selectedNote.favorite })}><Heart className={`h-4 w-4 ${selectedNote.favorite ? 'fill-[#E97861] text-[#E97861]' : 'text-[#6B7280]'}`} /></IconButton></Tooltip><Tooltip title={selectedNote.pinned ? 'Unpin note' : 'Pin note'}><IconButton size="small" onClick={() => updateNote({ pinned:!selectedNote.pinned })}><Pin className={`h-4 w-4 ${selectedNote.pinned ? 'fill-[#E97861] text-[#E97861]' : 'text-[#6B7280]'}`} /></IconButton></Tooltip><IconButton size="small" onClick={() => setDeleteOpen(true)}><Trash2 className="h-4 w-4 text-[#6B7280]" /></IconButton></div></div><div className="mt-3 flex flex-wrap items-center gap-2"><span className="rounded-full bg-[#FDF0ED] px-2.5 py-1 text-[10px] font-semibold text-[#D5644E]">{selectedNote.topic || 'No topic'}</span>{selectedNote.tags.map((tag) => <span key={tag} className="rounded-full bg-[#F0F3F7] px-2.5 py-1 text-[10px] font-medium text-[#4B5563]">{tag}</span>)}<input value={tagDraft} onChange={(event) => setTagDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') { event.preventDefault(); addTag(); } }} placeholder="Add tag" className="w-20 border-b border-dashed border-[#D9D4CB] bg-transparent px-1 py-1 text-[10px] outline-none focus:border-[#E97861]" /><button type="button" onClick={addTag} className="text-[10px] font-semibold text-[#E97861]">+ Add Tag</button></div><input value={selectedNote.topic} onChange={(event) => updateNote({ topic:event.target.value })} placeholder="Topic (optional)" className="mt-3 w-full max-w-xs border-b border-[#EAE7E1] bg-transparent py-1 text-xs text-[#5E6672] outline-none focus:border-[#E97861]" /></div><div className="flex flex-wrap items-center gap-1 border-b border-[#EAE7E1] px-3 py-2">{[['bold',Bold],['italic',Italic],['underline',Underline],['strikeThrough',Strikethrough],['insertUnorderedList',List],['insertOrderedList',ListOrdered],['formatBlock',Code2],['undo',Undo2],['redo',Redo2]].map(([command, Icon]) => <Tooltip key={String(command)} title={String(command)}><IconButton size="small" onMouseDown={(event) => event.preventDefault()} onClick={() => exec(String(command), command === 'formatBlock' ? 'pre' : undefined)}><Icon className="h-4 w-4 text-[#4B5563]" /></IconButton></Tooltip>)}<span className="mx-1 h-5 w-px bg-[#EAE7E1]" /><Tooltip title="Insert link"><IconButton size="small" onClick={() => { const url = window.prompt('Enter URL'); if (url) exec('createLink', url); }}><Link2 className="h-4 w-4 text-[#4B5563]" /></IconButton></Tooltip><Tooltip title="Insert table"><IconButton size="small" onClick={() => exec('insertHTML', '<table><tbody><tr><td>Cell</td><td>Cell</td></tr></tbody></table>')}><Table2 className="h-4 w-4 text-[#4B5563]" /></IconButton></Tooltip></div><div ref={editorRef} contentEditable suppressContentEditableWarning onInput={handleEditorInput} data-placeholder="Start writing your research note..." className="min-h-[330px] flex-1 overflow-y-auto px-5 py-5 text-sm leading-7 text-[#202B3C] outline-none empty:before:text-[#9CA3AF] empty:before:content-[attr(data-placeholder)]" /><div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE7E1] px-4 py-3 text-[11px] text-[#7C8594]"><span className="flex items-center gap-1.5">{saveState === 'saving' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : saveState === 'failed' ? <X className="h-3.5 w-3.5 text-red-500" /> : <Check className="h-3.5 w-3.5 text-[#A96A16]" />} {saveState === 'loading' ? 'Loading notes…' : saveState === 'saving' ? 'Saving…' : saveState === 'failed' ? 'Save failed' : 'Saved to project'}</span><span>{selectedNote.content.replace(/<[^>]+>/g, ' ').trim().split(/\s+/).filter(Boolean).length} words</span></div></> : <div className="flex flex-1 flex-col items-center justify-center px-6 text-center"><FileText className="h-8 w-8 text-[#D9D4CB]" /><h2 className="mt-3 text-base font-semibold text-[#202B3C]">No note selected</h2><p className="mt-1 text-sm text-[#7C8594]">Create a note to start capturing your research.</p><Button onClick={createNote} variant="contained" startIcon={<Plus className="h-4 w-4" />} sx={{ mt:2, bgcolor:'#E97861', textTransform:'none', boxShadow:'none', '&:hover':{ bgcolor:'#D5644E', boxShadow:'none' } }}>New Note</Button></div>}</main>

        <aside className={`${rightOpen ? 'block' : 'hidden'} space-y-4 lg:block`}>{selectedNote ? <><section className="rounded-[14px] border border-[#EAE7E1] bg-white p-4 shadow-[0_5px_20px_rgba(32,43,60,0.03)]"><div className="flex items-center justify-between"><h2 className="text-sm font-semibold text-[#202B3C]">Note Details</h2><MoreVertical className="h-4 w-4 text-[#7C8594]" /></div><dl className="mt-4 space-y-3 text-xs"><div className="flex justify-between gap-3"><dt className="text-[#7C8594]">Created</dt><dd className="text-right font-medium text-[#202B3C]">{new Date(selectedNote.createdAt).toLocaleString()}</dd></div><div className="flex justify-between gap-3"><dt className="text-[#7C8594]">Updated</dt><dd className="text-right font-medium text-[#202B3C]">{new Date(selectedNote.updatedAt).toLocaleString()}</dd></div><div className="flex justify-between gap-3"><dt className="text-[#7C8594]">Author</dt><dd className="text-right font-medium text-[#202B3C]">{state.user.fullName || 'Current researcher'}</dd></div><div className="flex justify-between gap-3"><dt className="text-[#7C8594]">Project</dt><dd className="max-w-[150px] truncate text-right font-medium text-[#D5644E]">{project?.title ?? 'None'}</dd></div></dl></section><section className="rounded-[14px] border border-[#EAE7E1] bg-white p-4 shadow-[0_5px_20px_rgba(32,43,60,0.03)]"><h2 className="text-sm font-semibold text-[#202B3C]">Linked Documents</h2>{projectDocuments.length === 0 ? <p className="mt-3 text-xs leading-relaxed text-[#7C8594]">No documents linked to this project.</p> : <div className="mt-3 space-y-2">{projectDocuments.map((document) => <label key={document.id} className="flex cursor-pointer items-center gap-2 rounded-[8px] border border-[#EAE7E1] p-2"><input type="checkbox" checked={selectedNote.linkedDocumentIds.includes(document.id)} onChange={() => toggleDocument(document.id)} className="h-3.5 w-3.5 accent-[#E97861]" /><FileText className="h-3.5 w-3.5 shrink-0 text-[#E97861]" /><span className="truncate text-[11px] text-[#202B3C]">{document.title}</span></label>)}</div>}</section><section className="rounded-[14px] border border-[#EAE7E1] bg-white p-4 shadow-[0_5px_20px_rgba(32,43,60,0.03)]"><h2 className="text-sm font-semibold text-[#202B3C]">Quick Actions</h2><div className="mt-3 grid grid-cols-2 gap-2"><Button size="small" onClick={exportMarkdown} startIcon={<FileDown className="h-3.5 w-3.5" />} sx={{ border:'1px solid #EAE7E1', color:'#202B3C', textTransform:'none', fontSize:'0.7rem' }}>Export MD</Button><Button size="small" onClick={printPdf} startIcon={<FileText className="h-3.5 w-3.5" />} sx={{ border:'1px solid #EAE7E1', color:'#202B3C', textTransform:'none', fontSize:'0.7rem' }}>Print / PDF</Button></div></section></> : null}</aside>
      </div>

      <ConfirmDialog open={deleteOpen} title="Delete note?" description={selectedNote ? `Remove “${selectedNote.title}” from this session?` : ''} confirmLabel="Delete Note" onConfirm={deleteNote} onClose={() => setDeleteOpen(false)} />
      <Snackbar open={Boolean(notice)} autoHideDuration={3000} onClose={() => setNotice('')} message={notice} />
    </div>
  );
}

function NoteGroup({ label, notes, selectedId, onSelect }:{ label:string; notes:Note[]; selectedId?:string; onSelect:(id:string)=>void }) {
  return <div><p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7C8594]">{label}</p>{notes.length === 0 ? <p className="px-2 text-xs text-[#9CA3AF]">No notes yet.</p> : <div className="space-y-1.5">{notes.map((note) => <button type="button" key={note.id} onClick={() => onSelect(note.id)} className={`flex w-full items-start gap-2 rounded-[9px] px-2.5 py-2.5 text-left transition ${selectedId === note.id ? 'bg-[#FDF0ED]' : 'hover:bg-[#FAF9F6]'}`}><FileText className={`mt-0.5 h-4 w-4 shrink-0 ${selectedId === note.id ? 'text-[#E97861]' : 'text-[#7C8594]'}`} /><span className="min-w-0"><span className="block truncate text-xs font-semibold text-[#202B3C]">{note.title}</span><span className="mt-1 block text-[10px] text-[#7C8594]">Updated {new Date(note.updatedAt).toLocaleDateString()}</span></span>{note.pinned && <Pin className="ml-auto h-3 w-3 shrink-0 text-[#E97861]" />}</button>)}</div>}</div>;
}
