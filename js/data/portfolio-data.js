/**
 * Verified Portfolio Data Layer — Prashant Mishra
 * --------------------------------------------------------------------------
 * Single source of truth for all rendered sections across the static site.
 *
 * Maintenance guidelines:
 * - Unverified optional fields are intentionally set to `null` so the UI
 *   omits them gracefully rather than showing placeholders or guessed metadata.
 * - Never point `profileImage` to the GitHub avatar URL
 *   (https://avatars.githubusercontent.com/u/125981918?v=4), which is not a portrait.
 */
(function (global) {
  'use strict';

  const PORTFOLIO_DATA = {
    profile: {
      name: 'Prashant Mishra',
      initials: 'PM',
      role: 'Hardware Systems Engineer & ML Researcher',
      affiliation: 'IIT Indore',
      department: 'M.Tech in Electronics & Signal Processing',
      affiliationBadge: 'IIT Indore · M.Tech Electronics & Signal Processing',
      rollNumber: '2502102014',
      location: 'IIT Indore, Madhya Pradesh, India',
      shortLocation: 'Indore, India',

      // Optional headshot slot: add a real photo at `assets/profile.jpg`
      // and update this value to `'assets/profile.jpg'`. Keep `null` to render
      // the geometric PM monogram card instead.
      profileImage: null,

      // Primary public email from live contact.html.
      // Note for verification: global ~/.gitconfig and GitHub profile `blog`
      // list `prashant66m@gmail.com`, whereas live contact.html uses
      // `prashant56m@gmail.com`. Update here if you prefer `prashant66m@gmail.com`.
      email: 'prashant56m@gmail.com',

      // Optional academic identifiers & links (set verified URLs/emails when ready;
      // UI renderers omit any entry whose value is `null`).
      institutionalEmail: null, // e.g. 'mt2502102014@iiti.ac.in'
      scholarUrl: null,         // Verified Google Scholar profile URL
      orcidUrl: null,           // Verified ORCID URL (do NOT link unrelated namesakes)

      resumeUrl: 'https://drive.google.com/file/d/1WDs9i8VW8WULEfpdkIzHE_46-DT4Z_GR/view?usp=sharing',
      siteUrl: 'https://prashantmishra-homepage.vercel.app',

      links: {
        github: 'https://github.com/starkgit91',
        linkedin: 'https://linkedin.com/in/prashant-mishra-976708157',
        codeforces: 'https://codeforces.com/profile/thetwoface',
        codeforcesHandle: 'thetwoface'
      },

      bioHeadline:
        'Designing verifiable RISC-V out-of-order cores, GPU interconnects, fused Triton attention kernels, and truthful RL/LLM controllers for O-RAN 5G/6G.',
      bioParagraphs: [
        'I am an M.Tech graduate student in Electronics & Signal Processing at the Indian Institute of Technology (IIT) Indore, following a B.Tech in Electrical & Electronics Engineering with a Minor in Artificial Intelligence from NIT Andhra Pradesh. My work bridges silicon-level hardware engineering—two-issue out-of-order RISC-V microarchitecture, SystemVerilog GPU crossbars, and asynchronous CDC primitives—with high-throughput ML systems.',
        'My graduate research focuses on intelligent, incentive-compatible resource allocation for 5G/6G Open RAN (O-RAN) slicing, combining mechanism design, tabular and deep reinforcement learning, and LLM-driven xApp/rApp orchestration. Alongside my thesis, I co-authored a working manuscript on truthful reporting in learning-based RAN slicing (ICC 2027 target) and published IEEE proceedings research on zero-day network intrusion detection.',
        'Previously, I completed a research internship at IIT Kanpur under Prof. Abhilash Patel, developing Neural ODE and reinforcement-learning control models for synthetic genetic circuits in PyTorch.'
      ],

      researchInterests: [
        'CPU & SoC Architecture',
        'RTL Verification',
        'O-RAN & 5G/6G',
        'ML Systems & Kernels',
        'Signal Processing'
      ],

      affiliationsSummary: [
        { label: 'Current', value: 'IIT Indore (2025–Present)' },
        { label: 'B.Tech (AI Minor)', value: 'NIT Andhra Pradesh (2021–2025)' },
        { label: 'Location', value: 'Indore, India' }
      ],

      collaborationNote:
        'Open to research collaborations, R&D internships, PhD discussions, and engineering roles spanning computer architecture, RTL verification, ML systems kernels, and O-RAN wireless intelligence.'
    },

    heroMetrics: [
      {
        id: 'cgpa',
        value: '8.8 / 10',
        label: 'M.Tech CGPA',
        sublabel: 'IIT Indore',
        color: 'blue'
      },
      {
        id: 'gate',
        value: 'AIR 1297',
        label: 'GATE 2025 ECE',
        sublabel: 'Top Percentile',
        color: 'red'
      },
      {
        id: 'rtl-checks',
        value: '755k+',
        label: 'RTL Checks Passed',
        sublabel: '135/135 ACT4 ELFs',
        color: 'green'
      },
      {
        id: 'codeforces',
        value: '1507',
        label: 'Codeforces Specialist',
        sublabel: '1000+ Problems Solved',
        color: 'yellow'
      }
    ],

    news: [
      {
        id: 'news-ran-manuscript',
        date: '2026',
        category: 'Manuscript',
        color: 'green',
        text: 'Co-authored working paper "Truthful Reporting for Learning-Based RAN Slicing" (ICC 2027 target) with Rahul Kushwah and Dibbendu Roy, evaluated across 36,864 trajectories.',
        linkLabel: 'Research',
        linkUrl: 'research.html'
      },
      {
        id: 'news-riscv-ooo',
        date: '2026',
        category: 'Hardware',
        color: 'blue',
        text: 'Verified a two-issue RV32IM_Zicsr_Zifencei out-of-order superscalar processor across 755,125 local checks (zero failures) and 135/135 ACT4 self-checking ELFs.',
        linkLabel: 'GitHub',
        linkUrl: 'https://github.com/starkgit91/riscv32-ooo-pipelined-processor-design'
      },
      {
        id: 'news-attention-kernels',
        date: '2026',
        category: 'ML Systems',
        color: 'yellow',
        text: 'Benchmarked fused Triton FlashAttention-2, GQA/MQA training, and vLLM-style PagedAttention on RTX 5070 with 69 unit checks and 84 script-verified claims.',
        linkLabel: 'GitHub',
        linkUrl: 'https://github.com/starkgit91/Speeding-Up-Attention-Mechanism'
      },
      {
        id: 'news-iit-indore',
        date: '2025',
        category: 'Academic',
        color: 'red',
        text: 'Joined IIT Indore for M.Tech in Electronics & Signal Processing after achieving GATE 2025 ECE AIR 1297 and completing an IIT Kanpur research internship.',
        linkLabel: 'Timeline',
        linkUrl: 'about.html'
      }
    ],

    researchPillars: [
      {
        id: 'pillar-arch',
        title: 'Computer Architecture & RTL',
        color: 'blue',
        icon: 'cpu',
        summary:
          'Out-of-order superscalar RISC-V execution pipelines, register renaming, reorder buffers, SystemVerilog GPU crossbars with virtual output queues, and verified CDC primitives.',
        topics: ['RV32IM OoO Core', 'SystemVerilog', 'RTL Verification', 'Async CDC / Crossbar']
      },
      {
        id: 'pillar-wireless',
        title: 'Intelligent Wireless & O-RAN',
        color: 'green',
        icon: 'wireless',
        summary:
          'Mechanism-design-grounded reinforcement learning and LLM-driven xApp/rApp control on the O-RAN RIC for truthful, SLA-enforced 5G NR and 6G network slicing.',
        topics: ['O-RAN RIC', 'DSIC Game Theory', '5G NR Slicing', 'OpenAirInterface']
      },
      {
        id: 'pillar-mlsys',
        title: 'ML Systems & Kernels',
        color: 'yellow',
        icon: 'kernel',
        summary:
          'Fused Triton FlashAttention-2 kernels, block-level KV-cache management with PagedAttention, and hardware-aware roofline profiling for transformer inference and training.',
        topics: ['Triton Kernels', 'FlashAttention-2', 'PagedAttention', 'PyTorch Profiling']
      },
      {
        id: 'pillar-sigsec',
        title: 'Signal Processing & Security',
        color: 'red',
        icon: 'security',
        summary:
          'Statistical signal processing, zero-day network intrusion detection, adversarial robustness in time-series models, Neural ODEs, and encrypted FHE inference studies.',
        topics: ['Zero-Day IDS', 'DSP & 5G PHY', 'CKKS / FHE', 'Neural ODEs']
      }
    ],

    publications: [
      {
        id: 'pub-truthful-ran-slicing',
        year: 2026,
        yearGroup: '2026',
        title: 'Truthful Reporting for Learning-Based RAN Slicing',
        authors: ['Prashant Mishra', 'Rahul Kushwah', 'Dibbendu Roy'],
        mentor: null,
        venue: 'Manuscript (ICC 2027 Target) · Working Paper',
        status: 'Working Paper',
        statusTone: 'yellow',
        topic: 'Wireless & O-RAN',
        tags: ['O-RAN Slicing', 'Mechanism Design', 'Reinforcement Learning', 'Truthful Reporting'],
        highlights: [
          '108 neural runs · 36,864 trajectories (v0.2.0)',
          '5-seed supplement · 160 cases · 800 trajectories (v0.3.0)',
          '19.13% honest on-time drop prevented (95% CI: 16.86–21.12%)',
          '+16.13% weighted delivery welfare gain (95% CI: 13.65–18.48%)'
        ],
        tldr:
          'Demonstrates how strategic demand reporting degrades honest tenants under unconstrained learning-based RAN slicing and establishes a protected truthful controller that recovers delivery welfare.',
        abstract:
          'Accompanying research implementation (v0.3.0) for the ICC 2027 target manuscript investigating strategic tenant reporting in learning-based Radio Access Network (RAN) slicing. Across 108 neural runs (384 cases, 36,864 trajectories) and a 5-seed robustness supplement (32 windows, 160 cases, 800 trajectories), unconstrained RL control allows misreporting tenants to reduce honest tenants’ on-time traffic by 19.13% (95% CI 16.86–21.12%). Introducing protected truthful control improves honest tenants’ weighted delivery welfare by 16.13% (95% CI 13.65–18.48%).',
        doi: null,
        links: {
          code: 'https://github.com/starkgit91/truthful-ran-slicing',
          report: null,
          paper: null,
          pdf: null
        },
        bibtex:
          '@misc{mishra2026truthfulran,\n' +
          '  title  = {Truthful Reporting for Learning-Based RAN Slicing},\n' +
          '  author = {Mishra, Prashant and Kushwah, Rahul and Roy, Dibbendu},\n' +
          '  year   = {2026},\n' +
          '  note   = {Working paper (ICC 2027 target); code at https://github.com/starkgit91/truthful-ran-slicing}\n' +
          '}'
      },
      {
        id: 'pub-oran-llm-thesis',
        year: 2026,
        yearGroup: '2026',
        title: 'LLM-Driven Intelligent Network Slicing Using O-RAN RIC',
        authors: ['Prashant Mishra'],
        mentor: null,
        venue: 'M.Tech Thesis · Ongoing (IIT Indore)',
        status: 'Ongoing Thesis',
        statusTone: 'blue',
        topic: 'Wireless & O-RAN',
        tags: ['O-RAN RIC', 'xApp / rApp', '5G NR', 'LLM Policy Engine', 'OpenAirInterface', 'srsRAN'],
        highlights: [
          'Near-RT & Non-RT RIC orchestration',
          'DSIC Myerson + Q-Learning PRB frontier (ρ = 0.00 IC slack at 0.55 load)',
          'OpenAirInterface & srsRAN integration'
        ],
        architectureCards: [
          {
            label: 'Framework',
            color: 'blue',
            detail: 'O-RAN Alliance RIC · OpenAirInterface · srsRAN'
          },
          {
            label: 'AI Component',
            color: 'green',
            detail: 'LLM-based policy engine · RAG pipeline · xApp SDK'
          },
          {
            label: 'Target',
            color: 'red',
            detail: '5G NR · PDCP/RLC slicing · QoS enforcement'
          }
        ],
        tldr:
          'Ongoing M.Tech thesis building autonomous 5G/6G RAN slicing policies via xApps/rApps, RAG-augmented LLM reasoning, and incentive-compatible RL allocators on O-RAN RIC.',
        abstract:
          'This ongoing M.Tech thesis at IIT Indore develops an autonomous network slicing architecture for 5G/6G wireless systems deployed on the O-RAN RAN Intelligent Controller (RIC). Deployed xApps and rApps interface with Near-RT and Non-RT RIC layers to interpret RAN telemetry, slice SLAs, and traffic dynamics for dynamic PDCP/RLC resource allocation. Accompanying open-source work pairs Dominant-Strategy Incentive-Compatible (DSIC) Myerson critical-value payments with tabular Q-learning and Bayesian type estimation across URLLC, eMBB, and mMTC slices.',
        doi: null,
        links: {
          code: 'https://github.com/starkgit91/Incentive-Learning-RL-Frontier-Scheduler',
          report: null,
          paper: null,
          pdf: null
        },
        bibtex:
          '@misc{mishra2026oranllm,\n' +
          '  title  = {LLM-Driven Intelligent Network Slicing Using O-RAN RIC},\n' +
          '  author = {Mishra, Prashant},\n' +
          '  year   = {2026},\n' +
          '  note   = {Ongoing M.Tech Thesis, Indian Institute of Technology Indore}\n' +
          '}'
      },
      {
        id: 'pub-attention-report',
        year: 2026,
        yearGroup: '2026',
        title: 'Speeding Up Attention Mechanisms: FlashAttention-2, GQA/MQA, and PagedAttention',
        authors: ['Prashant Mishra'],
        mentor: null,
        venue: 'Verified Open Technical Report',
        status: 'Technical Report',
        statusTone: 'green',
        topic: 'Systems',
        tags: ['Triton', 'FlashAttention-2', 'PagedAttention', 'GQA / MQA', 'RTX 5070'],
        highlights: [
          '49 FlashAttention correctness checks passed',
          '20 PagedAttention KV-cache checks passed',
          '84 quantitative claims verified from raw JSON (verify_report.py)'
        ],
        tldr:
          'Reproducible GPU systems benchmark suite evaluating a hand-written fused Triton FlashAttention-2 kernel, MHA/GQA/MQA training, and vLLM-style PagedAttention on RTX 5070.',
        abstract:
          'End-to-end systems study and benchmark suite measured on an NVIDIA RTX 5070 (sm_120, 12 GB; PyTorch 2.11+cu128, Triton 3.6.0; 67.2 TFLOP/s fp16 and 561 GB/s HBM ceilings). Compares naive multi-head attention, tiled PyTorch FlashAttention, a hand-written FlashAttention-2 style fused Triton kernel, PyTorch SDPA/cuDNN backends, MHA/GQA/MQA GPT training across a 3-seed study, and a vLLM-style PagedAttention KV-cache manager with copy-on-write prefix sharing. All 84 quantitative claims in REPORT.md are programmatically re-derived from raw JSON artifacts via tests/verify_report.py.',
        doi: null,
        links: {
          code: 'https://github.com/starkgit91/Speeding-Up-Attention-Mechanism',
          report: 'https://github.com/starkgit91/Speeding-Up-Attention-Mechanism/blob/main/REPORT.md',
          paper: null,
          pdf: null
        },
        bibtex:
          '@techreport{mishra2026attention,\n' +
          '  title       = {Speeding Up Attention Mechanisms: FlashAttention-2, GQA/MQA, and PagedAttention},\n' +
          '  author      = {Mishra, Prashant},\n' +
          '  year        = {2026},\n' +
          '  institution = {Open Systems Benchmark Report},\n' +
          '  url         = {https://github.com/starkgit91/Speeding-Up-Attention-Mechanism}\n' +
          '}'
      },
      {
        id: 'pub-zero-day-ieee',
        // Exact IEEE publication year, conference/journal name, co-authors, and DOI
        // have not yet been verified from public indexes. Keep as null until confirmed.
        year: null,
        yearGroup: 'Proceedings & Prior Studies',
        title: 'Zero-Day Attack Detection Using Machine Learning',
        authors: ['Prashant Mishra'], // Add verified co-authors if applicable
        mentor: null,
        venue: 'IEEE Proceedings', // Replace with exact verified conference/journal title once confirmed
        status: 'IEEE Proceedings',
        statusTone: 'red',
        topic: 'Security & ML',
        tags: ['IEEE Proceedings', 'Ensemble Learning', 'Anomaly Detection', 'Network Security', 'Python'],
        highlights: [
          'Signature-free zero-day traffic anomaly scoring',
          'Ensemble classification + unsupervised detection'
        ],
        tldr:
          'Machine-learning network intrusion detection framework combining ensemble classifiers and unsupervised anomaly scoring to flag unseen zero-day traffic patterns without signature databases.',
        abstract:
          'Proposed an ML-based framework for detecting zero-day cyberattacks in network traffic. The system combines ensemble classifiers with unsupervised anomaly scoring to identify previously unseen attack patterns without relying on prior signature databases, evaluated on benchmark network intrusion datasets.',
        doi: null, // Add verified DOI string (e.g. '10.1109/...') when confirmed
        links: {
          code: null,  // Add exact repo URL if separate from Sentinel_AI
          report: null,
          paper: null, // Add verified IEEE Xplore URL when confirmed
          pdf: null
        },
        // Add full verified BibTeX entry once exact IEEE venue, year, co-authors, and DOI are confirmed.
        bibtex: null
      },
      {
        id: 'pub-genetic-circuits-iitk',
        year: null, // Add verified IIT Kanpur internship year when ready
        yearGroup: 'Proceedings & Prior Studies',
        title: 'Neural Modeling of Genetic Circuits',
        authors: ['Prashant Mishra'],
        mentor: 'Prof. Abhilash Patel (IIT Kanpur)',
        venue: 'IIT Kanpur Research Study',
        status: 'Research Internship',
        statusTone: 'green',
        topic: 'AI & ML',
        tags: ['Neural ODEs', 'Reinforcement Learning', 'PyTorch', 'Synthetic Biology', 'IIT Kanpur'],
        highlights: [
          '1st & 2nd-order genetic circuit dynamics via Neural ODEs',
          'RL controllers for stability & convergence optimization'
        ],
        bulletPoints: [
          'Modeled first- and second-order biological system behaviors (gene regulators, toggle switches, oscillators) using Neural ODEs.',
          'Implemented RL-based controllers for stability optimization of genetic circuit dynamics.',
          'Designed custom cost functions for time-response accuracy and fast convergence in neural approximations.',
          'Explored learning-based control workflows to accelerate synthetic biology circuit design.'
        ],
        tldr:
          'IIT Kanpur research study modeling synthetic genetic toggle switches and oscillators with Neural ODEs and RL stability controllers in PyTorch.',
        abstract:
          'Completed at IIT Kanpur under the mentorship of Prof. Abhilash Patel. Developed Neural ODE approximations to simulate first- and second-order synthetic genetic circuit behaviors—including gene regulation, toggle switches, and biological oscillators—paired with reinforcement-learning controllers and custom stability/response-accuracy cost functions in PyTorch.',
        doi: null,
        links: {
          code: null,
          report: null,
          paper: null,
          pdf: null
        },
        bibtex: null
      }
    ],

    projects: [
      {
        id: 'riscv32-ooo-pipelined-processor-design',
        title: 'RV32IM Out-of-Order Superscalar Processor',
        subtitle: 'Two-Issue RV32IM_Zicsr_Zifencei Core',
        category: 'Hardware & RTL',
        color: 'blue',
        featuredOnHome: true,
        featuredPrimary: true,
        diagramKey: 'riscv-ooo',
        language: 'Verilog / SystemVerilog',
        stars: 0,
        updated: '2026-11',
        summary:
          'Custom two-issue out-of-order RISC-V superscalar processor supporting RV32IM_Zicsr_Zifencei across five logical pipeline sections (IF, ID/rename, EX/scheduling, MEM, WB/commit) with register renaming, reorder buffer, AXI wrapper, and timer interrupts.',
        architecture: [
          'Two-wide fetch, dispatch, issue, completion, and in-order ROB retirement',
          '4R/2W physical register file with speculative and committed rename maps',
          'Oldest-ready issue scheduler with RAW wakeup, 2 integer lanes, iterative mul/div',
          'Tagged BTB + 2-bit PHT branch predictor, cancel/drain traps, CSR & ordered LSU'
        ],
        metrics: [
          '15 regression groups pass: 755,125 checks, 0 failures',
          '135 / 135 ACT4-derived self-checking ELFs pass',
          '16 ISA, 25 fault/IRQ, and 7 AXI reference tests'
        ],
        caveat:
          '1 ACT4 JAL test exceeds the 64 KiB RAM footprint (documented coverage gap); Vivado Artix-7 target spec only—no physical bitstream timing closure claimed.',
        tags: ['RISC-V RV32IM', 'Out-of-Order', 'Verilog', 'Register Renaming', 'ROB', 'AXI4'],
        repoUrl: 'https://github.com/starkgit91/riscv32-ooo-pipelined-processor-design',
        relatedPublicationId: null
      },
      {
        id: 'Speeding-Up-Attention-Mechanism',
        title: 'FlashAttention-2 Triton & PagedAttention Suite',
        subtitle: 'GPU Attention Kernels & KV-Cache Study',
        category: 'ML Systems',
        color: 'yellow',
        featuredOnHome: true,
        featuredPrimary: false,
        diagramKey: 'attention-paged',
        language: 'Python / Triton',
        stars: 0,
        updated: '2026-07',
        summary:
          'Reproducible attention systems study on NVIDIA RTX 5070 (sm_120) comparing naive MHA, tiled PyTorch FlashAttention, a hand-written FlashAttention-2 fused Triton kernel, PyTorch SDPA/cuDNN, GQA/MQA GPT training, and a vLLM-style PagedAttention KV-cache manager.',
        architecture: [
          'Fused FlashAttention-2 style Triton forward/tiled attention kernel',
          'vLLM-style PagedAttention block pool, block tables, and copy-on-write prefix sharing',
          '3-seed GPT training study comparing MHA, GQA, and MQA memory/throughput trade-offs'
        ],
        metrics: [
          '49 FlashAttention correctness checks (test_correctness.py)',
          '20 PagedAttention checks (test_paged.py)',
          '84 report claims verified from JSON (verify_report.py)'
        ],
        caveat: null,
        tags: ['Triton', 'FlashAttention-2', 'PagedAttention', 'GQA / MQA', 'PyTorch', 'RTX 5070'],
        repoUrl: 'https://github.com/starkgit91/Speeding-Up-Attention-Mechanism',
        relatedPublicationId: 'pub-attention-report'
      },
      {
        id: 'Incentive-Learning-RL-Frontier-Scheduler',
        title: 'Incentive–Learning RL Frontier Scheduler',
        subtitle: 'DSIC Mechanism Design + RL for O-RAN Slicing',
        category: 'Wireless & O-RAN',
        color: 'green',
        featuredOnHome: true,
        featuredPrimary: false,
        diagramKey: 'oran-dsic',
        language: 'Python / Jupyter',
        stars: 0,
        updated: '2026-07',
        summary:
          'O-RAN 5G NR PRB allocation framework (~2,000 LOC) unifying Dominant-Strategy Incentive-Compatible (DSIC) Myerson critical-value payments, monotone allocation, tabular Q-learning, and Bayesian type estimation under hard URLLC/eMBB/mMTC SLAs.',
        architecture: [
          '50 PRBs/slot across URLLC (2 ms), eMBB (8 ms), and mMTC (20 ms) service floors',
          '3GPP CQI 1–15 MCS mapping under Rayleigh channel fading',
          'Strategic Q-learning adversary stress-tested across 6 report multipliers'
        ],
        metrics: [
          'Monotonicity verified across 200+ scenarios',
          'ρ = 0.00 IC slack at load 0.55 (L=30/60/120)',
          'ρ = 0.00 IC slack at load 0.85 (L=120; 0.007 at L=60)'
        ],
        caveat: null,
        tags: ['O-RAN Slicing', 'DSIC Game Theory', 'Q-Learning', '5G NR', 'Python'],
        repoUrl: 'https://github.com/starkgit91/Incentive-Learning-RL-Frontier-Scheduler',
        relatedPublicationId: 'pub-oran-llm-thesis'
      },
      {
        id: 'crossbar',
        title: 'SystemVerilog GPU Crossbar Interconnect',
        subtitle: 'VOQ Crossbar & Arbiter Fabric',
        category: 'Hardware & RTL',
        color: 'blue',
        featuredOnHome: true,
        featuredPrimary: false,
        diagramKey: 'crossbar-voq',
        language: 'SystemVerilog',
        stars: 1,
        updated: '2026-09',
        summary:
          'Parameterizable SystemVerilog GPU crossbar interconnect integrating multiplexers, arbiters, Virtual Output Queues (VOQs), and FIFOs, validated with randomized and VOQ-targeted SystemVerilog testbenches alongside an AMD RDNA/CDNA architecture study.',
        architecture: [
          'crossbar_voq.sv fabric with virtual output queues mitigating head-of-line blocking',
          'Dedicated randomized (tb_crossbar_random.sv) and VOQ (tb_crossbar_voq.sv) testbenches',
          'Documented microarchitecture and AMD RDNA/CDNA interconnect analysis'
        ],
        metrics: [
          '1 GitHub Star',
          'Randomized + VOQ SystemVerilog verification suites'
        ],
        caveat: null,
        tags: ['SystemVerilog', 'GPU Interconnect', 'VOQ', 'Arbiters', 'RTL Verification'],
        repoUrl: 'https://github.com/starkgit91/crossbar',
        relatedPublicationId: null
      },
      {
        id: 'Multilabel-AI-Classifier',
        title: 'ODIR-5K Long-Tail Multi-Label Classifier',
        subtitle: 'InceptionV3 + SimCLR SSL for Retinal Imaging',
        category: 'AI & ML',
        color: 'green',
        featuredOnHome: true,
        featuredPrimary: false,
        diagramKey: 'ssl-classifier',
        language: 'Python / PyTorch',
        stars: 0,
        updated: '2026-01',
        summary:
          'B.Tech Major Project at NIT Andhra Pradesh addressing severe class imbalance in ODIR-5K multi-label ocular disease classification (5,000 images, 8 classes) by pairing InceptionV3 with SimCLR self-supervised pretraining, Class-Balanced, Focal, and LDAM losses.',
        architecture: [
          'Evaluated InceptionV3, ResNet-50, and VGG16 across Class-Balanced, Focal, and LDAM objectives',
          'SimCLR self-supervised representation pretraining combined with rare-class oversampling',
          'End-to-end training & evaluation pipeline on 5,000 ODIR-5K fundus images'
        ],
        metrics: [
          'InceptionV3 + SimCLR SSL: 79.8% F1 · 76.5% mAP · 66.7% Rare Recall',
          'ResNet-50 + CB: 76.9% F1 · 73.4% mAP · 63.3% Rare Recall',
          'InceptionV3 baseline: 71.2% F1 · 68.5% mAP · 49.7% Rare Recall'
        ],
        caveat: null,
        tags: ['PyTorch', 'InceptionV3', 'SimCLR SSL', 'ResNet-50', 'ODIR-5K', 'Medical Imaging'],
        repoUrl: 'https://github.com/starkgit91/Multilabel-AI-Classifier',
        relatedPublicationId: null
      },
      {
        id: 'FIFO-RTL2GDS-II',
        title: 'Dual-Clock Asynchronous FIFO RTL',
        subtitle: '2-FF CDC Synchronizers & Vivado Simulation',
        category: 'Hardware & RTL',
        color: 'blue',
        featuredOnHome: false,
        featuredPrimary: false,
        diagramKey: 'async-fifo',
        language: 'Verilog / SystemVerilog',
        stars: 0,
        updated: '2026-08',
        summary:
          'Dual-clock asynchronous FIFO RTL design implementing Gray-coded pointer comparison, two-flip-flop clock-domain-crossing (CDC) synchronizers, empty/full flag generation, dual-port memory, and self-checking Vivado testbench waveforms.',
        architecture: [
          'Modular RTL split across async_fifo.sv/.v, two_ff_sync.v, fifo_empty.v, fifo_full.v, and fifo_mem.v',
          'Gray-code read/write pointer crossing to prevent metastability corruption',
          'Simulated in Vivado (AsyncFIFO_RTL2GDS-II.xpr) with exported waveform trace'
        ],
        metrics: [
          'Verified asynchronous full/empty boundary waveforms',
          'Full RTL module separation + testbench (tb_async_fifo.v)'
        ],
        caveat:
          'Repository contains Verilog/SystemVerilog RTL and Vivado simulation waveforms rather than physical GDS-II signoff metrics.',
        tags: ['Verilog', 'SystemVerilog', 'CDC', 'Async FIFO', 'Vivado'],
        repoUrl: 'https://github.com/starkgit91/FIFO-RTL2GDS-II',
        relatedPublicationId: null
      },
      {
        id: 'truthful-ran-slicing',
        title: 'Truthful Reporting for Learning-Based RAN Slicing',
        subtitle: 'ICC 2027 Manuscript Codebase (v0.3.0)',
        category: 'Wireless & O-RAN',
        color: 'green',
        featuredOnHome: false,
        featuredPrimary: false,
        diagramKey: 'truthful-ran',
        language: 'Python',
        stars: 0,
        updated: '2026-11',
        summary:
          'Research simulation and evaluation suite accompanying the ICC 2027 working paper by Prashant Mishra, Rahul Kushwah, and Dibbendu Roy on strategic demand reporting and welfare preservation in learning-based RAN slicing.',
        architecture: [
          'Multi-seed closed-loop RAN slicing simulation harness (v0.2.0 & v0.3.0)',
          'Compares unconstrained learning control vs. protected truthful allocation'
        ],
        metrics: [
          '36,864 trajectories (108 neural runs, 384 cases)',
          '19.13% honest traffic drop mitigated; +16.13% welfare gain'
        ],
        caveat:
          'Accompanies a working manuscript (ICC 2027 target); not yet peer-reviewed or published.',
        tags: ['O-RAN', 'Truthful ML', 'Game Theory', 'Python', 'Working Paper'],
        repoUrl: 'https://github.com/starkgit91/truthful-ran-slicing',
        relatedPublicationId: 'pub-truthful-ran-slicing'
      },
      {
        id: 'Cryptoface-Encrypted-Face-Recognition-using-FHE',
        title: 'CryptoFace Encrypted Face Recognition (FHE Study)',
        subtitle: 'Reproduction & Analysis of CryptoFace (CVPR 2025)',
        category: 'Security & ML',
        color: 'red',
        featuredOnHome: false,
        featuredPrimary: false,
        diagramKey: null,
        language: 'Python / PyTorch',
        stars: 0,
        updated: '2026-09',
        summary:
          'Implementation, reproduction, and architectural analysis study of CryptoFace (CVPR 2025) for end-to-end encrypted face recognition using CKKS Fully Homomorphic Encryption, featuring CryptoFaceNet, HerPN polynomial activations, and polynomial L2-norm approximations.',
        architecture: [
          'CryptoFaceNet parallel shallow patch CNNs tuned for low FHE multiplicative depth',
          'HerPN polynomial activation replacements and polynomial L2 normalization',
          'Trained with ArcFace and Jigsaw Puzzle auxiliary losses'
        ],
        metrics: [
          'FHE multiplicative depth tracking & polynomial inference study',
          'Includes seminar analysis & presentation (ESE 2)'
        ],
        caveat:
          'Presented strictly as an implementation and analysis study of CryptoFace (CVPR 2025); Table 1 accuracy/latency benchmarks cited in the repo belong to the original CVPR 2025 paper.',
        tags: ['CKKS / FHE', 'CryptoFace', 'Privacy-Preserving ML', 'PyTorch', 'Reproduction Study'],
        repoUrl: 'https://github.com/starkgit91/Cryptoface-Encrypted-Face-Recognition-using-FHE',
        relatedPublicationId: null
      },
      {
        id: 'shl-assessment-recommender',
        title: 'SHL Conversational Assessment Recommender',
        subtitle: 'FastAPI + Groq LLM + Deterministic Retrieval',
        category: 'AI & ML',
        color: 'yellow',
        featuredOnHome: false,
        featuredPrimary: false,
        diagramKey: null,
        language: 'Python / FastAPI',
        stars: 0,
        updated: '2026-07',
        summary:
          'Stateless FastAPI conversational recommendation service over a 20-item SHL psychometric assessment catalog, combining Groq API LLM ranking with a deterministic keyword retrieval fallback, automated schema/Recall@10 evaluation, and pytest test coverage.',
        architecture: [
          'Stateless FastAPI backend (`main.py`) with Docker, Render, and Railway deploy specs',
          'Hybrid Groq LLM inference with deterministic catalog-retrieval fallback',
          'Automated evaluation suite (`evaluation.py`) tracking Recall@10 and schema compliance'
        ],
        metrics: [
          '~500 ms Groq API avg latency (<3s target)',
          '20-item curated catalog + pytest suite (`test_main.py`)'
        ],
        caveat: null,
        tags: ['FastAPI', 'Groq API', 'Deterministic Fallback', 'pytest', 'Docker'],
        repoUrl: 'https://github.com/starkgit91/shl-assessment-recommender',
        relatedPublicationId: null
      },
      {
        id: 'Sentinel_AI',
        title: 'Sentinel AI — Network Traffic Malware Detection',
        subtitle: 'XGBoost + 1D CNN Flow Classification',
        category: 'Security & ML',
        color: 'red',
        featuredOnHome: false,
        featuredPrimary: false,
        diagramKey: null,
        language: 'Python',
        stars: 0,
        updated: '2025-12',
        summary:
          'AI-driven malware detection pipeline inspecting network traffic flows with gradient-boosted trees (XGBoost) and 1D convolutional neural networks to surface anomalous flow signatures.',
        architecture: [
          'Network flow feature preprocessing and statistical flow extraction',
          'Hybrid XGBoost tabular classifier paired with 1D CNN sequence modeling'
        ],
        metrics: [
          'Hybrid tabular + sequence malware flow modeling'
        ],
        caveat: null,
        tags: ['XGBoost', '1D CNN', 'Network Security', 'Python'],
        repoUrl: 'https://github.com/starkgit91/Sentinel_AI',
        relatedPublicationId: null
      },
      {
        id: 'LSTM-Gauss-Noise-Attack-TimeSeries-Classification',
        title: 'Adversarial Robustness of LSTMs on Time Series',
        subtitle: 'Gaussian Noise Attack & Defense Evaluation',
        category: 'Security & ML',
        color: 'red',
        featuredOnHome: false,
        featuredPrimary: false,
        diagramKey: null,
        language: 'Python / Jupyter',
        stars: 3,
        updated: '2025-07',
        summary:
          'Empirical robustness analysis investigating how Gaussian noise perturbations degrade LSTM time-series classifiers and evaluating mitigation behavior under controlled signal-to-noise perturbations.',
        architecture: [
          'Controlled Gaussian noise perturbation harness for sequential inputs',
          'LSTM accuracy degradation curves across varying noise variances'
        ],
        metrics: [
          '3 GitHub Stars (most starred repo)'
        ],
        caveat: null,
        tags: ['LSTM', 'Adversarial Robustness', 'Time Series', 'Gaussian Noise'],
        repoUrl: 'https://github.com/starkgit91/LSTM-Gauss-Noise-Attack-TimeSeries-Classification',
        relatedPublicationId: null
      },
      {
        id: 'RL-gym-env-Automation',
        title: 'Custom RL Gym Automation Environments',
        subtitle: 'Gymnasium Control & Policy Simulation',
        category: 'AI & ML',
        color: 'green',
        featuredOnHome: false,
        featuredPrimary: false,
        diagramKey: null,
        language: 'Python / Jupyter',
        stars: 2,
        updated: '2024-01',
        summary:
          'Suite of custom OpenAI Gym / Gymnasium reinforcement learning environments designed for automated control loop formulation, reward shaping, and policy convergence experiments.',
        architecture: [
          'Modular step/reset state transition interfaces conforming to Gym standards',
          'Custom reward functions for automated agent control tasks'
        ],
        metrics: [
          '2 GitHub Stars'
        ],
        caveat: null,
        tags: ['Reinforcement Learning', 'OpenAI Gym', 'Automation', 'Python'],
        repoUrl: 'https://github.com/starkgit91/RL-gym-env-Automation',
        relatedPublicationId: null
      },
      {
        id: 'ASR',
        title: 'End-to-End Automatic Speech Recognition (ASR)',
        subtitle: 'Bi-LSTM + CTC Acoustic Pipeline',
        category: 'AI & ML',
        color: 'green',
        featuredOnHome: false,
        featuredPrimary: false,
        diagramKey: null,
        language: 'PyTorch / Python',
        stars: 0,
        updated: null,
        summary:
          'End-to-end acoustic speech recognition pipeline built with deep Bidirectional LSTM layers trained under Connectionist Temporal Classification (CTC) loss, MFCC acoustic feature extraction, and beam search decoding.',
        architecture: [
          'MFCC spectral feature extraction with temporal smoothing',
          'Stacked Bidirectional LSTM encoder with CTC loss and beam search decoder'
        ],
        metrics: [
          'PyTorch Bi-LSTM + CTC + Beam Search architecture'
        ],
        caveat: null,
        tags: ['Bi-LSTM', 'CTC Loss', 'PyTorch', 'MFCC', 'Beam Search'],
        repoUrl: null, // No dedicated public GitHub repository available
        relatedPublicationId: null
      }
    ],

    teachingAndService: [
      {
        id: 'service-ai-robotics-club',
        verified: true,
        role: 'Joint Secretary & Workshop Instructor',
        organization: 'AI & Robotics Club · NIT Andhra Pradesh',
        period: '2021 – 2025',
        color: 'blue',
        summary:
          'Served as Joint Secretary and core technical presenter for the AI & Robotics Club at NIT Andhra Pradesh. Delivered hands-on workshops on Computer Vision, Reinforcement Learning, and embedded robotics, and mentored undergraduate engineering teams for Smart India Hackathon (SIH) and the Neural Nexus autonomous vehicle showcase.',
        highlights: [
          'Conducted hands-on workshops on Computer Vision, RL, and robotics mechanisms',
          'Mentored student teams for Smart India Hackathon and Neural Nexus'
        ]
      },
      {
        id: 'service-cp-mentoring',
        verified: true,
        role: 'Algorithmic Problem Solving & Open Solutions',
        organization: 'Codeforces (thetwoface) · Open C++ Archives',
        period: 'Ongoing',
        color: 'yellow',
        summary:
          'Active competitive programmer rated Specialist (1507) on Codeforces with over 1,000 algorithmic problems solved across dynamic programming, graph theory, segment trees, and combinatorics. Maintains open-source C++ algorithm archives for peer reference.',
        highlights: [
          '1,000+ algorithmic problems solved across Codeforces & NeetCode',
          'Public C++ reference solutions in Codeforces-Solutions & neetcode-submissions'
        ]
      }
      // Optional academic TAship / peer-reviewing entries — uncomment and set verified: true
      // once specific courses or journal/conference reviewing roles are confirmed:
      // ,{
      //   id: 'teaching-ta-example',
      //   verified: false,
      //   role: 'Graduate Teaching Assistant — <Course Code & Title>',
      //   organization: 'IIT Indore',
      //   period: '<Semester, Year>',
      //   color: 'green',
      //   summary: '<Verified TA duties, lab supervision, or grading responsibilities.>',
      //   highlights: []
      // }
    ],

    timeline: [
      {
        id: 'tl-iiti-mtech',
        period: '2025 – Present',
        title: 'M.Tech in Electronics & Signal Processing',
        institution: 'IIT Indore',
        category: 'Education',
        highlight: 'CGPA 8.8 / 10 · Roll No. 2502102014',
        color: 'blue',
        description:
          'Specializing in digital systems, computer architecture, VLSI design, and AI-driven wireless communications. Thesis investigates LLM-driven and truthful reinforcement-learning network slicing on the O-RAN RIC. Coursework spans Advanced DSP, VLSI Design, Wireless Communications, and Machine Learning.'
      },
      {
        id: 'tl-gate-2025',
        period: '2025',
        title: 'GATE 2025 — Electronics & Communication Engineering',
        institution: 'National Graduate Aptitude Test',
        category: 'Milestone',
        highlight: 'All India Rank 1297 · Top Percentile',
        color: 'yellow',
        description:
          'Qualified GATE 2025 in Electronics & Communication Engineering (ECE) with All India Rank 1297, earning admission to IIT Indore’s M.Tech program in Electronics & Signal Processing.'
      },
      {
        id: 'tl-iitk-intern',
        // Exact month range not recorded in repo; update `period` when ready.
        period: 'Research Internship',
        title: 'Research Intern — Neural Modeling of Genetic Circuits',
        institution: 'IIT Kanpur (Mentor: Prof. Abhilash Patel)',
        category: 'Research',
        highlight: 'Neural ODEs & RL Control',
        color: 'green',
        description:
          'Modeled first- and second-order synthetic genetic circuits (gene regulators, toggle switches, oscillators) using Neural ODEs in PyTorch, paired with reinforcement-learning stability controllers and custom time-response accuracy cost functions.'
      },
      {
        id: 'tl-nitap-btech',
        period: '2021 – 2025',
        title: 'B.Tech in Electrical & Electronics Engineering (Minor in AI)',
        institution: 'NIT Andhra Pradesh',
        category: 'Education',
        highlight: 'CGPA 8.32 / 10',
        color: 'red',
        description:
          'Completed B.Tech in EEE with a Minor in Artificial Intelligence. Served as Joint Secretary of the AI & Robotics Club, represented NIT AP at Smart India Hackathon, and completed a B.Tech Major Project on long-tail multi-label classification (ODIR-5K).'
      }
    ],

    achievements: {
      stats: [
        { value: '8.8 / 10', label: 'CGPA at IIT Indore (M.Tech)', color: 'blue' },
        { value: 'AIR 1297', label: 'GATE 2025 (ECE)', color: 'red' },
        { value: '1 + 1', label: 'IEEE Paper + ICC 2027 Working Manuscript', color: 'green' },
        { value: '1507', label: 'Specialist on Codeforces', color: 'yellow' }
      ],
      honors: [
        {
          title: 'GATE 2025 (ECE) — All India Rank 1297',
          detail: 'Qualified GATE Electronics & Communication Engineering in the top percentile, securing admission to IIT Indore.',
          color: 'blue'
        },
        {
          title: 'IIT Indore M.Tech Academic Standing',
          detail: 'Maintaining 8.8 / 10 CGPA in Electronics & Signal Processing (Roll No. 2502102014).',
          color: 'green'
        },
        {
          title: 'IEEE Publication & ICC 2027 Working Research',
          detail: 'Published IEEE proceedings work on zero-day network attack detection and co-authored an ICC 2027 target manuscript on truthful RAN slicing.',
          color: 'red'
        },
        {
          title: 'IIT Kanpur Research Internship',
          detail: 'Selected to research neural modeling and RL control of synthetic genetic circuits under Prof. Abhilash Patel at IIT Kanpur.',
          color: 'blue'
        },
        {
          title: 'Competitive Programming — Codeforces Specialist (1507)',
          detail: 'Rated Specialist (1507) as @thetwoface with 1,000+ algorithmic problems solved across dynamic programming, graphs, and data structures.',
          color: 'yellow'
        }
      ],
      hackathons: [
        {
          title: 'Smart India Hackathon (SIH)',
          subtitle: 'National Level · NIT Andhra Pradesh',
          color: 'blue',
          description:
            'Represented NIT Andhra Pradesh in India’s flagship national hackathon, building an ML-driven real-time anomaly detection proof-of-concept with live demo for government infrastructure monitoring.'
        },
        {
          title: 'Neural Nexus — Autonomous Car Prototype',
          subtitle: 'Tech Fest · NIT Andhra Pradesh',
          color: 'red',
          description:
            'Spearheaded development of an autonomous vehicle prototype integrating real-time sensor inputs with a custom-trained ML navigation model for obstacle avoidance and path planning.'
        },
        {
          title: 'AI & Robotics Club — NIT Andhra Pradesh',
          subtitle: 'Joint Secretary & Workshop Instructor',
          color: 'green',
          description:
            'Core contributor and workshop lead delivering hands-on sessions on computer vision, reinforcement learning, and robotics systems while mentoring peer hardware/AI demos.'
        }
      ],
      competitiveProgramming: {
        platform: 'Codeforces',
        handle: 'thetwoface',
        rank: 'Specialist',
        rating: 1507,
        problemsSolved: '1000+',
        profileUrl: 'https://codeforces.com/profile/thetwoface',
        repos: [
          {
            label: 'Codeforces Solutions',
            url: 'https://github.com/starkgit91/Codeforces-Solutions'
          },
          {
            label: 'NeetCode Submissions',
            url: 'https://github.com/starkgit91/neetcode-submissions'
          }
        ],
        summary:
          'Active competitive programmer proficient in dynamic programming, graph algorithms, segment trees, and combinatorics—directly strengthening low-level RTL/systems engineering and algorithmic optimization.'
      }
    },

    skills: [
      {
        id: 'skill-hardware',
        title: 'Hardware Design & Architecture',
        color: 'blue',
        icon: 'cpu',
        items: [
          'Verilog / SystemVerilog',
          'RISC-V (RV32IM)',
          'Out-of-Order Microarchitecture',
          'VLSI & CDC Design',
          'Icarus Verilog',
          'Vivado',
          'Yosys'
        ]
      },
      {
        id: 'skill-signal',
        title: 'Signal Processing & Wireless',
        color: 'red',
        icon: 'signal',
        items: [
          '5G NR / O-RAN RIC',
          'DSP Algorithms',
          'OFDM & MIMO',
          'Physical Layer Modeling',
          'MATLAB',
          'GNU Radio',
          'OpenAirInterface / srsRAN'
        ]
      },
      {
        id: 'skill-ml',
        title: 'AI, ML & GPU Systems',
        color: 'green',
        icon: 'ai',
        items: [
          'PyTorch',
          'Triton GPU Kernels',
          'FlashAttention / PagedAttention',
          'Reinforcement Learning',
          'LLM / RAG Pipelines',
          'Neural ODEs',
          'scikit-learn'
        ]
      },
      {
        id: 'skill-tools',
        title: 'Languages & Engineering',
        color: 'yellow',
        icon: 'code',
        items: [
          'C / C++',
          'Python',
          'FastAPI',
          'Git / GitHub',
          'Linux',
          'Docker',
          'Competitive Programming'
        ]
      }
    ],

    navigation: {
      brandName: 'Prashant Mishra',
      resumeLabel: 'CV / Resume',
      resumeUrl: 'https://drive.google.com/file/d/1WDs9i8VW8WULEfpdkIzHE_46-DT4Z_GR/view?usp=sharing',
      routes: [
        { label: 'Home', href: 'index.html', slug: '' },
        { label: 'Research', href: 'research.html', slug: 'research' },
        { label: 'Projects', href: 'projects.html', slug: 'projects' },
        { label: 'About', href: 'about.html', slug: 'about' },
        { label: 'Achievements', href: 'achievements.html', slug: 'achievements' },
        { label: 'Contact', href: 'contact.html', slug: 'contact' }
      ],
      footer: {
        copyright: '© 2026 Prashant Mishra · IIT Indore',
        tagline: 'Hardware Systems, O-RAN Wireless & ML Research',
        externalLinks: [
          { label: 'GitHub', href: 'https://github.com/starkgit91' },
          { label: 'LinkedIn', href: 'https://linkedin.com/in/prashant-mishra-976708157' },
          { label: 'Codeforces', href: 'https://codeforces.com/profile/thetwoface' },
          {
            label: 'CV PDF',
            href: 'https://drive.google.com/file/d/1WDs9i8VW8WULEfpdkIzHE_46-DT4Z_GR/view?usp=sharing'
          }
        ]
      }
    }
  };

  global.PORTFOLIO_DATA = PORTFOLIO_DATA;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = PORTFOLIO_DATA;
  }
})(typeof window !== 'undefined' ? window : globalThis);
