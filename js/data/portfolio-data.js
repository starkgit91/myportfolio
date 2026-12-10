/**
 * Verified Portfolio Data Layer — Prashant Mishra
 * --------------------------------------------------------------------------
 * Single source of truth for all rendered sections across the static site.
 * Synchronized with Master Resume PDF (`assets/PrashantMishra_CV.pdf`) and
 * verified public GitHub repositories (`https://github.com/starkgit91`).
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
      department: 'M.Tech in Communication & Signal Processing',
      affiliationBadge: 'IIT Indore · M.Tech Communication & Signal Processing',
      rollNumber: '2502102014',
      location: 'IIT Indore, Madhya Pradesh, India',
      shortLocation: 'Indore, India',

      // Verified portrait extracted from Master Resume PDF (Page 1).
      profileImage: 'assets/profile.jpg',

      // Verified contact details from Master Resume PDF annotations.
      email: 'mishraprashant.iit@gmail.com',
      institutionalEmail: 'mt2502102014@iiti.ac.in',
      phone: '+91-9140637106',

      // Optional academic identifiers (kept null until public profile URLs exist;
      // UI renderers omit any entry whose value is `null`).
      scholarUrl: null,
      orcidUrl: null,

      resumeUrl: 'assets/PrashantMishra_CV.pdf',
      siteUrl: 'https://prashantmishra-homepage.vercel.app',

      links: {
        github: 'https://github.com/starkgit91',
        linkedin: 'https://www.linkedin.com/in/prashant-mishra-976708157/',
        codeforces: 'https://codeforces.com/profile/thetwoface',
        codeforcesHandle: 'thetwoface',
        codeforcesAltHandle: 'Prashantsubmits',
        codeforcesStandingsUrl:
          'https://codeforces.com/contest/2153/standings/participant/221008623#p221008623'
      },

      bioHeadline:
        'Designing verifiable RISC-V cores, GPU interconnects, SoC protocols, fused Triton attention kernels, and LLM/RL controllers for O-RAN 5G NR.',
      bioParagraphs: [
        'I am an M.Tech student in Communication & Signal Processing at the Indian Institute of Technology (IIT) Indore (CGPA 8.88/10) and an Intern at the Centre for Development of Advanced Computing (CDAC), following a B.Tech in Electrical & Electronics Engineering with a Minor in AI from NIT Andhra Pradesh. My work spans silicon-level hardware engineering—GPU crossbar interconnects, PCIe arbitration, RISC-V out-of-order cores, AMBA SoC buses, and 180nm 6T SRAM—alongside high-throughput GPU ML kernels.',
        'At IIT Indore, I serve as a Teaching Assistant in the Digital System Design Lab (Xilinx FPGA RTL & CMOS Circuit Design) and pursue my M.Tech Thesis under Prof. Dibbendu Roy on LLM-assisted and causal reinforcement-learning network slicing in 5G NR / O-RAN. With Prof. Dibbendu Roy, I also benchmarked GPU inference attention mechanisms in an AMD collaboration (5.3x attention speedup, 10.6x end-to-end layer acceleration), co-authored an ICC 2027 target manuscript on truthful RAN slicing, and published IEEE ICIECS proceedings work on zero-day ML attack detection.',
        'Previously, I completed a research internship at IIT Kanpur (May – Jul. 2024) under Prof. Abhilash Patel, developing equivalent electrical circuit models of genetic regulatory networks in LTspice and MATLAB alongside Neural ODE and RL control studies.'
      ],

      researchInterests: [
        'CPU & GPU Architecture',
        'RTL Design & Verification',
        'O-RAN & 5G NR',
        'AI & GPU Inference',
        'Digital IC & VLSI'
      ],

      affiliationsSummary: [
        { label: 'M.Tech CSP', value: 'IIT Indore (2025–Present · 8.88/10)' },
        { label: 'Industry Intern', value: 'CDAC (June 2026–Present)' },
        { label: 'B.Tech (AI Minor)', value: 'NIT Andhra Pradesh (2021–2025 · 8.32/10)' },
        { label: 'Location', value: 'Indore, India' }
      ],

      collaborationNote:
        'Open to research collaborations, R&D internships, PhD discussions, and engineering roles spanning CPU/GPU architecture, RTL verification, SoC/ASIC design, GPU inference kernels, and O-RAN wireless intelligence.'
    },

    heroMetrics: [
      {
        id: 'cgpa',
        value: '8.88 / 10',
        label: 'M.Tech CGPA',
        sublabel: 'IIT Indore',
        color: 'blue'
      },
      {
        id: 'gate',
        value: 'AIR 1297',
        label: 'GATE 2025 ECE',
        sublabel: 'First Attempt',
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
        sublabel: 'Global Rank 831 (Div. 2)',
        color: 'yellow'
      }
    ],

    news: [
      {
        id: 'news-cdac-intern',
        date: 'Jun 2026',
        category: 'Experience',
        color: 'blue',
        text: 'Joined Centre for Development of Advanced Computing (CDAC) as Intern (June 2026 – Present), analyzing GPU interconnects, crossbar arbiters, FIFOs, and round-robin PCIe scheduling.',
        linkLabel: 'Timeline',
        linkUrl: 'about.html'
      },
      {
        id: 'news-amd-attention',
        date: 'Sep 2026',
        category: 'ML Systems',
        color: 'yellow',
        text: 'Completed AMD Collaboration study under Prof. Dibbendu Roy: 5.3x attention speedup, 10.6x end-to-end layer acceleration, 98.4% workspace reduction, and 26x KV-cache memory compression.',
        linkLabel: 'GitHub',
        linkUrl: 'https://github.com/starkgit91/Speeding-Up-Attention-Mechanism'
      },
      {
        id: 'news-ran-ieee',
        date: '2026',
        category: 'Research',
        color: 'green',
        text: 'Co-authored ICC 2027 target manuscript "Truthful Reporting for Learning-Based RAN Slicing" (36,864 trajectories) and published zero-day ML attack detection paper at IEEE ICIECS.',
        linkLabel: 'Research',
        linkUrl: 'research.html'
      },
      {
        id: 'news-riscv-accenture',
        date: '2026',
        category: 'Honors & RTL',
        color: 'red',
        text: 'Qualified Top 10 in India for Accenture AIC 2026 Digital-Twin Solution, built Databricks AQI-Rakshak at IIT Indore, and verified 755,125 checks across our RV32IM OoO core.',
        linkLabel: 'Achievements',
        linkUrl: 'achievements.html'
      }
    ],

    researchPillars: [
      {
        id: 'pillar-arch',
        title: 'Computer Architecture, SoC & VLSI',
        color: 'blue',
        icon: 'cpu',
        summary:
          'Out-of-order superscalar RISC-V execution pipelines, SystemVerilog GPU crossbar interconnects, AMBA AXI/AHB/APB SoC buses, asynchronous CDC FIFOs, and 180nm 6T SRAM design.',
        topics: ['RV32IM OoO Core', 'GPU Crossbar / PCIe', 'AMBA AXI/AHB/APB', '180nm 6T SRAM']
      },
      {
        id: 'pillar-wireless',
        title: 'Intelligent Wireless & O-RAN',
        color: 'green',
        icon: 'wireless',
        summary:
          'LLM-assisted and causal reinforcement learning on the O-RAN RIC paired with DSIC mechanism design for truthful, SLA-enforced 5G NR and 6G network slicing.',
        topics: ['O-RAN RIC', 'Causal RL & DSIC', '5G NR Slicing', 'OpenAirInterface']
      },
      {
        id: 'pillar-mlsys',
        title: 'ML Systems & GPU Inference',
        color: 'yellow',
        icon: 'kernel',
        summary:
          'Fused Triton FlashAttention-2 kernels, vLLM-style PagedAttention KV-cache managers with copy-on-write prefix sharing, and hardware-aware roofline profiling.',
        topics: ['Triton Kernels', 'FlashAttention-2', 'PagedAttention', 'CUDA / vLLM']
      },
      {
        id: 'pillar-sigsec',
        title: 'Signal Processing, Bio-Circuits & Security',
        color: 'red',
        icon: 'security',
        summary:
          'Zero-day network intrusion detection (IEEE ICIECS), CKKS Fully Homomorphic Encryption for biometric matching, LTspice/MATLAB genetic circuit modeling, and time-frequency DSP.',
        topics: ['IEEE ICIECS IDS', 'CKKS / FHE', 'LTspice Bio-Circuits', 'DSP & Speech']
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
        title: 'Network Slicing for Efficient Resource Allocation in 5G NR via LLM & Causal RL',
        authors: ['Prashant Mishra'],
        mentor: 'Prof. Dibbendu Roy (IIT Indore)',
        venue: 'M.Tech Thesis · Dec. 2025 – Present (IIT Indore)',
        status: 'Ongoing Thesis',
        statusTone: 'blue',
        topic: 'Wireless & O-RAN',
        tags: ['O-RAN RIC', 'Causal RL', '5G NR', 'LLM Policy Engine', 'OpenAirInterface', 'srsRAN'],
        highlights: [
          'LLM-assisted Near-RT & Non-RT RIC orchestration',
          'Causal RL for dynamic Resource Block (RB) allocation across slices',
          'Paired with DSIC Myerson + Q-Learning PRB frontier (ρ = 0.00 IC slack at 0.55 load)'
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
            detail: 'LLM policy engine · Causal RL · RAG & xApp SDK'
          },
          {
            label: 'Target',
            color: 'red',
            detail: '5G NR · Dynamic RB / PDCP / RLC slicing · QoS enforcement'
          }
        ],
        tldr:
          'Ongoing M.Tech thesis at IIT Indore combining an LLM-assisted framework with causal reinforcement learning for adaptive 5G NR Resource Block allocation on the O-RAN RIC.',
        abstract:
          'Ongoing M.Tech thesis (Dec. 2025 – Present) advised by Prof. Dibbendu Roy at IIT Indore. Develops an LLM-assisted framework and causal reinforcement-learning pipeline for dynamic Resource Block (RB) allocation across 5G NR network slices on the O-RAN RIC, integrating OpenAirInterface and srsRAN simulation environments. Accompanying incentive-learning work pairs Dominant-Strategy Incentive-Compatible (DSIC) Myerson critical-value payments with tabular Q-learning across URLLC, eMBB, and mMTC slices.',
        doi: null,
        links: {
          code: 'https://github.com/starkgit91/Network-Slicing-for-Efficient-Resource-Allocation-of-5G-NR-using-LLM-and-Causal-AI',
          report: null,
          paper: null,
          pdf: null
        },
        bibtex:
          '@misc{mishra2026oranllm,\n' +
          '  title  = {Network Slicing for Efficient Resource Allocation in 5G NR via LLM and Causal RL},\n' +
          '  author = {Mishra, Prashant},\n' +
          '  year   = {2026},\n' +
          '  note   = {Ongoing M.Tech Thesis advised by Prof. Dibbendu Roy, Indian Institute of Technology Indore}\n' +
          '}'
      },
      {
        id: 'pub-attention-report',
        year: 2026,
        yearGroup: '2026',
        title: 'Benchmarking Attention Mechanisms for GPU Inference: FlashAttention-2 & PagedAttention',
        authors: ['Prashant Mishra'],
        mentor: 'Prof. Dibbendu Roy (AMD Collaboration)',
        venue: 'AMD Collaboration Technical Study · Jul. – Sept. 2026',
        status: 'Technical Report',
        statusTone: 'green',
        topic: 'Systems',
        tags: ['Triton', 'FlashAttention-2', 'PagedAttention', 'CUDA / vLLM', 'AMD Collaboration'],
        highlights: [
          '5.3x attention speedup · 10.6x end-to-end layer acceleration',
          '98.4% workspace reduction (3272 MB -> 52 MB) · 4x context windows',
          '97% KV-cache utilization · 26x memory reduction · 7x concurrent sequences',
          '49 FlashAttention + 20 PagedAttention + 84 JSON-verified claims (RTX 5070 harness)'
        ],
        tldr:
          'AMD Collaboration study and open RTX 5070 benchmark suite accelerating LLM inference via fused Triton FlashAttention-2 kernels and vLLM-style copy-on-write PagedAttention KV-cache management.',
        abstract:
          'Completed under Prof. Dibbendu Roy (AMD Collaboration, Jul. – Sept. 2026) alongside a reproducible RTX 5070 (sm_120) verification suite. Combines FlashAttention, fused Triton GPU kernels, GQA/MQA training studies, and a vLLM-style paged KV-cache manager with copy-on-write prefix sharing—achieving 5.3x attention speedup, 10.6x end-to-end layer acceleration, 98.4% attention workspace reduction (3272 MB to 52 MB), 4x longer context windows, 97% KV-cache utilization, 26x memory reduction, and 7x concurrent sequences. Open suite checks pass 49 FlashAttention correctness tests, 20 PagedAttention tests, and 84 JSON-derived claims.',
        doi: null,
        links: {
          code: 'https://github.com/starkgit91/Speeding-Up-Attention-Mechanism',
          report: 'https://github.com/starkgit91/Speeding-Up-Attention-Mechanism/blob/main/REPORT.md',
          paper: null,
          pdf: null
        },
        bibtex:
          '@techreport{mishra2026attention,\n' +
          '  title       = {Benchmarking Attention Mechanisms for GPU Inference: FlashAttention-2 and PagedAttention},\n' +
          '  author      = {Mishra, Prashant},\n' +
          '  year        = {2026},\n' +
          '  institution = {IIT Indore · AMD Collaboration Technical Study},\n' +
          '  url         = {https://github.com/starkgit91/Speeding-Up-Attention-Mechanism}\n' +
          '}'
      },
      {
        id: 'pub-genetic-circuits-iitk',
        year: 2024,
        yearGroup: '2024',
        title: 'Circuit Modeling & Neural Control of Genetic Regulatory Networks',
        authors: ['Prashant Mishra'],
        mentor: 'Prof. Abhilash Patel (IIT Kanpur)',
        venue: 'IIT Kanpur Research Internship · May – Jul. 2024',
        status: 'Research Internship',
        statusTone: 'green',
        topic: 'AI & ML',
        tags: ['LTspice', 'MATLAB', 'Genetic Circuits', 'Neural ODEs', 'RL Control', 'IIT Kanpur'],
        highlights: [
          'Equivalent electrical circuit models of genetic regulatory networks',
          'Circuit simulation, parameter optimization & validation in LTspice and MATLAB',
          'Paired with Neural ODE approximations & RL stability controllers'
        ],
        bulletPoints: [
          'Developed equivalent electrical circuit models of genetic regulatory networks directly from mathematical biochemical dynamics.',
          'Performed circuit simulation, parameter optimization, and behavioral validation using LTspice and MATLAB.',
          'Modeled first- and second-order biological behaviors (gene regulators, toggle switches, oscillators) using Neural ODEs.',
          'Implemented RL-based controllers with custom time-response accuracy cost functions for dynamic stability optimization.'
        ],
        tldr:
          'IIT Kanpur summer research internship (May – Jul. 2024) translating genetic regulatory dynamics into validated LTspice/MATLAB equivalent circuits alongside Neural ODE and RL stability control.',
        abstract:
          'Completed at IIT Kanpur (May – Jul. 2024) under the mentorship of Prof. Abhilash Patel. Derived equivalent electrical circuit models of synthetic genetic regulatory networks from mathematical rate dynamics and performed parameter optimization and behavioral validation in LTspice and MATLAB, complemented by Neural ODE and reinforcement-learning stability controller experiments for toggle switches and oscillators.',
        doi: null,
        links: {
          code: null,
          report: null,
          paper: null,
          pdf: null
        },
        bibtex: null
      },
      {
        id: 'pub-zero-day-ieee',
        // Exact IEEE publication year, co-authors, and DOI have not yet been verified
        // from IEEE Xplore / public indexes; keep null until confirmed.
        year: null,
        yearGroup: 'Proceedings & Prior Studies',
        title: 'Zero-Day Attack Detection Using Machine Learning',
        authors: ['Prashant Mishra'],
        mentor: null,
        venue: 'International Conference on Intelligent Electronics & Computational Systems (IEEE ICIECS)',
        status: 'IEEE Conference',
        statusTone: 'red',
        topic: 'Security & ML',
        tags: ['IEEE ICIECS', 'Ensemble Learning', 'Anomaly Detection', 'Network Security', 'Python'],
        highlights: [
          'Published at IEEE International Conference on Intelligent Electronics & Computational Systems',
          'Signature-free zero-day traffic anomaly scoring via ensemble + unsupervised ML'
        ],
        tldr:
          'IEEE ICIECS conference paper proposing an ML intrusion detection framework combining ensemble classifiers and unsupervised anomaly scoring to flag unseen zero-day traffic without signature databases.',
        abstract:
          'Published in the IEEE International Conference on Intelligent Electronics & Computational Systems (ICIECS). Proposes a machine-learning framework for detecting zero-day cyberattacks in network traffic by combining ensemble classifiers with unsupervised anomaly scoring to identify previously unseen attack patterns without relying on prior signature databases.',
        doi: null,
        links: {
          code: null,
          report: null,
          paper: null,
          pdf: 'https://drive.google.com/file/d/1HlPTP7DN88RYV-5-2_TvTsAl6WSCQGdv/view?usp=sharing'
        },
        bibtex: null
      }
    ],

    projects: [
      {
        id: 'riscv32-ooo-pipelined-processor-design',
        title: 'RV32IM Out-of-Order & Pipelined RISC-V Processor',
        subtitle: 'Two-Issue RV32IM_Zicsr_Zifencei Core + 5-Stage Pipelined Lineage',
        category: 'Hardware & RTL',
        color: 'blue',
        featuredOnHome: true,
        featuredPrimary: true,
        diagramKey: 'riscv-ooo',
        language: 'Verilog / SystemVerilog',
        stars: 0,
        updated: '2026-11',
        summary:
          'Originated as a B.Tech 32-bit 5-stage pipelined RISC-V datapath under Prof. Phani Krishna (Jan. – Apr. 2024, verified via C++ AMD Vitis HLS testbenches in Cadence Xcelium/GTKWave) and evolved into a custom two-issue RV32IM_Zicsr_Zifencei out-of-order superscalar core with register renaming, ROB, AXI wrapper, and timer interrupts.',
        architecture: [
          'Two-wide fetch, dispatch, issue, completion, and in-order ROB retirement (evolving from 5-stage IF/ID/EX/MEM/WB pipeline)',
          '4R/2W physical register file with speculative/committed rename maps, oldest-ready scheduler & 2 integer lanes + mul/div',
          'Tagged BTB + 2-bit PHT branch predictor, hazard/forwarding logic, cancel/drain traps, CSR & ordered LSU',
          'Verified with C++ testbenches (AMD Vitis HLS), Cadence Xcelium/GTKWave waveforms & automated architectural regressions'
        ],
        metrics: [
          '15 regression groups pass: 755,125 checks, 0 failures',
          '135 / 135 ACT4-derived self-checking ELFs pass',
          'Cadence Xcelium · AMD Vitis HLS · GTKWave'
        ],
        caveat:
          '1 ACT4 JAL test exceeds the 64 KiB RAM footprint (documented coverage gap); Vivado Artix-7 target spec only—no physical bitstream timing closure claimed.',
        tags: ['RISC-V RV32IM', 'Out-of-Order', 'Verilog', 'Cadence Xcelium', 'AMD Vitis HLS', 'GTKWave'],
        repoUrl: 'https://github.com/starkgit91/riscv32-ooo-pipelined-processor-design',
        relatedPublicationId: null
      },
      {
        id: 'Speeding-Up-Attention-Mechanism',
        title: 'Benchmarking Attention Mechanisms for GPU Inference',
        subtitle: 'AMD Collaboration · Triton FlashAttention-2 & PagedAttention',
        category: 'ML Systems',
        color: 'yellow',
        featuredOnHome: true,
        featuredPrimary: false,
        diagramKey: 'attention-paged',
        language: 'Python / Triton / CUDA',
        stars: 0,
        updated: '2026-09',
        summary:
          'AMD Collaboration under Prof. Dibbendu Roy (Jul. – Sept. 2026) plus an open RTX 5070 (sm_120) verification suite optimizing LLM inference with FlashAttention, fused Triton GPU kernels, GQA/MQA training, and a vLLM-style PagedAttention KV-cache manager with copy-on-write prefix sharing.',
        architecture: [
          'Fused FlashAttention-2 Triton kernel eliminating N x N HBM workspace allocation (3272 MB down to 52 MB)',
          'vLLM-style PagedAttention block pool, block tables, and copy-on-write sharing reaching 97% KV-cache utilization',
          '3-seed GPT training study comparing MHA, GQA, and MQA with automated JSON-claim verification (verify_report.py)'
        ],
        metrics: [
          '5.3x attention speedup · 10.6x layer acceleration',
          '98.4% workspace cut (3272->52 MB) · 4x context',
          '26x KV memory cut · 7x concurrent seqs · 69 unit checks'
        ],
        caveat: null,
        tags: ['Triton', 'FlashAttention-2', 'PagedAttention', 'CUDA / vLLM', 'AMD Collaboration', 'RTX 5070'],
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
        subtitle: 'VOQ Crossbar, Arbiters & CDAC GPU Interconnect Track',
        category: 'Hardware & RTL',
        color: 'blue',
        featuredOnHome: true,
        featuredPrimary: false,
        diagramKey: 'crossbar-voq',
        language: 'SystemVerilog',
        stars: 1,
        updated: '2026-09',
        summary:
          'Parameterizable SystemVerilog GPU crossbar interconnect integrating multiplexers, round-robin arbiters, Virtual Output Queues (VOQs), and FIFOs, validated with randomized and VOQ-targeted SystemVerilog testbenches alongside AMD RDNA/CDNA and CDAC GPU interconnect architecture studies.',
        architecture: [
          'crossbar_voq.sv fabric with virtual output queues mitigating head-of-line blocking',
          'Dedicated randomized (tb_crossbar_random.sv) and VOQ (tb_crossbar_voq.sv) testbenches',
          'Documented microarchitecture and AMD RDNA/CDNA on-chip interconnect analysis'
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
        subtitle: 'B.Tech Thesis · Prof. Phani Krishna (Dec. 2024 – Apr. 2025)',
        category: 'AI & ML',
        color: 'green',
        featuredOnHome: true,
        featuredPrimary: false,
        diagramKey: 'ssl-classifier',
        language: 'Python / PyTorch',
        stars: 0,
        updated: '2026-01',
        summary:
          'B.Tech Thesis at NIT Andhra Pradesh advised by Prof. Phani Krishna addressing severe class imbalance in ODIR-5K multi-label retinal imaging (5,000 images, 8 classes) by pairing InceptionV3 and ResNet backbones with SimCLR self-supervised pretraining and Class-Balanced, Focal, and LDAM losses.',
        architecture: [
          'Evaluated InceptionV3, ResNet-50, and VGG16 across Class-Balanced, Focal, and LDAM objectives',
          'SimCLR self-supervised representation pretraining combined with rare-class oversampling & augmentation',
          'End-to-end training & evaluation pipeline on 5,000 ODIR-5K fundus images'
        ],
        metrics: [
          'InceptionV3 + SimCLR SSL: 79.8% F1 · 76.5% mAP · 66.7% Rare Recall',
          'ResNet-50 + CB: 76.9% F1 · 73.4% mAP · 63.3% Rare Recall',
          '63% relative improvement on minority classes'
        ],
        caveat: null,
        tags: ['PyTorch', 'InceptionV3', 'SimCLR SSL', 'ResNet-50', 'ODIR-5K', 'Medical Imaging'],
        repoUrl: 'https://github.com/starkgit91/Multilabel-AI-Classifier',
        relatedPublicationId: null
      },
      {
        id: 'FIFO-RTL2GDS-II',
        title: 'Dual-Clock Asynchronous FIFO: RTL to GDSII Flow',
        subtitle: '2-FF CDC Synchronizers, Synthesis & Gate-Level Netlist',
        category: 'Hardware & RTL',
        color: 'blue',
        featuredOnHome: false,
        featuredPrimary: false,
        diagramKey: 'async-fifo',
        language: 'Verilog / SystemVerilog',
        stars: 0,
        updated: '2026-08',
        summary:
          'Digital IC Design project (Mar. – May 2026) designing a dual-clock asynchronous FIFO in Verilog RTL with Gray-coded pointers, two-flip-flop CDC synchronizers, synthesis and gate-level netlist generation, and ASIC design flow exploration alongside Vivado simulation waveforms.',
        architecture: [
          'Modular RTL split across async_fifo.sv/.v, two_ff_sync.v, fifo_empty.v, fifo_full.v, and fifo_mem.v',
          'Gray-code read/write pointer crossing to prevent metastability corruption across WCLK/RCLK domains',
          'Completed synthesis, gate-level netlist generation, and Vivado verification waveforms (fifo_simulation.pdf)'
        ],
        metrics: [
          'RTL synthesis & gate-level netlist verified',
          'Asynchronous full/empty boundary waveforms (tb_async_fifo.v)'
        ],
        caveat:
          'Public GitHub repository contains Verilog/SystemVerilog RTL and Vivado simulation waveforms rather than physical GDS-II signoff metrics.',
        tags: ['Verilog', 'SystemVerilog', 'CDC', 'Async FIFO', 'ASIC Flow', 'Vivado'],
        repoUrl: 'https://github.com/starkgit91/FIFO-RTL2GDS-II',
        relatedPublicationId: null
      },
      {
        id: 'cmos-4x4-sram',
        title: 'CMOS 4x4 Static RAM Schematic & Simulation',
        subtitle: '6T SRAM Array & Peripheral Circuits · 180nm Cadence Virtuoso',
        category: 'Hardware & RTL',
        color: 'blue',
        featuredOnHome: false,
        featuredPrimary: false,
        diagramKey: 'sram-6t',
        language: 'Cadence Virtuoso (TCL 180nm)',
        stars: 0,
        updated: '2025-11',
        summary:
          'IIT Indore M.Tech VLSI project (Aug. – Nov. 2025) designing a CMOS 6T Static RAM array with precharge circuitry, write drivers, sense amplifiers, row/column decoders, and column multiplexers simulated in Cadence Virtuoso (TCL 180nm).',
        architecture: [
          'Designed 4x1 array of 6T SRAM cells integrated into a 4x4 CMOS Static RAM architecture',
          'Implemented peripheral circuitry: precharger, write drivers, differential sense amplifiers, decoders, and column mux',
          'Executed transistor-level simulations in Cadence Virtuoso (TCL 180nm) to verify functional read, write, and hold modes'
        ],
        metrics: [
          'Cadence Virtuoso (TCL 180nm) simulation',
          'Verified Read, Write & Hold memory operations',
          'Aug. 2025 – Nov. 2025 · IIT Indore'
        ],
        caveat:
          'Academic transistor-level schematic and simulation project in Cadence Virtuoso; no public GitHub repository published.',
        tags: ['6T SRAM', 'Cadence Virtuoso', '180nm CMOS', 'Sense Amplifier', 'VLSI Design'],
        repoUrl: null,
        relatedPublicationId: null
      },
      {
        id: 'SoC_Protocols',
        title: 'On-Chip SoC Protocol Design & Implementation',
        subtitle: 'UART, SPI, I2C & AMBA AXI / AHB / APB in SystemVerilog',
        category: 'Hardware & RTL',
        color: 'blue',
        featuredOnHome: false,
        featuredPrimary: false,
        diagramKey: 'soc-amba',
        language: 'SystemVerilog',
        stars: 0,
        updated: '2026-10',
        summary:
          'Embedded Systems project (Jan. – Apr. 2025) designing, synthesizing, and functionally verifying UART, SPI, and I2C peripheral interfaces alongside AMBA AXI, AHB, and APB on-chip communication buses in SystemVerilog.',
        architecture: [
          'Designed and synthesized UART, SPI, and I2C serial communication controllers in SystemVerilog',
          'Implemented AMBA AXI, AHB, and APB bus protocols connecting processor, memory, and peripheral subsystems',
          'Built RTL testbenches validating protocol transactions, valid/ready handshaking, bus timing, and data integrity'
        ],
        metrics: [
          'UART · SPI · I2C Peripheral Controllers',
          'AMBA AXI / AHB / APB Bus Verification'
        ],
        caveat: null,
        tags: ['SystemVerilog', 'AMBA AXI', 'AHB / APB', 'UART / SPI / I2C', 'SoC Design'],
        repoUrl: 'https://github.com/starkgit91/SoC_Protocols',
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
        subtitle: 'IIT Indore CV Project · Prof. Vivek Kanhangad (Jan. – Apr. 2025)',
        category: 'Security & ML',
        color: 'red',
        featuredOnHome: false,
        featuredPrimary: false,
        diagramKey: null,
        language: 'Python / PyTorch',
        stars: 0,
        updated: '2026-09',
        summary:
          'Computer Vision study at IIT Indore under Prof. Vivek Kanhangad (Jan. – Apr. 2025) implementing and analyzing CryptoFace (CVPR 2025) for end-to-end CKKS Fully Homomorphic Encrypted face recognition with CryptoFaceNet parallel patch CNNs, HerPN polynomial activations, and polynomial L2-norm approximations.',
        architecture: [
          'CryptoFaceNet parallel shallow patch CNNs reducing FHE multiplicative depth without raw biometric exposure',
          'HerPN polynomial activation replacements and polynomial L2 normalization',
          'Trained with ArcFace and Jigsaw Puzzle auxiliary losses (+8.8% accuracy / 7x speedup reported vs baseline)'
        ],
        metrics: [
          '7x encrypted inference speedup · +8.8% accuracy vs baselines',
          'Includes seminar analysis & presentation (ESE 2)'
        ],
        caveat:
          'Presented strictly as an implementation and analysis study of CryptoFace (CVPR 2025); Table 1 reference accuracy/latency benchmarks in the repo belong to the original CVPR 2025 paper.',
        tags: ['CKKS / FHE', 'CryptoFace', 'Privacy-Preserving ML', 'PyTorch', 'IIT Indore'],
        repoUrl: 'https://github.com/starkgit91/Cryptoface-Encrypted-Face-Recognition-using-FHE',
        relatedPublicationId: null
      },
      {
        id: 'shl-assessment-recommender',
        title: 'Conversational SHL Assessment Recommender',
        subtitle: 'FastAPI + BM25 + Groq LLM Agent (Jun. – Jul. 2026)',
        category: 'AI & ML',
        color: 'yellow',
        featuredOnHome: false,
        featuredPrimary: false,
        diagramKey: null,
        language: 'Python / FastAPI',
        stars: 0,
        updated: '2026-07',
        summary:
          'Stateless FastAPI conversational agent (Jun. – Jul. 2026) that clarifies, recommends, and compares SHL psychometric assessments across 8-turn dialogues, pairing from-scratch BM25 retrieval and Groq LLM orchestration with deterministic catalog fallback, Recall@10/groundedness evaluation, and pytest coverage.',
        architecture: [
          'Stateless FastAPI backend (main.py) with Docker, Render, and Railway deployment specs',
          'From-scratch BM25 retrieval paired with Groq API LLM orchestration and deterministic catalog fallback',
          'Automated evaluation suite (evaluation.py) tracking Recall@10, groundedness, and schema compliance'
        ],
        metrics: [
          '~500 ms Groq API avg latency (<3s target)',
          '20-item repo catalog (100+ catalog spec) · pytest suite (test_main.py)'
        ],
        caveat: null,
        tags: ['FastAPI', 'BM25 Retrieval', 'Groq API', 'pytest', 'Railway / Docker'],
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
        repoUrl: null,
        relatedPublicationId: null
      }
    ],

    teachingAndService: [
      {
        id: 'teaching-ta-iiti',
        verified: true,
        role: 'Graduate Teaching Assistant — Digital System Design Lab',
        organization: 'IIT Indore',
        period: '2025 – Present',
        color: 'green',
        summary:
          'Teaching Assistant for the Digital System Design Laboratory at IIT Indore, supporting laboratory instruction, project mentoring, and hardware design evaluation.',
        highlights: [
          'Supervised student projects on RTL Design on Xilinx FPGA',
          'Guided schematic capture and verification in CMOS Circuit Design'
        ]
      },
      {
        id: 'service-ai-robotics-club',
        verified: true,
        role: 'Joint Secretary & Workshop Instructor',
        organization: 'AI & Robotics Club · NIT Andhra Pradesh',
        period: 'Dec. 2021 – Nov. 2023',
        color: 'blue',
        summary:
          'Served as Joint Secretary and core technical presenter for the AI & Robotics Club at NIT Andhra Pradesh. Delivered hands-on workshops on Computer Vision, Reinforcement Learning, and embedded robotics, and mentored undergraduate teams for Smart India Hackathon and Neural Nexus.',
        highlights: [
          'Conducted hands-on workshops on Computer Vision, RL, and robotics mechanisms',
          'Mentored student teams for Smart India Hackathon and Neural Nexus'
        ]
      },
      {
        id: 'service-cp-mentoring',
        verified: true,
        role: 'Algorithmic Problem Solving & Open Solutions',
        organization: 'Codeforces (Prashantsubmits / thetwoface) · Open C++ Archives',
        period: 'Ongoing',
        color: 'yellow',
        summary:
          'Active competitive programmer rated Specialist (1507) on Codeforces with Global Rank 831 in Codeforces Round 1043 (Div. 2), 700+ problems solved under Prashantsubmits (1,000+ across archives), maintaining open-source C++ algorithm repositories.',
        highlights: [
          'Global Rank 831 in Codeforces Round 1043 (Div. 2) · Specialist (1507)',
          'Public C++ reference solutions in Codeforces-Solutions & neetcode-submissions'
        ]
      }
    ],

    timeline: [
      {
        id: 'tl-cdac-intern',
        period: 'June 2026 – Present',
        title: 'Intern — GPU Architecture & On-Chip Interconnects',
        institution: 'Centre for Development of Advanced Computing (CDAC)',
        category: 'Research',
        highlight: 'Crossbars · Arbiters · PCIe Round-Robin Scheduling',
        color: 'blue',
        description:
          'Analyzing crossbar interconnects, multiplexers, arbiters, FIFOs, and round-robin arbitration and scheduling for PCIe lanes, alongside GPU architecture and on-chip interconnects linking compute units, cache, and memory subsystems.'
      },
      {
        id: 'tl-iiti-ta',
        period: '2025 – Present',
        title: 'Teaching Assistant — Digital System Design Lab',
        institution: 'IIT Indore',
        category: 'Teaching',
        highlight: 'RTL Design on Xilinx FPGA · CMOS Circuit Design',
        color: 'green',
        description:
          'Serving as Graduate Teaching Assistant for the Digital System Design Lab at IIT Indore, mentoring laboratory projects spanning RTL Design on Xilinx FPGA and CMOS Circuit Design.'
      },
      {
        id: 'tl-iiti-mtech',
        period: '2025 – Present',
        title: 'M.Tech in Communication & Signal Processing',
        institution: 'IIT Indore',
        category: 'Education',
        highlight: 'CGPA 8.88 / 10 · Roll No. 2502102014',
        color: 'blue',
        description:
          'Specializing in VLSI and Digital IC Design, Computer Architecture, Wireless Communications, and Machine Learning. M.Tech Thesis (Dec. 2025 – Present, Advisor: Prof. Dibbendu Roy) investigates LLM-assisted and causal RL 5G NR network slicing.'
      },
      {
        id: 'tl-gate-2025',
        period: '2025',
        title: 'GATE 2025 — Electronics & Communication Engineering',
        institution: 'National Graduate Aptitude Test',
        category: 'Milestone',
        highlight: 'All India Rank 1297 · First Attempt',
        color: 'yellow',
        description:
          'Qualified GATE 2025 in Electronics & Communication Engineering (ECE) on first attempt with All India Rank 1297, earning admission to IIT Indore.'
      },
      {
        id: 'tl-iitk-intern',
        period: 'May 2024 – Jul. 2024',
        title: 'Research Intern — Genetic Regulatory Networks',
        institution: 'IIT Kanpur (Mentor: Prof. Abhilash Patel)',
        category: 'Research',
        highlight: 'LTspice · MATLAB · Neural ODEs',
        color: 'green',
        description:
          'Developed equivalent electrical circuit models of genetic regulatory networks from mathematical dynamics and performed circuit simulation, parameter optimization, and behavioral validation using LTspice and MATLAB alongside Neural ODE/RL studies.'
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
          'Completed B.Tech in EEE with a Minor in Artificial Intelligence. Served as Joint Secretary of the AI & Robotics Club (Dec. 2021 – Nov. 2023), placed 1st in Internal SIH 2024, designed a pipelined RISC-V processor, and completed B.Tech Thesis under Prof. Phani Krishna on ODIR-5K self-supervised learning.'
      },
      {
        id: 'tl-cbse-2020',
        period: '2020',
        title: 'Senior Secondary (Class XII)',
        institution: 'CBSE Board',
        category: 'Education',
        highlight: '89.8% · Followed by JEE Mains 2021 Top Percentile',
        color: 'yellow',
        description:
          'Completed Senior Secondary education under CBSE with 89.8%, and subsequently qualified JEE Mains 2021 in the top percentile among 1,200,000 candidates.'
      }
    ],

    achievements: {
      stats: [
        { value: '8.88 / 10', label: 'CGPA at IIT Indore (M.Tech)', color: 'blue' },
        { value: 'AIR 1297', label: 'GATE 2025 (ECE)', color: 'red' },
        { value: 'Top 10', label: 'India · Accenture AIC 2026', color: 'green' },
        { value: '1507', label: 'Codeforces Specialist · Rank 831', color: 'yellow' }
      ],
      honors: [
        {
          title: 'GATE 2025 (ECE) — All India Rank 1297',
          detail: 'Qualified GATE Electronics & Communication Engineering on first attempt with AIR 1297, securing admission to IIT Indore.',
          color: 'blue'
        },
        {
          title: 'IIT Indore M.Tech Academic Standing (8.88 / 10)',
          detail: 'Maintaining 8.88 / 10 CGPA in Communication & Signal Processing (Roll No. 2502102014) alongside Digital System Design Lab TAship.',
          color: 'green'
        },
        {
          title: 'IEEE ICIECS Publication & ICC 2027 Working Manuscript',
          detail: 'Published zero-day ML attack detection paper in IEEE International Conference on Intelligent Electronics & Computational Systems (ICIECS) and co-authored ICC 2027 working paper on truthful RAN slicing.',
          color: 'red'
        },
        {
          title: 'JEE Mains 2021 — Top Percentile (1,200,000 Candidates)',
          detail: 'Qualified and secured top percentile in JEE Mains 2021 among 1.2M national candidates.',
          color: 'blue'
        },
        {
          title: 'Competitive Programming — Specialist (1507) & Rank 831',
          detail: 'Rated Specialist (1507) on Codeforces (Prashantsubmits / thetwoface), achieving Global Rank 831 in Codeforces Round 1043 (Div. 2) with 700+ problems under Prashantsubmits (1,000+ across archives).',
          color: 'yellow'
        },
        {
          title: 'IIT Kanpur Research Internship (May – Jul. 2024)',
          detail: 'Selected under Prof. Abhilash Patel to build and validate LTspice/MATLAB equivalent electrical circuit models of genetic regulatory networks.',
          color: 'green'
        }
      ],
      hackathons: [
        {
          title: 'Accenture Hackathon — Top 10 in India',
          subtitle: 'Invited to AIC 2026 · Digital-Twin Solution',
          color: 'blue',
          description:
            'Qualified among the Top 10 teams nationwide in India and invited to Accenture Innovation Challenge (AIC) 2026 for a Digital-Twin engineering solution.'
        },
        {
          title: 'Databricks Hackathon — AQI-Rakshak',
          subtitle: 'IIT Indore · Medallion, Mosaic AI & MLflow',
          color: 'green',
          description:
            'Built the AQI-Rakshak air-quality intelligence pipeline on Databricks Lakehouse using Medallion architecture, Mosaic AI, and MLflow at IIT Indore.'
        },
        {
          title: 'Smart India Hackathon (SIH 2024)',
          subtitle: '1st Place (Internal SIH 2024) · NIT Andhra Pradesh',
          color: 'red',
          description:
            'Secured First Place in Internal Smart India Hackathon 2024 and represented NIT Andhra Pradesh with an ML-driven real-time anomaly detection system.'
        },
        {
          title: 'AI & Robotics Club · Neural Nexus Prototype',
          subtitle: 'Joint Secretary (Dec. 2021 – Nov. 2023) · NIT AP',
          color: 'yellow',
          description:
            'Served as Joint Secretary and workshop lead on computer vision, RL, and robotics while spearheading the Neural Nexus autonomous vehicle prototype.'
        }
      ],
      competitiveProgramming: {
        platform: 'Codeforces',
        handle: 'Prashantsubmits / thetwoface',
        rank: 'Specialist',
        rating: 1507,
        bestContestRank: 'Global Rank 831 · Round 1043 (Div. 2)',
        problemsSolved: '1000+',
        profileUrl: 'https://codeforces.com/profile/thetwoface',
        standingsUrl:
          'https://codeforces.com/contest/2153/standings/participant/221008623#p221008623',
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
          'Rated Specialist (1507) on Codeforces with Global Rank 831 in Codeforces Round 1043 (Div. 2) and 700+ problems solved under Prashantsubmits (1,000+ across open C++ archives)—spanning dynamic programming, graphs, segment trees, and combinatorics.'
      }
    },

    beyondResearch: [
      {
        id: 'beyond-chess',
        title: 'Chess',
        subtitle: 'Strategic Calculation & Endgame Discipline',
        color: 'blue',
        icon: 'chess',
        summary:
          'Avid chess player drawn to tactical calculation, positional endgames, and resource trade-offs under time pressure.'
      },
      {
        id: 'beyond-f1',
        title: 'Formula 1',
        subtitle: 'Telemetry, Strategy & Aerodynamics',
        color: 'red',
        icon: 'f1',
        summary:
          'Formula 1 enthusiast following race-pace strategy, tire degradation windows, telemetry engineering, and powertrain efficiency.'
      },
      {
        id: 'beyond-aviation',
        title: 'Aviation',
        subtitle: 'Flight Systems & Avionics Engineering',
        color: 'yellow',
        icon: 'aviation',
        summary:
          'Aviation enthusiast fascinated by flight mechanics, avionics architectures, airspace navigation, and safety-critical control systems.'
      }
    ],

    coursework: [
      {
        id: 'coursework-math',
        title: 'Mathematics',
        color: 'blue',
        items: [
          'Linear Algebra',
          'Calculus',
          'Differential Equations',
          'Numerical Methods',
          'Probability Theory'
        ]
      },
      {
        id: 'coursework-cse-ece',
        title: 'Computer Science & Electronics',
        color: 'green',
        items: [
          'Data Structures & Algorithms',
          'Computer Organization & Architecture',
          'Digital Logic Design',
          'Operating Systems',
          'Digital IC Design',
          'Embedded Systems',
          'Parallel Computing',
          'Microprocessors',
          'Hardware Modelling in Verilog',
          'Computer Networks',
          'Semiconductor Physics',
          'Analog Electronics',
          'Digital Circuits',
          'Linear IC',
          'Information & Coding Theory',
          'Digital Signal Processing',
          'Optimization Techniques',
          'Machine Learning',
          'Detection and Estimation Theory',
          'Game Theory',
          'Wireless Communication',
          'Image Processing',
          'Speech Recognition',
          'Time-Frequency Analysis'
        ]
      }
    ],

    skills: [
      {
        id: 'skill-hardware',
        title: 'Hardware Design, SoC & VLSI',
        color: 'blue',
        icon: 'cpu',
        items: [
          'Verilog / SystemVerilog',
          'RISC-V (RV32IM)',
          'Out-of-Order Microarchitecture',
          'RTL Design & Verification',
          'AMBA (AXI, AHB, APB)',
          'UART / SPI / I2C',
          'Static Timing Analysis (STA)',
          'ASIC / FPGA Design Flow',
          'Cadence Virtuoso (180nm)',
          'Cadence Xcelium & GTKWave',
          'Vivado & Yosys',
          'LTspice'
        ]
      },
      {
        id: 'skill-signal',
        title: 'Signal Processing & Wireless',
        color: 'red',
        icon: 'signal',
        items: [
          '5G NR / O-RAN RIC',
          'Digital Signal Processing',
          'OFDM & MIMO',
          'Detection & Estimation Theory',
          'Information & Coding Theory',
          'Game Theory',
          'OpenAirInterface / srsRAN',
          'MATLAB',
          'GNU Radio'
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
          'CUDA / vLLM',
          'FlashAttention / PagedAttention',
          'Reinforcement Learning',
          'LLM Inference & AI Agents',
          'Quantization & Fine-Tuning',
          'TensorFlow / scikit-learn',
          'Databricks / MLflow / Mosaic AI'
        ]
      },
      {
        id: 'skill-tools',
        title: 'Languages & Engineering',
        color: 'yellow',
        icon: 'code',
        items: [
          'C / C++',
          'Embedded C',
          'Python',
          'FastAPI / React / MongoDB',
          'Git / GitHub',
          'Linux / Bash / GNU-GCC',
          'Docker / Railway',
          'SQL / Databases',
          'Competitive Programming'
        ]
      }
    ],

    navigation: {
      brandName: 'Prashant Mishra',
      resumeLabel: 'CV / Resume',
      resumeUrl: 'assets/PrashantMishra_CV.pdf',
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
          { label: 'LinkedIn', href: 'https://www.linkedin.com/in/prashant-mishra-976708157/' },
          { label: 'Codeforces', href: 'https://codeforces.com/profile/thetwoface' },
          {
            label: 'CV PDF',
            href: 'assets/PrashantMishra_CV.pdf'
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
