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
  Tooltip,
} from '@mui/material';
import {
  Bot,
  Check,
  ChevronDown,
  Copy,
  FileText,
  FolderKanban,
  Link2,
  Loader2,
  Menu,
  MessageSquare,
  MoreVertical,
  Paperclip,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
  Plus,
  RefreshCw,
  Search,
  Send,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  X,
} from 'lucide-react';
import { askResearch, createConversation, listConversations, sendFeedback, type ResearchAnswer, type ResearchCitation, type ResearchConversation } from '@/api/services/research-ai.api';
import { useToast } from '@/context/ToastContext';
import { useWorkspace } from '@/context/WorkspaceContext';

type AssistantMode = 'GENERAL' | 'PROJECT' | 'DOCUMENT' | 'COMPARATIVE';
type Message = { id:string; role:'user'|'assistant'; content:string; citations?:ResearchCitation[]; prompt?:string; status?:'complete'|'failed' };

const modes: Array<{ value:AssistantMode; label:string; description:string }> = [
  { value: 'GENERAL', label: 'Ask My Research', description: 'Search across your authorized research context.' },
  { value: 'PROJECT', label: 'Project Research Assistant', description: 'Focus on one research project.' },
  { value: 'DOCUMENT', label: 'Document Assistant', description: 'Ask about one selected document.' },
  { value: 'COMPARATIVE', label: 'Comparative Research Analysis', description: 'Compare evidence across your selected context.' },
];

const suggestions = [
  'Summarize the main findings in my selected documents.',
  'What are the key limitations reported across this research?',
  'Compare the methodologies used in these documents.',
];

const formatDate = (value:string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toLocaleString([], { month:'short', day:'numeric', hour:'numeric', minute:'2-digit' });
};

function renderAnswer(text:string) {
  return text.split('\n').map((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={index} className="h-2" />;
    if (/^#{1,3}\s/.test(trimmed)) return <h4 key={index} className="mt-3 text-sm font-semibold text-[#202B3C]">{trimmed.replace(/^#{1,3}\s/, '')}</h4>;
    if (/^[-*]\s/.test(trimmed)) return <div key={index} className="flex gap-2"><span className="text-[#E97861]">•</span><span>{trimmed.replace(/^[-*]\s/, '')}</span></div>;
    if (/^\d+[.)]\s/.test(trimmed)) return <div key={index} className="flex gap-2"><span className="font-semibold text-[#D5644E]">{trimmed.match(/^\d+[.)]/)?.[0]}</span><span>{trimmed.replace(/^\d+[.)]\s/, '')}</span></div>;
    return <p key={index}>{trimmed}</p>;
  });
}

