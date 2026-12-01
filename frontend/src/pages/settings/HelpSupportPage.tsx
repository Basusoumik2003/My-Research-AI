import { useState } from 'react';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  TextField,
} from '@mui/material';
import { ChevronDown, Send } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

const FAQS = [
  {
    q: 'How are my projects and library entries saved in Phase 1?',
    a: 'All projects, notes, preferences, and uploaded document metadata are persisted in your browser localStorage so changes remain after refreshing the page. Actual PDF binary files stay in temporary browser memory during your active session.',
  },
  {
    q: 'Can I link one research paper to multiple projects?',
    a: 'Yes. Open My Library, select the Add to Project action on any manuscript, and check as many personal research projects as you need.',
  },
  {
    q: 'What happens if a document shows a Failed processing status?',
    a: 'In My Library or inside the Upload queue, click the Retry icon to re-run the simulated extraction pipeline and move the paper to Processing completed.',
  },
  {
    q: 'Is my workspace private to me?',
    a: 'Yes. My Research Phase 1 is designed exclusively as a private, individual workspace for students, PhD scholars, professors, and independent researchers.',
  },
];

export function HelpSupportPage() {
  const { showToast } = useToast();
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!subject.trim() || !message.trim()) {
      showToast('Please enter both a subject and message.', 'warning');
      return;
    }
    setSubject('');
    setMessage('');
    showToast('Support note recorded. We will follow up via email.');
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="font-editorial text-3xl font-semibold text-[#202B3C]">
          Help &amp; Support
        </h2>
        <p className="mt-1 text-sm text-[#6B7280]">
          Quick answers for managing projects, organizing your library, and uploading papers.
        </p>
      </div>

      <section className="rounded-[16px] border border-[#EAE7E1] bg-white p-6">
        <h3 className="font-editorial text-xl font-semibold text-[#202B3C]">
          Frequently Asked Questions
        </h3>

        <div className="mt-4 divide-y divide-[#F0EDE7]">
          {FAQS.map((item) => (
            <Accordion
              key={item.q}
              disableGutters
              elevation={0}
              sx={{
                '&:before': { display: 'none' },
                bgcolor: 'transparent',
              }}
            >
              <AccordionSummary
                expandIcon={<ChevronDown className="h-4 w-4 text-[#6B7280]" />}
                sx={{ px: 0 }}
              >
                <span className="text-sm font-semibold text-[#202B3C]">{item.q}</span>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 0, pt: 0, pb: 2 }}>
                <p className="text-sm leading-relaxed text-[#5F6672]">{item.a}</p>
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </section>

      <section className="rounded-[16px] border border-[#EAE7E1] bg-white p-6">
        <h3 className="font-editorial text-xl font-semibold text-[#202B3C]">
          Send Feedback or Request Help
        </h3>
        <p className="mt-1 text-xs text-[#6B7280]">
          Need assistance with your workspace? Leave a note below.
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <TextField
            label="Subject"
            placeholder="e.g. Question about organizing literature notes"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            fullWidth
            size="small"
          />
          <TextField
            label="Message"
            placeholder="Describe how we can help..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            fullWidth
            multiline
            minRows={4}
            size="small"
          />
          <Button
            type="submit"
            variant="contained"
            startIcon={<Send className="h-4 w-4" />}
            sx={{ bgcolor: '#E97861', '&:hover': { bgcolor: '#D5644E' } }}
          >
            Submit Message
          </Button>
        </form>
      </section>
    </div>
  );
}
