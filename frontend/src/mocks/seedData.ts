import type { WorkspaceStateSnapshot } from '@/types/workspace';

const now = Date.now();
const hoursAgo = (hours: number) => new Date(now - hours * 3600 * 1000).toISOString();
const daysAgo = (days: number) => new Date(now - days * 24 * 3600 * 1000).toISOString();

export const RESEARCH_DOMAINS = [
  'Artificial Intelligence & NLP',
  'Biomedical Informatics',
  'Computational Neuroscience',
  'Climate & Environmental Science',
  'Robotics & Autonomous Systems',
  'Applied Economics & Policy',
  'Sustainable Agriculture',
  'Materials Science & Engineering',
  'Human-Computer Interaction',
  'Public Health & Epidemiology',
] as const;

export function createInitialWorkspaceState(): WorkspaceStateSnapshot {
  return {
    isAuthenticated: false,
    user: {
      id: 'usr_soumik_01',
      fullName: 'Soumik Basu',
      email: 'soumik.basu@researchmail.org',
      researcherType: 'PhD Scholar',
      academicDomain: 'Artificial Intelligence & NLP',
      researchInterests: [
        'Retrieval-Augmented Generation',
        'Clinical Explainability',
        'Long-Context Evaluation',
        'Systematic Literature Synthesis',
      ],
      bio: 'Doctoral researcher studying verifiable retrieval architectures and citation faithfulness in domain-specific scientific synthesis.',
      joinedAt: daysAgo(120),
    },
    projects: [
      {
        id: 'proj_clinical_rag',
        title: 'Citation Faithfulness in Clinical Vision-Language Retrieval',
        description:
          'Evaluating attribution calibration and retrieval grounding across radiology and pathology benchmarks under cross-hospital distribution shift.',
        researchDomain: 'Biomedical Informatics',
        objectives:
          'Establish a reproducible benchmark comparing hybrid dense-sparse retrieval against pure semantic pipelines on multi-center clinical diagnostic reports.',
        researchQuestions: [
          'How does cross-hospital acquisition protocol shift degrade attribution faithfulness in vision-language models?',
          'Which retrieval reranking strategies minimize unsupported clinical claims without lowering recall?',
        ],
        keywords: ['Clinical AI', 'Attribution Faithfulness', 'Hybrid Retrieval', 'Radiology'],
        status: 'In Progress',
        startDate: '2026-08-15',
        createdAt: daysAgo(42),
        updatedAt: hoursAgo(3),
        notes: [
          {
            id: 'note_cr_1',
            title: 'Calibration protocol observations',
            content:
              'Menon et al. (2025) report a 21% drop in radiologist saliency agreement when hospital-specific calibration is skipped. Need to verify whether temperature scaling alone recovers agreement in our validation split.',
            createdAt: daysAgo(6),
            updatedAt: hoursAgo(5),
          },
          {
            id: 'note_cr_2',
            title: 'Dataset inclusion criteria draft',
            content:
              'Exclude single-center cohorts smaller than 150 annotated studies. Require explicit reporting of external scanner validation metrics and inter-annotator kappa.',
            createdAt: daysAgo(14),
            updatedAt: daysAgo(9),
          },
        ],
      },
      {
        id: 'proj_long_context',
        title: 'Long-Context Scientific Synthesis & Citation Grounding',
        description:
          'Comparing sliding-window chunking against hierarchical section-aware indexing for multi-paper literature reviews in computer science.',
        researchDomain: 'Artificial Intelligence & NLP',
        objectives:
          'Quantify citation recall, evidence latency, and contradiction detection accuracy across 50+ full-length ACL and NeurIPS papers.',
        researchQuestions: [
          'Does section-aware document chunking preserve methodological caveats better than fixed-token windows?',
          'How reliably can structured extraction matrices surface conflicting dataset baselines across papers?',
        ],
        keywords: ['Long-Context LLMs', 'Scientific RAG', 'Chunking', 'Citation Recall'],
        status: 'In Progress',
        startDate: '2026-09-10',
        createdAt: daysAgo(28),
        updatedAt: daysAgo(1),
        notes: [
          {
            id: 'note_lc_1',
            title: 'Baseline chunk sizes to compare',
            content:
              'Compare 512-token fixed overlap (15%), 1024-token overlap, and AST-style section-header-aware chunks preserving table captions alongside nearby paragraphs.',
            createdAt: daysAgo(11),
            updatedAt: daysAgo(2),
          },
        ],
      },
      {
        id: 'proj_soil_sensors',
        title: 'Low-Power IoT Soil Moisture Telemetry for Smallholder Farms',
        description:
          'Literature survey on edge calibration techniques and solar-harvesting LoRaWAN nodes deployed across semi-arid agricultural plots.',
        researchDomain: 'Sustainable Agriculture',
        objectives:
          'Synthesize field-validated sensor drift correction algorithms and battery life projections from 2021–2026 agronomy trials.',
        researchQuestions: [
          'Which dielectric calibration curves remain accurate across clay-heavy vs. sandy loam soils?',
          'What duty-cycling schedules sustain 18+ months of autonomous greenhouse operation?',
        ],
        keywords: ['Precision Agronomy', 'LoRaWAN', 'Sensor Calibration', 'Greenhouse IoT'],
        status: 'Planning',
        startDate: '2026-11-05',
        createdAt: daysAgo(12),
        updatedAt: daysAgo(3),
        notes: [
          {
            id: 'note_ss_1',
            title: 'Initial reading queue',
            content:
              'Prioritize field studies with at least two full monsoon/dry-season cycles so temperature-induced drift is adequately captured.',
            createdAt: daysAgo(10),
            updatedAt: daysAgo(10),
          },
        ],
      },
      {
        id: 'proj_urban_heat',
        title: 'Remote Sensing Indices for Urban Heat Island Mitigation',
        description:
          'Completed meta-analysis reviewing canopy density, permeable pavement albedo, and Landsat-9 thermal measurements in South Asian cities.',
        researchDomain: 'Climate & Environmental Science',
        objectives:
          'Compile empirical cooling-effect ranges across 34 peer-reviewed urban climatology papers for thesis chapter 2.',
        researchQuestions: [
          'What tree-canopy threshold correlates with a statistically significant 1.5°C surface temperature reduction?',
        ],
        keywords: ['Remote Sensing', 'Urban Climatology', 'Landsat-9', 'Meta-Analysis'],
        status: 'Completed',
        startDate: '2026-03-01',
        createdAt: daysAgo(95),
        updatedAt: daysAgo(16),
        notes: [
          {
            id: 'note_uh_1',
            title: 'Final chapter synthesis checklist',
            content:
              'All 34 studies verified with DOI records and BibTeX entries exported. Canopy threshold consistently falls between 28% and 35% coverage across tropical metros.',
            createdAt: daysAgo(20),
            updatedAt: daysAgo(16),
          },
        ],
      },
    ],
    documents: [
      {
        id: 'doc_menon_2025',
        title: 'Evaluating Attribution Faithfulness in Clinical Vision-Language Models',
        authors: 'A. Menon, R. Al-Mansoor, K. Lindqvist',
        publicationYear: 2025,
        doi: '10.1016/j.jbi.2025.104612',
        fileType: 'PDF',
        fileName: 'menon-2025-attribution-faithfulness-clinical-vlm.pdf',
        fileSizeBytes: 3842100,
        uploadedAt: hoursAgo(4),
        processingStatus: 'Processing completed',
        projectIds: ['proj_clinical_rag'],
        tags: ['Clinical AI', 'Explainability', 'Calibration'],
        description: 'Multi-hospital evaluation of visual saliency faithfulness in chest radiography.',
        abstractPreview:
          'Visual attribution maps are widely presented alongside clinical vision-language predictions, yet their alignment with board-certified radiologist annotations degrades sharply across external hospital protocols. We evaluate six attribution families across four tertiary medical centers and demonstrate that cross-site calibration is required before treating visual heatmaps as clinical explanations.',
        pageCount: 16,
      },
      {
        id: 'doc_takahashi_2024',
        title: 'Hybrid Dense-Sparse Retrieval for Long-Context Scientific Synthesis',
        authors: 'S. Takahashi, M. Okafor',
        publicationYear: 2024,
        doi: '10.18653/v1/2024.findings-acl.419',
        fileType: 'PDF',
        fileName: 'takahashi-2024-hybrid-dense-sparse-retrieval.pdf',
        fileSizeBytes: 2491840,
        uploadedAt: hoursAgo(18),
        processingStatus: 'Processing completed',
        projectIds: ['proj_long_context', 'proj_clinical_rag'],
        tags: ['Hybrid Search', 'RAG', 'ACL Findings'],
        description: 'Reciprocal rank fusion study combining BGE embeddings and BM25 lexical scoring.',
        abstractPreview:
          'Long-context scientific review tasks require retrieving both conceptual arguments and exact technical identifiers such as assay codes, dataset splits, and statistical p-values. Combining dense semantic embeddings with sparse lexical matching improves citation recall by 14.2 points over dense-only retrieval on multi-document synthesis benchmarks.',
        pageCount: 12,
      },
      {
        id: 'doc_romero_2025',
        title: 'Structured Evidence Extraction in Systematic Literature Reviews',
        authors: 'L. Romero, D. Patel, E. Novak',
        publicationYear: 2025,
        doi: '10.1002/jrsm.1742',
        fileType: 'PDF',
        fileName: 'romero-2025-structured-evidence-extraction.pdf',
        fileSizeBytes: 1924500,
        uploadedAt: daysAgo(2),
        processingStatus: 'Processing completed',
        projectIds: ['proj_long_context'],
        tags: ['Literature Review', 'Methodology', 'Synthesis'],
        description: 'Framework for schema-guided extraction of objectives, datasets, and limitations.',
        abstractPreview:
          'Systematic reviews frequently stall during manual data-charting phases. We present a human-in-the-loop extraction rubric that anchors every tabulated methodology field to verbatim source spans, reducing reviewer verification time while preserving auditability.',
        pageCount: 14,
      },
      {
        id: 'doc_chen_2024',
        title: 'Vision Transformers for 3D Medical Segmentation: A Multi-Center Benchmark',
        authors: 'H. Chen, M. Kowalski, T. Nguyen',
        publicationYear: 2024,
        doi: '10.1109/TMI.2024.3398120',
        fileType: 'PDF',
        fileName: 'chen-2024-vit-3d-medical-segmentation.pdf',
        fileSizeBytes: 5124900,
        uploadedAt: daysAgo(4),
        processingStatus: 'Extracting metadata',
        projectIds: ['proj_clinical_rag'],
        tags: ['3D Segmentation', 'Transformers', 'Benchmark'],
        description: 'Comparison of pure attention and hybrid UNet-Transformer architectures on MRI cohorts.',
        abstractPreview:
          'We benchmark twelve volumetric segmentation backbones across 1,420 annotated CT and MRI scans from seven clinical centers, examining small-cohort data efficiency and out-of-distribution scanner robustness.',
        pageCount: 21,
      },
      {
        id: 'doc_deshmukh_2025',
        title: 'In-Situ Dielectric Soil Moisture Calibration Under Tropical Greenhouse Cycles',
        authors: 'P. Deshmukh, R. Subramanian, A. Mensah',
        publicationYear: 2025,
        doi: '10.1016/j.compag.2025.109214',
        fileType: 'PDF',
        fileName: 'deshmukh-2025-soil-moisture-calibration.pdf',
        fileSizeBytes: 3180400,
        uploadedAt: daysAgo(6),
        processingStatus: 'Processing completed',
        projectIds: ['proj_soil_sensors'],
        tags: ['Agronomy', 'IoT Sensors', 'Field Trial'],
        description: 'Two-season empirical evaluation of low-cost capacitance probes with drift correction.',
        abstractPreview:
          'Capacitance-based soil moisture sensors offer affordable telemetry for smallholder farms but suffer temperature-coupled drift. Using a lightweight piecewise polynomial calibration deployed on edge microcontrollers lowers root-mean-square error from 6.8% to 1.9% volumetric water content.',
        pageCount: 15,
      },
      {
        id: 'doc_kulkarni_2024',
        title: 'Canopy Fraction and Surface Albedo Effects in South Asian Urban Heat Corridors',
        authors: 'N. Kulkarni, F. Rahman, S. Chatterjee',
        publicationYear: 2024,
        doi: '10.1016/j.uclim.2024.101889',
        fileType: 'PDF',
        fileName: 'kulkarni-2024-urban-heat-corridors.pdf',
        fileSizeBytes: 4298000,
        uploadedAt: daysAgo(19),
        processingStatus: 'Processing completed',
        projectIds: ['proj_urban_heat'],
        tags: ['Urban Climatology', 'Landsat-9', 'Thermal Mapping'],
        description: 'Landsat-9 thermal infrared analysis across six rapidly urbanizing coastal cities.',
        abstractPreview:
          'Combining Landsat-9 thermal bands with high-resolution canopy maps reveals non-linear cooling thresholds across humid tropical metropolitan zones, informing neighborhood-scale green infrastructure planning.',
        pageCount: 18,
      },
      {
        id: 'doc_scanned_appendix',
        title: 'Supplemental Scanner Acquisition Protocols (Scanned Appendix)',
        authors: 'E. Alvarez, P. Osei',
        publicationYear: 2024,
        fileType: 'PDF',
        fileName: 'alvarez-2024-scanner-protocols-scan.pdf',
        fileSizeBytes: 6412000,
        uploadedAt: daysAgo(5),
        processingStatus: 'Failed',
        projectIds: ['proj_clinical_rag'],
        tags: ['Appendix', 'Needs OCR'],
        description: 'Image-only scanned protocol table; requires clean PDF re-upload or retry.',
        abstractPreview:
          'Automated text extraction encountered an image-only scanned PDF layer without embedded character maps. Retry processing or upload a searchable PDF copy.',
        pageCount: 8,
      },
    ],
    activities: [
      {
        id: 'act_1',
        type: 'document_processed',
        title: 'Document processed',
        detail: 'Evaluating Attribution Faithfulness in Clinical Vision-Language Models completed indexing.',
        timestamp: hoursAgo(3),
        targetPath: '/library',
      },
      {
        id: 'act_2',
        type: 'document_uploaded',
        title: 'Research paper uploaded',
        detail: 'menon-2025-attribution-faithfulness-clinical-vlm.pdf added to Citation Faithfulness project.',
        timestamp: hoursAgo(4),
        targetPath: '/projects/proj_clinical_rag',
      },
      {
        id: 'act_3',
        type: 'project_updated',
        title: 'Project updated',
        detail: 'Updated calibration notes in Citation Faithfulness in Clinical Vision-Language Retrieval.',
        timestamp: hoursAgo(5),
        targetPath: '/projects/proj_clinical_rag',
      },
      {
        id: 'act_4',
        type: 'document_uploaded',
        title: 'Research paper uploaded',
        detail: 'takahashi-2024-hybrid-dense-sparse-retrieval.pdf linked to 2 research projects.',
        timestamp: hoursAgo(18),
        targetPath: '/library',
      },
      {
        id: 'act_5',
        type: 'project_created',
        title: 'Project created',
        detail: 'Created Low-Power IoT Soil Moisture Telemetry for Smallholder Farms.',
        timestamp: daysAgo(12),
        targetPath: '/projects/proj_soil_sensors',
      },
    ],
    notifications: [
      {
        id: 'notif_1',
        title: 'Document ready in My Library',
        message: 'Evaluating Attribution Faithfulness in Clinical Vision-Language Models finished processing.',
        timestamp: hoursAgo(3),
        read: false,
        targetPath: '/library',
      },
      {
        id: 'notif_2',
        title: 'Extraction attention needed',
        message: 'Supplemental Scanner Acquisition Protocols failed simulated text extraction.',
        timestamp: daysAgo(5),
        read: false,
        targetPath: '/library',
      },
      {
        id: 'notif_3',
        title: 'Project milestone saved',
        message: 'Remote Sensing Indices for Urban Heat Island Mitigation was marked Completed.',
        timestamp: daysAgo(16),
        read: true,
        targetPath: '/projects/proj_urban_heat',
      },
    ],
    preferences: {
      sidebarCollapsed: false,
      projectsViewMode: 'grid',
      libraryViewMode: 'list',
      emailDigestEnabled: true,
      processingAlertsEnabled: true,
    },
  };
}