export function AiResearchCopilotPage() {
  const { state } = useWorkspace();
  const { showToast } = useToast();
  const [mode, setMode] = useState<AssistantMode>('GENERAL');
  const [projectId, setProjectId] = useState('');
  const [documentIds, setDocumentIds] = useState<string[]>([]);
  const [conversations, setConversations] = useState<ResearchConversation[]>([]);
  const [conversationId, setConversationId] = useState<string>();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [conversationSearch, setConversationSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversationLoading, setConversationLoading] = useState(true);
  const [error, setError] = useState('');
  const [lastQuestion, setLastQuestion] = useState('');
  const [leftOpen, setLeftOpen] = useState(true);
  const [rightOpen, setRightOpen] = useState(true);
  const [source, setSource] = useState<ResearchCitation | null>(null);
  const [notice, setNotice] = useState('');

  const selectedProject = state.projects.find((project) => project.id === projectId);
  const selectedDocuments = state.documents.filter((document) => documentIds.includes(document.id));
  const currentMode = modes.find((item) => item.value === mode) ?? modes[0];
  const filteredConversations = conversations.filter((conversation) => conversation.title.toLowerCase().includes(conversationSearch.toLowerCase()));
  const latestSources = [...messages].reverse().find((message) => message.role === 'assistant' && message.citations?.length)?.citations ?? [];

  useEffect(() => {
    listConversations()
      .then((response) => {
        const data = (response.data as { data?: ResearchConversation[] }).data ?? [];
        setConversations(data);
      })
      .catch(() => setError('Conversation history could not be loaded.'))
      .finally(() => setConversationLoading(false));
  }, []);

  const documentsForProject = useMemo(() => projectId ? state.documents.filter((document) => document.projectIds.includes(projectId)) : state.documents, [projectId, state.documents]);

  const startNewChat = async () => {
    setMessages([]);
    setConversationId(undefined);
    try {
      const response = await createConversation({ title: 'New research conversation', projectId: projectId || undefined, conversationType: mode });
      const conversation = (response.data as { data?: ResearchConversation }).data;
      if (conversation) {
        setConversationId(conversation.id);
        setConversations((current) => [conversation, ...current]);
      }
    } catch {
      setError('A new conversation could not be created. You can still retry your question.');
    }
  };

  const sendQuestion = async (question = input) => {
    const cleanQuestion = question.trim();
    if (!cleanQuestion || loading) return;
    if (mode === 'PROJECT' && !projectId) {
      setError('Select a project before using Project Research Assistant.');
      return;
    }
    setInput('');
    setLastQuestion(cleanQuestion);
    setError('');
    setMessages((current) => [...current, { id: `user-${Date.now()}`, role: 'user', content: cleanQuestion, prompt: cleanQuestion }]);
    setLoading(true);
    try {
      const response = await askResearch({ question: cleanQuestion, conversationId, projectId: projectId || undefined, documentId: documentIds.length === 1 ? documentIds[0] : undefined });
      const answer = (response.data as { data?: ResearchAnswer }).data;
      if (!answer) throw new Error('Empty research answer');
      setConversationId(answer.conversationId);
      setMessages((current) => [...current, { id: answer.messageId, role: 'assistant', content: answer.answer, citations: answer.citations, status: 'complete' }]);
      setConversations((current) => current.map((conversation) => conversation.id === answer.conversationId ? { ...conversation, title: conversation.title === 'New research conversation' ? cleanQuestion.slice(0, 80) : conversation.title, updatedAt: new Date().toISOString() } : conversation));
    } catch {
      setMessages((current) => [...current, { id: `error-${Date.now()}`, role: 'assistant', content: 'The research assistant could not complete this request. Check the Research AI Service and try again.', status: 'failed' }]);
      setError('Research AI request failed.');
    } finally {
      setLoading(false);
    }
  };

  const selectConversation = (conversation:ResearchConversation) => {
    setConversationId(conversation.id);
    setMessages([]);
    setNotice('Conversation selected. Message history loading requires a conversation-messages endpoint from the Research AI Service.');
  };

  const toggleDocument = (documentId:string) => setDocumentIds((current) => current.includes(documentId) ? current.filter((id) => id !== documentId) : [...current, documentId]);

  const copyAnswer = async (content:string) => {
    await navigator.clipboard?.writeText(content);
    setNotice('Response copied to clipboard.');
  };

  const sendRating = async (messageId:string, rating:'POSITIVE'|'NEGATIVE') => {
    try { await sendFeedback(messageId, { rating }); setNotice('Thank you for the feedback.'); } catch { setError('Feedback could not be saved.'); }
  };

  const sourceTitle = (citation:ResearchCitation) => state.documents.find((document) => document.id === citation.documentId)?.title ?? 'Source document';

  return (
    <div className="flex min-h-[calc(100vh-68px)] flex-col gap-4 pb-4 [font-family:var(--font-ui)]">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[#EAE7E1] bg-white px-4 py-3 shadow-[0_5px_20px_rgba(32,43,60,0.03)]">
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 text-xs font-semibold text-[#202B3C]">Assistant mode<Select value={mode} onChange={(event) => setMode(event.target.value as AssistantMode)} size="small" sx={{ minWidth: 180, borderRadius:'8px', fontSize:'0.75rem', '& .MuiSelect-select': { py: 1 } }}>{modes.map((item) => <MenuItem key={item.value} value={item.value}>{item.label}</MenuItem>)}</Select></label>
          <label className="flex items-center gap-2 text-xs font-semibold text-[#202B3C]">Project<Select value={projectId} onChange={(event) => { setProjectId(event.target.value); setDocumentIds([]); }} displayEmpty size="small" sx={{ minWidth: 180, borderRadius:'8px', fontSize:'0.75rem', '& .MuiSelect-select': { py: 1 } }}><MenuItem value="">All research context</MenuItem>{state.projects.map((project) => <MenuItem key={project.id} value={project.id}>{project.title}</MenuItem>)}</Select></label>
          <label className="flex items-center gap-2 text-xs font-semibold text-[#202B3C]">Documents<Select multiple value={documentIds} onChange={(event) => setDocumentIds(typeof event.target.value === 'string' ? event.target.value.split(',') : event.target.value as string[])} displayEmpty size="small" renderValue={(selected) => `${selected.length} selected`} sx={{ minWidth: 150, borderRadius:'8px', fontSize:'0.75rem', '& .MuiSelect-select': { py: 1 } }}>{documentsForProject.map((document) => <MenuItem key={document.id} value={document.id}>{document.title}</MenuItem>)}</Select></label>
        </div>
        <div className="flex items-center gap-2"><Button onClick={() => void startNewChat()} variant="contained" startIcon={<Plus className="h-4 w-4" />} sx={{ bgcolor:'#E97861', borderRadius:'9px', textTransform:'none', fontWeight:600, boxShadow:'none', '&:hover':{ bgcolor:'#D5644E', boxShadow:'none' } }}>New Chat</Button><Tooltip title="More actions"><IconButton sx={{ border:'1px solid #EAE7E1', borderRadius:'9px' }}><MoreVertical className="h-4 w-4" /></IconButton></Tooltip></div>
      </div>

      {error && <Alert severity="error" onClose={() => setError('')} sx={{ borderRadius:'10px' }}>{error}</Alert>}

      <div className="flex items-center gap-2 lg:hidden"><Button size="small" onClick={() => setLeftOpen((value) => !value)} startIcon={leftOpen ? <PanelLeftClose className="h-4 w-4" /> : <PanelLeftOpen className="h-4 w-4" />} sx={{ textTransform:'none', color:'#202B3C' }}>Conversations</Button><Button size="small" onClick={() => setRightOpen((value) => !value)} startIcon={rightOpen ? <PanelRightClose className="h-4 w-4" /> : <PanelRightOpen className="h-4 w-4" />} sx={{ textTransform:'none', color:'#202B3C' }}>Context</Button></div>

      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[218px_minmax(0,1fr)_310px]">
        <aside className={`${leftOpen ? 'block' : 'hidden'} rounded-[14px] border border-[#EAE7E1] bg-white p-3 shadow-[0_5px_20px_rgba(32,43,60,0.03)] lg:block`}><div className="flex items-center justify-between px-1"><h2 className="flex items-center gap-2 text-sm font-semibold text-[#202B3C]"><MessageSquare className="h-4 w-4 text-[#E97861]" /> Conversations</h2><IconButton size="small" onClick={() => void startNewChat()} aria-label="New conversation"><Plus className="h-4 w-4 text-[#E97861]" /></IconButton></div><div className="relative mt-3"><Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7C8594]" /><input value={conversationSearch} onChange={(event) => setConversationSearch(event.target.value)} placeholder="Search conversations" className="h-8 w-full rounded-[8px] border border-[#E5E7EB] bg-[#FAF9F6] pl-8 pr-2 text-[11px] outline-none focus:border-[#E97861]" /></div><div className="mt-4 space-y-4">{conversationLoading ? <Loader2 className="mx-auto h-4 w-4 animate-spin text-[#E97861]" /> : filteredConversations.length === 0 ? <p className="px-1 text-xs leading-relaxed text-[#7C8594]">No conversations yet. Start a new research question.</p> : <div className="space-y-1.5">{filteredConversations.map((conversation) => <button type="button" key={conversation.id} onClick={() => selectConversation(conversation)} className={`group w-full rounded-[9px] px-2.5 py-2 text-left transition ${conversation.id === conversationId ? 'bg-[#FDF0ED]' : 'hover:bg-[#FAF9F6]'}`}><p className="truncate text-xs font-semibold text-[#202B3C]">{conversation.title}</p><p className="mt-1 text-[10px] text-[#7C8594]">{formatDate(conversation.updatedAt)}</p></button>)}</div>}</div></aside>

        <main className="flex min-h-[560px] min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#EAE7E1] bg-white shadow-[0_5px_20px_rgba(32,43,60,0.03)]"><div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">{messages.length === 0 ? <div className="flex min-h-[420px] flex-col items-center justify-center px-4 text-center"><span className="flex h-14 w-14 items-center justify-center rounded-[14px] bg-[#FDF0ED] text-[#E97861]"><Bot className="h-7 w-7" /></span><h1 className="mt-4 text-xl font-semibold text-[#202B3C]">What would you like to research?</h1><p className="mt-2 max-w-md text-sm leading-relaxed text-[#6B7280]">Ask a question about your selected project or documents. Answers are generated from retrieved evidence when available.</p><div className="mt-6 grid max-w-2xl gap-2 sm:grid-cols-3">{suggestions.map((suggestion) => <button type="button" key={suggestion} onClick={() => void sendQuestion(suggestion)} className="rounded-[10px] border border-[#EAE7E1] px-3 py-3 text-left text-xs leading-relaxed text-[#4B5563] transition hover:border-[#E97861] hover:bg-[#FFF9F6]">{suggestion}</button>)}</div></div> : messages.map((message) => <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} key={message.id} className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[88%] rounded-[12px] px-4 py-3 text-sm leading-relaxed ${message.role === 'user' ? 'bg-[#FDF0ED] text-[#202B3C]' : 'border border-[#EAE7E1] bg-white text-[#374151]'}`}><div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#7C8594]">{message.role === 'user' ? 'You' : <><Sparkles className="h-3.5 w-3.5 text-[#E97861]" /> My Research Copilot</>}</div><div className="space-y-1.5">{renderAnswer(message.content)}</div>{message.role === 'assistant' && <><div className="mt-4 flex items-center gap-1 border-t border-[#F0EDE7] pt-3"><Tooltip title="Copy response"><IconButton size="small" onClick={() => void copyAnswer(message.content)}><Copy className="h-3.5 w-3.5 text-[#6B7280]" /></IconButton></Tooltip><Tooltip title="Helpful"><IconButton size="small" onClick={() => void sendRating(message.id, 'POSITIVE')}><ThumbsUp className="h-3.5 w-3.5 text-[#6B7280]" /></IconButton></Tooltip><Tooltip title="Not helpful"><IconButton size="small" onClick={() => void sendRating(message.id, 'NEGATIVE')}><ThumbsDown className="h-3.5 w-3.5 text-[#6B7280]" /></IconButton></Tooltip><Tooltip title="Regenerate"><IconButton size="small" disabled={loading || !lastQuestion} onClick={() => void sendQuestion(lastQuestion)}><RefreshCw className="h-3.5 w-3.5 text-[#6B7280]" /></IconButton></Tooltip></div>{message.citations && message.citations.length > 0 && <div className="mt-3 rounded-[10px] bg-[#FAF9F6] p-3"><p className="mb-2 text-[11px] font-semibold text-[#202B3C]">Sources ({message.citations.length})</p><div className="space-y-1.5">{message.citations.map((citation) => <button type="button" key={`${message.id}-${citation.citationIndex}`} onClick={() => setSource(citation)} className="flex w-full items-center justify-between gap-2 rounded-[8px] border border-[#EAE7E1] bg-white px-2.5 py-2 text-left hover:border-[#E97861]"><span className="flex min-w-0 items-center gap-2"><FileText className="h-3.5 w-3.5 shrink-0 text-[#E97861]" /><span className="truncate text-[11px] text-[#202B3C]">[{citation.citationIndex}] {sourceTitle(citation)}</span></span><span className="shrink-0 text-[10px] text-[#7C8594]">{citation.pageStart ? `p. ${citation.pageStart}${citation.pageEnd ? `–${citation.pageEnd}` : ''}` : 'Open'}</span></button>)}</div></div>}</>}</div></motion.div>)}{loading && <div className="flex items-center gap-2 text-xs text-[#7C8594]"><Loader2 className="h-4 w-4 animate-spin text-[#E97861]" /> Researching selected evidence…</div>}</div><div className="border-t border-[#EAE7E1] p-3 sm:p-4"><div className="flex items-end gap-2 rounded-[11px] border border-[#D9D4CB] bg-white p-2 focus-within:border-[#E97861]"><IconButton size="small" aria-label="Attach context" disabled><Paperclip className="h-5 w-5 text-[#7C8594]" /></IconButton><textarea value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); void sendQuestion(); } }} placeholder="Ask a follow-up question…" rows={2} className="max-h-32 min-h-[44px] flex-1 resize-none bg-transparent px-1 py-2 text-sm text-[#202B3C] outline-none placeholder:text-[#9CA3AF]" /><Button onClick={() => void sendQuestion()} disabled={!input.trim() || loading} sx={{ minWidth:42, width:42, height:42, borderRadius:'9px', minHeight:42, bgcolor:'#E97861', color:'white', '&:hover':{ bgcolor:'#D5644E' } }} aria-label="Send question"><Send className="h-4 w-4" /></Button></div><div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#7C8594]"><span>Enter to send · Shift + Enter for a new line</span><span className="flex items-center gap-1"><Link2 className="h-3 w-3" /> {selectedProject ? selectedProject.title : 'All workspace context'} · {selectedDocuments.length} documents</span></div></div></main>

        <aside className={`${rightOpen ? 'block' : 'hidden'} space-y-4 lg:block`}><section className="rounded-[14px] border border-[#EAE7E1] bg-white p-4 shadow-[0_5px_20px_rgba(32,43,60,0.03)]"><div className="flex items-center justify-between"><h2 className="text-sm font-semibold text-[#202B3C]">Context &amp; Scope</h2><button type="button" onClick={() => { setProjectId(''); setDocumentIds([]); }} className="text-xs font-semibold text-[#E97861]">Clear</button></div><div className="mt-4 space-y-3 text-xs text-[#4B5563]"><p className="flex gap-2"><Bot className="h-4 w-4 shrink-0 text-[#E97861]" /><span><strong className="font-semibold text-[#202B3C]">Mode:</strong> {currentMode.label}</span></p><p className="flex gap-2"><FolderKanban className="h-4 w-4 shrink-0 text-[#6B7280]" /><span><strong className="font-semibold text-[#202B3C]">Project:</strong> {selectedProject?.title ?? 'All research context'}</span></p><p className="flex gap-2"><FileText className="h-4 w-4 shrink-0 text-[#6B7280]" /><span><strong className="font-semibold text-[#202B3C]">Documents:</strong> {selectedDocuments.length} selected</span></p></div></section><section className="rounded-[14px] border border-[#EAE7E1] bg-white p-4 shadow-[0_5px_20px_rgba(32,43,60,0.03)]"><h2 className="text-sm font-semibold text-[#202B3C]">Sources &amp; Citations ({latestSources.length})</h2>{latestSources.length === 0 ? <p className="mt-3 text-xs leading-relaxed text-[#7C8594]">Cited documents will appear here after the assistant retrieves evidence.</p> : <div className="mt-3 space-y-2">{latestSources.map((citation) => <button type="button" key={`side-${citation.citationIndex}`} onClick={() => setSource(citation)} className="flex w-full items-center gap-2 rounded-[9px] border border-[#EAE7E1] p-2 text-left hover:border-[#E97861]"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[#FDF0ED] text-[10px] font-semibold text-[#D5644E]">[{citation.citationIndex}]</span><span className="min-w-0"><span className="block truncate text-[11px] font-semibold text-[#202B3C]">{sourceTitle(citation)}</span><span className="text-[10px] text-[#7C8594]">{citation.pageStart ? `Page ${citation.pageStart}` : 'Source detail'}</span></span></button>)}</div>}</section><section className="rounded-[14px] border border-[#EAE7E1] bg-white p-4 shadow-[0_5px_20px_rgba(32,43,60,0.03)]"><h2 className="text-sm font-semibold text-[#202B3C]">Conversation information</h2><dl className="mt-3 space-y-2 text-xs"><div className="flex justify-between gap-3"><dt className="text-[#7C8594]">Title</dt><dd className="max-w-[170px] truncate text-right font-medium text-[#202B3C]">{conversations.find((conversation) => conversation.id === conversationId)?.title ?? 'New conversation'}</dd></div><div className="flex justify-between gap-3"><dt className="text-[#7C8594]">Last updated</dt><dd className="text-right font-medium text-[#202B3C]">{conversationId ? formatDate(conversations.find((conversation) => conversation.id === conversationId)?.updatedAt ?? '') : 'Not started'}</dd></div><div className="flex justify-between gap-3"><dt className="text-[#7C8594]">Project</dt><dd className="max-w-[170px] truncate text-right font-medium text-[#202B3C]">{selectedProject?.title ?? 'None'}</dd></div></dl></section></aside>
      </div>

      <Dialog open={Boolean(source)} onClose={() => setSource(null)} maxWidth="sm" fullWidth><DialogTitle>Source detail</DialogTitle><DialogContent dividers>{source && <div className="space-y-3 text-sm text-[#4B5563]"><p className="font-semibold text-[#202B3C]">{sourceTitle(source)}</p><p>Evidence citation [{source.citationIndex}]</p><p>{source.pageStart ? `Page ${source.pageStart}${source.pageEnd ? `–${source.pageEnd}` : ''}` : 'Page information unavailable'}</p>{source.sectionTitle && <p>Section: {source.sectionTitle}</p>}<p className="rounded-[9px] bg-[#FAF9F6] p-3 text-xs">The Research AI Service returned this citation from the selected retrieval context. The full quoted passage is not exposed by the current API response.</p></div>}</DialogContent><DialogActions><Button onClick={() => setSource(null)} sx={{ color:'#202B3C', textTransform:'none' }}>Close</Button></DialogActions></Dialog>
      <Snackbar open={Boolean(notice)} autoHideDuration={3000} onClose={() => setNotice('')} message={notice} />
    </div>
  );
}
