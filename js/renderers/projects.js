/**
 * Systems & Open-Source Engineering Renderer
 * --------------------------------------------------------------------------
 * Renders featured system showcase card, compact homepage 2x2 showcase,
 * full filterable + searchable engineering portfolio (projects.html),
 * 9 legible inline microarchitecture SVGs (9.5px-12px in 520x186 viewBox),
 * click-to-enlarge <dialog id="diagramDialog" class="diagram-dialog">,
 * and #proj-... permalink copy buttons.
 */
(function (global) {
  'use strict';

  var Portfolio = (global.Portfolio = global.Portfolio || {});
  var dialogState = {
    dialog: null,
    titleEl: null,
    canvasEl: null,
    captionEl: null,
    closeBtn: null,
    lastTrigger: null
  };

  function getUtils() {
    if (Portfolio.utils) return Portfolio.utils;
    return {
      escapeHtml: function (v) {
        if (v === null || v === undefined) return '';
        return String(v)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;')
          .replace(/'/g, '&#39;');
      },
      sanitizeUrl: function (u) {
        return typeof u === 'string' ? u : '';
      },
      safeColor: function (c) {
        return c || 'blue';
      },
      getIconSvg: function () {
        return '';
      }
    };
  }

  function firstSentence(text) {
    if (!text) return '';
    var trimmed = String(text).trim();
    var parts = trimmed.split(/(?<!\b(?:Prof|Dr|Mr|Ms|Jan|Feb|Mar|Apr|Aug|Sept|Sep|Oct|Nov|Dec|e\.g|i\.e|vs|Fig|No))\.\s+(?=[A-Z0-9])/);
    var first = parts[0] || trimmed;
    if (first.slice(-1) !== '.') first += '.';
    return first;
  }

  function svgArrowRight(x1, y, x2, color) {
    var c = color || 'var(--border-strong)';
    var tip = x2;
    var base = x2 - 6;
    return (
      '<line x1="' + x1 + '" y1="' + y + '" x2="' + base + '" y2="' + y + '" stroke="' + c + '" stroke-width="1.5"/>' +
      '<polygon points="' + tip + ',' + y + ' ' + base + ',' + (y - 3.5) + ' ' + base + ',' + (y + 3.5) + '" fill="' + c + '"/>'
    );
  }

  function svgArrowLeft(x1, y, x2, color) {
    var c = color || 'var(--border-strong)';
    var tip = x2;
    var base = x2 + 6;
    return (
      '<line x1="' + x1 + '" y1="' + y + '" x2="' + base + '" y2="' + y + '" stroke="' + c + '" stroke-width="1.5"/>' +
      '<polygon points="' + tip + ',' + y + ' ' + base + ',' + (y - 3.5) + ' ' + base + ',' + (y + 3.5) + '" fill="' + c + '"/>'
    );
  }

  function svgDoubleArrow(x1, y, x2, color) {
    var c = color || 'var(--border-strong)';
    var leftBase = x1 + 6;
    var rightBase = x2 - 6;
    return (
      '<line x1="' + leftBase + '" y1="' + y + '" x2="' + rightBase + '" y2="' + y + '" stroke="' + c + '" stroke-width="1.5"/>' +
      '<polygon points="' + x1 + ',' + y + ' ' + leftBase + ',' + (y - 3.5) + ' ' + leftBase + ',' + (y + 3.5) + '" fill="' + c + '"/>' +
      '<polygon points="' + x2 + ',' + y + ' ' + rightBase + ',' + (y - 3.5) + ' ' + rightBase + ',' + (y + 3.5) + '" fill="' + c + '"/>'
    );
  }

  function svgBox(x, y, w, h, opts) {
    var o = opts || {};
    var fill = o.fill || 'var(--bg-canvas)';
    var stroke = o.stroke || 'var(--border-strong)';
    var sw = o.strokeWidth || 1.2;
    var dash = o.dash ? ' stroke-dasharray="' + o.dash + '"' : '';
    return (
      '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (o.rx || 6) + '" ' +
      'fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + sw + '"' + dash + '/>'
    );
  }

  function svgText(x, y, text, opts) {
    var o = opts || {};
    var anchor = o.anchor || 'middle';
    var rawSize = Number(o.size);
    var size = Number.isFinite(rawSize) ? Math.min(12, Math.max(9.5, rawSize)) : 10;
    var weight = o.weight || 600;
    var fill = o.fill || 'var(--ink-primary)';
    var font = o.mono ? 'var(--font-mono)' : 'var(--font-sans)';
    return (
      '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" ' +
      'font-family="' + font + '" font-size="' + size + '" font-weight="' + weight + '" fill="' + fill + '">' +
      getUtils().escapeHtml(text) +
      '</text>'
    );
  }

  var DIAGRAM_META = {
    'riscv-ooo': {
      title: 'RV32IM Two-Issue Out-of-Order Superscalar Pipeline',
      caption: '2-Issue OoO Pipeline: IF/BTB → Rename/4R2W PRF → Issue/ROB → 2×ALU + Mul/Div + LSU → In-Order Commit'
    },
    'attention-paged': {
      title: 'FlashAttention-2 SRAM Tiling and PagedAttention KV Block Pool',
      caption: 'Fused Triton SRAM tiling paired with vLLM-style virtual-to-physical KV block tables'
    },
    'oran-dsic': {
      title: 'DSIC Myerson Mechanism and RL O-RAN RIC Control Loop',
      caption: 'Closed-loop Near-RT RIC xApp coupling DSIC critical-value payments with Q-learning PRB control'
    },
    'crossbar-voq': {
      title: 'N by M GPU Crossbar Interconnect with Virtual Output Queues',
      caption: 'Per-destination VOQs eliminate head-of-line blocking across NxM arbitered switch fabric'
    },
    'async-fifo': {
      title: 'Dual-Clock Asynchronous FIFO with Two-Flip-Flop CDC Synchronizers',
      caption: 'Gray-coded read/write pointers crossing WCLK and RCLK domains through 2-FF CDC stages'
    },
    'sram-6t': {
      title: 'CMOS 4x4 6T Static RAM Array and Peripheral Circuits (180nm)',
      caption: 'Row/Col Decoders → 4x4 6T SRAM Cell Array → Precharge, Write Drivers & Differential Sense Amplifiers'
    },
    'soc-amba': {
      title: 'SoC Interconnect: AMBA AXI, AHB, APB and UART, SPI, I2C Peripherals',
      caption: 'CPU/Memory ↔ AMBA AXI / AHB / APB Bus Fabric ↔ UART, SPI & I2C Controllers'
    },
    'ssl-classifier': {
      title: 'SimCLR Self-Supervised Pretraining and InceptionV3 Long-Tail Classifier',
      caption: 'Contrastive SimCLR representation pretraining feeding InceptionV3 and rare-class loss head'
    },
    'truthful-ran': {
      title: 'Truthful Reporting Mechanism Gate for Learning-Based RAN Slicing',
      caption: 'Protected truthful controller filtering strategic tenant reports to recover honest delivery welfare'
    }
  };

  function renderDiagramSvg(diagramKey) {
    if (!diagramKey) return '';
    var body = '';

    if (diagramKey === 'riscv-ooo') {
      body =
        svgText(260, 15, 'RV32IM_Zicsr_Zifencei · 2-Issue Superscalar Pipeline', { size: 10.5, mono: true, fill: 'var(--ink-muted)', weight: 500 }) +
        // Stage 1: IF / BTB
        svgBox(8, 26, 86, 98, { fill: 'var(--bg-canvas)' }) +
        svgText(51, 47, 'IF / BTB', { size: 10.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgText(51, 68, '2-Wide Fetch', { size: 9.5, weight: 500, fill: 'var(--ink-secondary)' }) +
        svgText(51, 88, 'Tagged BTB', { size: 9.5, weight: 400, fill: 'var(--ink-muted)', mono: true }) +
        svgText(51, 106, '2-bit PHT', { size: 9.5, weight: 400, fill: 'var(--ink-muted)', mono: true }) +
        svgArrowRight(94, 75, 106, 'var(--accent)') +
        // Stage 2: Rename / PRF
        svgBox(106, 26, 90, 98, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)' }) +
        svgText(151, 47, 'RENAME', { size: 10.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgText(151, 68, '4R / 2W PRF', { size: 9.5, weight: 600, fill: 'var(--ink-primary)' }) +
        svgText(151, 88, 'Spec Map', { size: 9.5, weight: 400, fill: 'var(--ink-secondary)', mono: true }) +
        svgText(151, 106, 'Arch Map', { size: 9.5, weight: 400, fill: 'var(--ink-secondary)', mono: true }) +
        svgArrowRight(196, 75, 208, 'var(--accent)') +
        // Stage 3: Issue / ROB
        svgBox(208, 26, 92, 98, { fill: 'var(--bg-canvas)' }) +
        svgText(254, 47, 'ISSUE / ROB', { size: 10.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgText(254, 68, 'Oldest-Ready', { size: 9.5, weight: 500, fill: 'var(--ink-secondary)' }) +
        svgText(254, 88, 'RAW Wakeup', { size: 9.5, weight: 400, fill: 'var(--ink-muted)', mono: true }) +
        svgText(254, 106, 'Reorder Buf', { size: 9.5, weight: 400, fill: 'var(--ink-muted)', mono: true }) +
        svgArrowRight(300, 75, 312, 'var(--accent)') +
        // Stage 4: Execution Lanes
        svgBox(312, 26, 100, 98, { fill: 'var(--bg-surface)', stroke: 'var(--border-strong)' }) +
        svgText(362, 43, 'EXECUTION', { size: 10, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(320, 51, 84, 20, { fill: 'var(--bg-canvas)', rx: 3 }) +
        svgText(362, 65, '2x Int ALU', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgBox(320, 74, 84, 20, { fill: 'var(--bg-canvas)', rx: 3 }) +
        svgText(362, 88, 'Iter Mul/Div', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgBox(320, 97, 84, 20, { fill: 'var(--bg-canvas)', rx: 3 }) +
        svgText(362, 111, 'Ordered LSU', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgArrowRight(412, 75, 424, 'var(--accent)') +
        // Stage 5: Commit
        svgBox(424, 26, 88, 98, { fill: 'var(--g-green-soft)', stroke: 'var(--g-green)' }) +
        svgText(468, 47, 'COMMIT', { size: 10.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgText(468, 68, 'In-Order ROB', { size: 9.5, weight: 600, fill: 'var(--ink-primary)' }) +
        svgText(468, 88, 'CSR + IRQ', { size: 9.5, weight: 400, fill: 'var(--ink-secondary)', mono: true }) +
        svgText(468, 106, 'AXI4 Bus', { size: 9.5, weight: 400, fill: 'var(--ink-secondary)', mono: true }) +
        // Trap / branch mispredict recovery feedback
        '<path d="M 468 124 L 468 151 L 51 151 L 51 130" fill="none" stroke="var(--g-red)" stroke-width="1.3" stroke-dasharray="4 3"/>' +
        '<polygon points="51,124 47.5,131 54.5,131" fill="var(--g-red)"/>' +
        svgBox(130, 139, 260, 22, { fill: 'var(--bg-canvas)', stroke: 'var(--g-red)', rx: 4 }) +
        svgText(260, 154, 'Branch Mispredict / Cancel-Drain Trap', { size: 9.5, mono: true, fill: 'var(--g-red-ink)' }) +
        svgText(260, 178, '755,125 checks (0 fail) · 135/135 ACT4 ELFs', { size: 10, mono: true, fill: 'var(--ink-muted)', weight: 500 });
    } else if (diagramKey === 'attention-paged') {
      body =
        svgText(127, 15, 'Fused Triton FlashAttention-2', { size: 10.5, mono: true, fill: 'var(--ink-muted)' }) +
        svgText(389, 15, 'PagedAttention KV Pool', { size: 10.5, mono: true, fill: 'var(--ink-muted)' }) +
        // Left: HBM -> SRAM
        svgBox(10, 26, 234, 40, { fill: 'var(--bg-canvas)' }) +
        svgText(127, 43, 'GPU HBM (561 GB/s)', { size: 10.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgText(127, 58, 'Q, K, V, O (No NxN Materialize)', { size: 9.5, fill: 'var(--ink-muted)' }) +
        '<line x1="96" y1="66" x2="96" y2="88" stroke="var(--g-yellow)" stroke-width="1.5"/>' +
        '<polygon points="96,94 92.5,87 99.5,87" fill="var(--g-yellow)"/>' +
        svgText(64, 84, 'Q_i, K_j', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        '<line x1="160" y1="94" x2="160" y2="72" stroke="var(--g-green)" stroke-width="1.5"/>' +
        '<polygon points="160,66 156.5,73 163.5,73" fill="var(--g-green)"/>' +
        svgText(186, 84, 'O_i', { size: 9.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgBox(10, 94, 234, 68, { fill: 'var(--g-yellow-soft)', stroke: 'var(--g-yellow)' }) +
        svgText(127, 111, 'On-Chip SRAM Tile (sm_120)', { size: 10, mono: true, fill: 'var(--g-yellow-ink)' }) +
        svgBox(18, 121, 60, 30, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(48, 140, 'Q_i K_j^T', { size: 9.5, mono: true }) +
        svgArrowRight(78, 136, 86, 'var(--ink-muted)') +
        svgBox(86, 121, 88, 30, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(130, 140, 'Online Softmax', { size: 9.5, mono: false }) +
        svgArrowRight(174, 136, 182, 'var(--ink-muted)') +
        svgBox(182, 121, 56, 30, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(210, 140, 'P · V_j', { size: 9.5, mono: true }) +
        // Divider
        '<line x1="255" y1="22" x2="255" y2="165" stroke="var(--border-subtle)" stroke-width="1" stroke-dasharray="3 3"/>' +
        // Right: Logical -> Physical KV Pool
        svgBox(266, 26, 108, 136, { fill: 'var(--bg-canvas)' }) +
        svgText(320, 45, 'Logical KV', { size: 10, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(274, 57, 92, 28, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)', rx: 4 }) +
        svgText(320, 75, 'Seq A [B0,B1]', { size: 9.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgBox(274, 95, 92, 28, { fill: 'var(--g-green-soft)', stroke: 'var(--g-green)', rx: 4 }) +
        svgText(320, 113, 'Seq B [B0,B2]', { size: 9.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgText(320, 147, 'Block Table', { size: 9.5, mono: true, fill: 'var(--ink-muted)' }) +
        // Mapping lines
        '<line x1="366" y1="71" x2="398" y2="66" stroke="var(--accent)" stroke-width="1.3"/>' +
        '<line x1="366" y1="76" x2="398" y2="101" stroke="var(--accent)" stroke-width="1.3"/>' +
        '<line x1="366" y1="106" x2="398" y2="70" stroke="var(--g-green)" stroke-width="1.3"/>' +
        '<line x1="366" y1="112" x2="398" y2="136" stroke="var(--g-green)" stroke-width="1.3"/>' +
        svgBox(398, 26, 114, 136, { fill: 'var(--bg-surface)' }) +
        svgText(455, 45, 'KV Block Pool', { size: 10, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(406, 54, 98, 28, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)', rx: 4 }) +
        svgText(455, 72, 'P0 (CoW Share)', { size: 9.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgBox(406, 89, 98, 28, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(455, 107, 'P1 (Seq A)', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgBox(406, 124, 98, 28, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(455, 142, 'P2 (Seq B)', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(260, 178, '5.3x attn speedup · 49 FA + 20 PA checks verified', { size: 10, mono: true, fill: 'var(--ink-muted)', weight: 500 });
    } else if (diagramKey === 'oran-dsic') {
      body =
        svgText(260, 15, 'O-RAN Near-RT RIC · DSIC Mechanism + Q-Learning Loop', { size: 10.5, mono: true, fill: 'var(--ink-muted)' }) +
        svgBox(10, 28, 150, 74, { fill: 'var(--bg-canvas)' }) +
        svgText(85, 48, 'Slice Tenants', { size: 10.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgText(85, 67, 'URLLC · eMBB · mMTC', { size: 9.5, fill: 'var(--ink-secondary)' }) +
        svgText(85, 87, 'Report b_hat', { size: 9.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgArrowRight(160, 65, 182, 'var(--g-green)') +
        svgBox(182, 24, 156, 82, { fill: 'var(--g-green-soft)', stroke: 'var(--g-green)' }) +
        svgText(260, 44, 'Near-RT RIC xApp', { size: 10.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgText(260, 63, 'DSIC Myerson Value', { size: 9.5, weight: 600, fill: 'var(--ink-primary)' }) +
        svgText(260, 80, '+ Tabular Q-RL', { size: 9.5, weight: 600, fill: 'var(--ink-primary)' }) +
        svgText(260, 97, 'Bayesian Belief', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgArrowRight(338, 65, 360, 'var(--g-green)') +
        svgBox(360, 28, 150, 74, { fill: 'var(--bg-canvas)' }) +
        svgText(435, 48, '5G NR MAC (50 PRB)', { size: 10, mono: true, fill: 'var(--ink-primary)' }) +
        svgText(435, 67, 'CQI 1-15 · Rayleigh', { size: 9.5, fill: 'var(--ink-secondary)' }) +
        svgText(435, 87, '2ms / 8ms / 20ms SLA', { size: 9.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        // Feedback loops
        '<path d="M 225 106 L 225 140 L 85 140 L 85 108" fill="none" stroke="var(--accent)" stroke-width="1.3"/>' +
        '<polygon points="85,102 81.5,109 88.5,109" fill="var(--accent)"/>' +
        svgBox(84, 128, 146, 23, { fill: 'var(--bg-canvas)', stroke: 'var(--accent)', rx: 4 }) +
        svgText(157, 143, 'Myerson Payment p_i', { size: 9.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        '<path d="M 435 102 L 435 140 L 295 140 L 295 112" fill="none" stroke="var(--ink-muted)" stroke-width="1.3" stroke-dasharray="4 3"/>' +
        '<polygon points="295,106 291.5,113 298.5,113" fill="var(--ink-muted)"/>' +
        svgBox(296, 128, 144, 23, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(368, 143, 'E2 KPIs & SLA Slack', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(260, 176, 'rho = 0.00 IC slack @ 0.55 load · Monotone 200+ scenarios', { size: 10, mono: true, fill: 'var(--ink-muted)' });
    } else if (diagramKey === 'crossbar-voq') {
      body =
        svgText(260, 15, 'SystemVerilog NxM GPU Crossbar & VOQ Fabric', { size: 10.5, mono: true, fill: 'var(--ink-muted)' }) +
        svgBox(10, 28, 140, 128, { fill: 'var(--bg-canvas)' }) +
        svgText(80, 46, 'Input Virtual Queues', { size: 10, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(18, 56, 124, 24, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)', rx: 4 }) +
        svgText(80, 72, 'Port 0: VOQ[0..M]', { size: 9.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgBox(18, 88, 124, 24, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)', rx: 4 }) +
        svgText(80, 104, 'Port 1: VOQ[0..M]', { size: 9.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgBox(18, 120, 124, 24, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)', rx: 4 }) +
        svgText(80, 136, 'Port N: VOQ[0..M]', { size: 9.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgArrowRight(150, 68, 178, 'var(--accent)') +
        svgArrowRight(150, 100, 178, 'var(--accent)') +
        svgArrowRight(150, 132, 178, 'var(--accent)') +
        svgBox(178, 28, 164, 128, { fill: 'var(--bg-surface)', stroke: 'var(--accent)' }) +
        svgText(260, 46, 'NxM Crossbar + Arbiters', { size: 10, mono: true, fill: 'var(--g-blue-ink)' }) +
        '<line x1="204" y1="68" x2="316" y2="68" stroke="var(--border-strong)" stroke-width="1.2"/>' +
        '<line x1="204" y1="96" x2="316" y2="96" stroke="var(--border-strong)" stroke-width="1.2"/>' +
        '<line x1="204" y1="124" x2="316" y2="124" stroke="var(--border-strong)" stroke-width="1.2"/>' +
        '<line x1="224" y1="58" x2="224" y2="134" stroke="var(--border-strong)" stroke-width="1.2"/>' +
        '<line x1="260" y1="58" x2="260" y2="134" stroke="var(--border-strong)" stroke-width="1.2"/>' +
        '<line x1="296" y1="58" x2="296" y2="134" stroke="var(--border-strong)" stroke-width="1.2"/>' +
        '<circle cx="224" cy="68" r="4.5" fill="var(--accent)"/>' +
        '<circle cx="260" cy="96" r="4.5" fill="var(--g-green)"/>' +
        '<circle cx="296" cy="124" r="4.5" fill="var(--accent)"/>' +
        svgText(260, 148, 'Grant / Arbiter Matrix', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgArrowRight(342, 68, 370, 'var(--g-green)') +
        svgArrowRight(342, 100, 370, 'var(--g-green)') +
        svgArrowRight(342, 132, 370, 'var(--g-green)') +
        svgBox(370, 28, 140, 128, { fill: 'var(--bg-canvas)' }) +
        svgText(440, 46, 'Output FIFOs', { size: 10, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(378, 56, 124, 24, { fill: 'var(--bg-surface)', rx: 4 }) +
        svgText(440, 72, 'Out 0 · Bank / SM', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgBox(378, 88, 124, 24, { fill: 'var(--bg-surface)', rx: 4 }) +
        svgText(440, 104, 'Out 1 · Bank / SM', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgBox(378, 120, 124, 24, { fill: 'var(--bg-surface)', rx: 4 }) +
        svgText(440, 136, 'Out M · Bank / SM', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(260, 176, 'Zero HoL Blocking · Randomized & VOQ SV Testbenches', { size: 10, mono: true, fill: 'var(--ink-muted)' });
    } else if (diagramKey === 'async-fifo') {
      body =
        svgText(260, 15, 'Dual-Clock Asynchronous FIFO · 2-FF CDC Architecture', { size: 10.5, mono: true, fill: 'var(--ink-muted)' }) +
        // WCLK domain
        svgBox(10, 26, 142, 134, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)', dash: '4 3' }) +
        svgText(81, 44, 'WCLK Domain', { size: 10.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgBox(18, 54, 126, 28, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(81, 72, 'wptr (Bin -> Gray)', { size: 9.5, mono: true }) +
        svgBox(18, 92, 126, 28, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(81, 110, 'fifo_full.v', { size: 9.5, mono: true }) +
        svgText(81, 144, 'WDATA + WEN', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        // Center Memory + 2-FF Syncs
        svgBox(172, 26, 176, 38, { fill: 'var(--bg-canvas)', stroke: 'var(--border-strong)' }) +
        svgText(260, 43, 'Dual-Port SRAM (fifo_mem)', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgText(260, 57, 'WCLK Write / RCLK Read', { size: 9.5, fill: 'var(--ink-muted)' }) +
        svgArrowRight(144, 68, 178, 'var(--accent)') +
        svgBox(178, 74, 164, 36, { fill: 'var(--bg-surface)', stroke: 'var(--accent)', rx: 4 }) +
        svgText(260, 89, '2-FF CDC Sync (w2r)', { size: 9.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgText(260, 103, 'FF1 -> FF2 (Gray wptr)', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgArrowRight(342, 92, 376, 'var(--accent)') +
        svgArrowLeft(376, 138, 342, 'var(--g-green)') +
        svgBox(178, 120, 164, 36, { fill: 'var(--bg-surface)', stroke: 'var(--g-green)', rx: 4 }) +
        svgText(260, 135, '2-FF CDC Sync (r2w)', { size: 9.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgText(260, 149, 'FF1 -> FF2 (Gray rptr)', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgArrowLeft(178, 138, 144, 'var(--g-green)') +
        // RCLK domain
        svgBox(368, 26, 142, 134, { fill: 'var(--g-green-soft)', stroke: 'var(--g-green)', dash: '4 3' }) +
        svgText(439, 44, 'RCLK Domain', { size: 10.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgBox(376, 54, 126, 28, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(439, 72, 'rptr (Bin -> Gray)', { size: 9.5, mono: true }) +
        svgBox(376, 92, 126, 28, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(439, 110, 'fifo_empty.v', { size: 9.5, mono: true }) +
        svgText(439, 144, 'RDATA + REN', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(260, 177, 'Metastability-safe Gray pointer CDC · Vivado verified', { size: 10, mono: true, fill: 'var(--ink-muted)' });
    } else if (diagramKey === 'sram-6t') {
      var cellGrid = '';
      var colXs = [168, 202, 236, 270];
      var rowYs = [57, 75, 93, 111];
      for (var r = 0; r < 4; r++) {
        for (var c = 0; c < 4; c++) {
          var highlight = r === 0 && c === 0;
          cellGrid += svgBox(colXs[c], rowYs[r], 28, 14, {
            fill: highlight ? 'var(--g-blue-soft)' : 'var(--bg-canvas)',
            stroke: highlight ? 'var(--accent)' : 'var(--border-strong)',
            rx: 3
          });
          if ((r === 0 && c === 0) || (r === 3 && c === 3)) {
            cellGrid += svgText(colXs[c] + 14, rowYs[r] + 10.5, '6T', {
              size: 9.5,
              mono: true,
              fill: highlight ? 'var(--g-blue-ink)' : 'var(--ink-secondary)'
            });
          }
        }
      }
      body =
        svgText(260, 15, 'CMOS 4x4 6T SRAM · 180nm Cadence Virtuoso', { size: 10.5, mono: true, fill: 'var(--ink-muted)' }) +
        // Row & Col Decoders
        svgBox(10, 28, 118, 126, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)' }) +
        svgText(69, 47, 'Row & Col', { size: 10, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgText(69, 62, 'Decoders', { size: 10, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgBox(18, 74, 102, 28, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(69, 92, 'WL[0..3] Drive', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(18, 112, 102, 28, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(69, 130, 'Col Mux Sel', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgArrowRight(128, 88, 150, 'var(--accent)') +
        svgText(139, 80, 'WL', { size: 9.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        // 4x4 6T Array
        svgBox(150, 28, 164, 126, { fill: 'var(--bg-surface)', stroke: 'var(--border-strong)' }) +
        svgText(232, 46, '4x4 6T SRAM Array', { size: 10, mono: true, fill: 'var(--ink-primary)' }) +
        cellGrid +
        svgText(232, 144, 'BL / BLB Bitlines', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgArrowRight(314, 72, 336, 'var(--g-green)') +
        svgArrowRight(314, 110, 336, 'var(--accent)') +
        svgText(325, 64, 'BL', { size: 9.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgText(325, 102, 'BLB', { size: 9.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        // Peripherals
        svgBox(336, 28, 174, 126, { fill: 'var(--bg-canvas)', stroke: 'var(--g-green)' }) +
        svgText(423, 46, 'Peripherals (180nm)', { size: 10, mono: true, fill: 'var(--g-green-ink)' }) +
        svgBox(346, 56, 154, 26, { fill: 'var(--bg-surface)', rx: 4 }) +
        svgText(423, 73, 'Precharge Circuit', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(346, 88, 154, 26, { fill: 'var(--bg-surface)', rx: 4 }) +
        svgText(423, 105, 'Write Drivers', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(346, 120, 154, 26, { fill: 'var(--g-green-soft)', stroke: 'var(--g-green)', rx: 4 }) +
        svgText(423, 137, 'Diff. Sense Amp', { size: 9.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgText(260, 176, 'Verified Read, Write & Hold modes · TCL 180nm CMOS', { size: 10, mono: true, fill: 'var(--ink-muted)' });
    } else if (diagramKey === 'soc-amba') {
      body =
        svgText(260, 15, 'SoC On-Chip Interconnect · AMBA + Serial Peripherals', { size: 10.5, mono: true, fill: 'var(--ink-muted)' }) +
        // Masters & Mem
        svgBox(10, 28, 118, 126, { fill: 'var(--bg-canvas)' }) +
        svgText(69, 48, 'Masters & Mem', { size: 10, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(18, 62, 102, 32, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)', rx: 4 }) +
        svgText(69, 82, 'CPU / DMA', { size: 9.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgBox(18, 104, 102, 32, { fill: 'var(--bg-surface)', rx: 4 }) +
        svgText(69, 124, 'On-Chip SRAM', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgDoubleArrow(128, 78, 152, 'var(--accent)') +
        svgDoubleArrow(128, 120, 152, 'var(--ink-muted)') +
        // AMBA Bus Fabric
        svgBox(152, 28, 182, 126, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)' }) +
        svgText(243, 46, 'AMBA Bus Fabric', { size: 10, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgBox(164, 56, 158, 26, { fill: 'var(--bg-canvas)', stroke: 'var(--accent)', rx: 4 }) +
        svgText(243, 73, 'AXI4 (Valid/Ready)', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(164, 88, 158, 26, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(243, 105, 'AHB High-Perf Bus', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(164, 120, 158, 26, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(243, 137, 'APB Bridge & Regs', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgDoubleArrow(334, 69, 358, 'var(--g-green)') +
        svgDoubleArrow(334, 101, 358, 'var(--g-green)') +
        svgDoubleArrow(334, 133, 358, 'var(--g-green)') +
        // Peripherals
        svgBox(358, 28, 152, 126, { fill: 'var(--bg-surface)', stroke: 'var(--g-green)' }) +
        svgText(434, 46, 'Serial Peripherals', { size: 10, mono: true, fill: 'var(--g-green-ink)' }) +
        svgBox(368, 56, 132, 26, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(434, 73, 'UART (TX / RX)', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(368, 88, 132, 26, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(434, 105, 'SPI (MOSI/MISO)', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(368, 120, 132, 26, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(434, 137, 'I2C (SDA / SCL)', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgText(260, 176, 'SystemVerilog RTL & Valid/Ready Protocol Verification', { size: 10, mono: true, fill: 'var(--ink-muted)' });
    } else if (diagramKey === 'ssl-classifier') {
      body =
        svgText(260, 15, 'Long-Tail Multi-Label Retinal Pipeline (ODIR-5K)', { size: 10.5, mono: true, fill: 'var(--ink-muted)' }) +
        svgBox(10, 28, 114, 122, { fill: 'var(--bg-canvas)' }) +
        svgText(67, 49, 'ODIR-5K Input', { size: 10, mono: true, fill: 'var(--ink-primary)' }) +
        svgText(67, 70, '5,000 Fundus', { size: 9.5, fill: 'var(--ink-secondary)' }) +
        svgText(67, 88, '8 Disease Labels', { size: 9.5, fill: 'var(--ink-secondary)' }) +
        svgText(67, 112, 'Rare-Class', { size: 9.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgText(67, 128, 'Oversampling', { size: 9.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgArrowRight(124, 89, 142, 'var(--g-green)') +
        svgBox(142, 28, 118, 122, { fill: 'var(--g-green-soft)', stroke: 'var(--g-green)' }) +
        svgText(201, 49, 'SimCLR SSL', { size: 10, mono: true, fill: 'var(--g-green-ink)' }) +
        svgText(201, 70, 'Contrastive', { size: 9.5, fill: 'var(--ink-primary)', weight: 600 }) +
        svgText(201, 88, 'Pretraining', { size: 9.5, fill: 'var(--ink-primary)', weight: 600 }) +
        svgText(201, 112, 'NT-Xent Loss', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(201, 128, 'z_i <-> z_j', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgArrowRight(260, 89, 278, 'var(--g-green)') +
        svgBox(278, 28, 108, 122, { fill: 'var(--bg-canvas)' }) +
        svgText(332, 49, 'InceptionV3', { size: 10, mono: true, fill: 'var(--ink-primary)' }) +
        svgText(332, 70, 'Multi-Scale', { size: 9.5, fill: 'var(--ink-secondary)' }) +
        svgText(332, 88, 'CNN Stem', { size: 9.5, fill: 'var(--ink-secondary)' }) +
        svgText(332, 112, 'vs ResNet-50', { size: 9.5, mono: true, fill: 'var(--ink-muted)' }) +
        svgText(332, 128, 'vs VGG16', { size: 9.5, mono: true, fill: 'var(--ink-muted)' }) +
        svgArrowRight(386, 89, 404, 'var(--accent)') +
        svgBox(404, 28, 106, 122, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)' }) +
        svgText(457, 49, 'Long-Tail Head', { size: 10, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgText(457, 70, 'CB / Focal / LDAM', { size: 9.5, fill: 'var(--ink-primary)' }) +
        svgText(457, 97, '79.8% F1', { size: 10.5, mono: true, weight: 700, fill: 'var(--g-green-ink)' }) +
        svgText(457, 116, '76.5% mAP', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(457, 134, '66.7% Rare Rec.', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(260, 176, '+17.0% Rare-Class Recall gain over InceptionV3 baseline', { size: 10, mono: true, fill: 'var(--ink-muted)' });
    } else if (diagramKey === 'truthful-ran') {
      body =
        svgText(260, 15, 'Truthful RAN Slicing Control Loop (ICC 2027 · v0.3.0)', { size: 10, mono: true, fill: 'var(--ink-muted)' }) +
        svgBox(10, 28, 146, 122, { fill: 'var(--bg-canvas)' }) +
        svgText(83, 49, 'Tenant Reports', { size: 10, mono: true, fill: 'var(--ink-primary)' }) +
        svgText(83, 70, 'Honest vs Strategic', { size: 9.5, fill: 'var(--ink-secondary)' }) +
        svgText(83, 91, 'Unconstrained RL:', { size: 9.5, fill: 'var(--ink-muted)' }) +
        svgBox(18, 103, 130, 30, { fill: 'var(--g-red-soft)', stroke: 'var(--g-red)', rx: 4 }) +
        svgText(83, 122, '-19.13% Honest', { size: 9.5, mono: true, fill: 'var(--g-red-ink)' }) +
        svgArrowRight(156, 89, 178, 'var(--g-green)') +
        svgBox(178, 24, 164, 130, { fill: 'var(--g-green-soft)', stroke: 'var(--g-green)' }) +
        svgText(260, 47, 'DSIC Mechanism Gate', { size: 10, mono: true, fill: 'var(--g-green-ink)' }) +
        svgText(260, 68, 'Protected Truthful RL', { size: 9.5, weight: 600, fill: 'var(--ink-primary)' }) +
        svgText(260, 91, '108 Neural Runs', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(260, 110, '36,864 Trajectories', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(260, 129, '5-Seed Supplement', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgArrowRight(342, 89, 364, 'var(--accent)') +
        svgBox(364, 28, 146, 122, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)' }) +
        svgText(437, 49, 'Protected Allocator', { size: 10, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgText(437, 70, 'Honest SLA Guard', { size: 9.5, fill: 'var(--ink-primary)', weight: 600 }) +
        svgText(437, 97, '+16.13% Welfare', { size: 10.5, mono: true, weight: 700, fill: 'var(--g-green-ink)' }) +
        svgText(437, 116, '95% CI: 13.7-18.5%', { size: 9.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(437, 134, '32 Win · 160 Cases', { size: 9.5, mono: true, fill: 'var(--ink-muted)' }) +
        svgText(260, 176, 'Strategic misreporting mitigated with verified confidence intervals', { size: 10, mono: true, fill: 'var(--ink-muted)' });
    }

    if (!body) return '';
    var meta = DIAGRAM_META[diagramKey] || { title: diagramKey };
    return (
      '<svg class="arch-diagram-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 186" width="100%" role="img" aria-label="' +
      getUtils().escapeHtml(meta.title) +
      '">' +
      '<title>' +
      getUtils().escapeHtml(meta.title) +
      '</title>' +
      body +
      '</svg>'
    );
  }

  function ensureDiagramDialog() {
    if (dialogState.dialog) return dialogState.dialog;
    var existing = document.getElementById('diagramDialog');
    var dialog = existing || document.createElement('dialog');
    dialog.id = 'diagramDialog';
    dialog.className = 'diagram-dialog';
    dialog.setAttribute('aria-labelledby', 'diagramDialogTitle');
    dialog.innerHTML =
      '<div class="diagram-dialog-panel">' +
      '<div class="diagram-dialog-head">' +
      '<h3 class="diagram-dialog-title" id="diagramDialogTitle"></h3>' +
      '<button type="button" class="diagram-dialog-close" aria-label="Close diagram preview">×</button>' +
      '</div>' +
      '<div class="diagram-dialog-canvas"></div>' +
      '<p class="diagram-dialog-caption"></p>' +
      '</div>';

    if (!existing) {
      document.body.appendChild(dialog);
    }

    dialogState.dialog = dialog;
    dialogState.titleEl = dialog.querySelector('.diagram-dialog-title');
    dialogState.canvasEl = dialog.querySelector('.diagram-dialog-canvas');
    dialogState.captionEl = dialog.querySelector('.diagram-dialog-caption');
    dialogState.closeBtn = dialog.querySelector('.diagram-dialog-close');

    function closeDiagramDialog() {
      if (dialog.open && typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
      dialog.classList.remove('is-open');
      if (dialogState.lastTrigger && typeof dialogState.lastTrigger.focus === 'function') {
        dialogState.lastTrigger.focus();
        dialogState.lastTrigger = null;
      }
    }

    if (dialogState.closeBtn) {
      dialogState.closeBtn.addEventListener('click', closeDiagramDialog);
    }

    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) {
        closeDiagramDialog();
      }
    });

    dialog.addEventListener('cancel', function (e) {
      e.preventDefault();
      closeDiagramDialog();
    });

    dialog.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDiagramDialog();
      }
    });

    return dialog;
  }

  function openDiagramDialog(diagramKey, triggerEl) {
    var svg = renderDiagramSvg(diagramKey);
    if (!svg) return;
    var meta = DIAGRAM_META[diagramKey] || { title: diagramKey, caption: '' };
    var dialog = ensureDiagramDialog();
    dialogState.lastTrigger = triggerEl || document.activeElement;

    if (dialogState.titleEl) dialogState.titleEl.textContent = meta.title || diagramKey;
    if (dialogState.canvasEl) dialogState.canvasEl.innerHTML = svg;
    if (dialogState.captionEl) dialogState.captionEl.textContent = meta.caption || '';

    if (typeof dialog.showModal === 'function') {
      if (!dialog.open) dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    dialog.classList.add('is-open');
    if (dialogState.closeBtn) {
      dialogState.closeBtn.focus();
    }
  }

  function deriveCategories(projects) {
    var seen = Object.create(null);
    var cats = ['All'];
    projects.forEach(function (p) {
      if (p && p.category && !seen[p.category]) {
        seen[p.category] = true;
        cats.push(p.category);
      }
    });
    return cats;
  }

  function buildRelatedPubLink(pubId, u) {
    if (!pubId) return '';
    var targetId = 'pub-' + pubId;
    var onCurrentPage = Boolean(document.getElementById(targetId));
    var href = onCurrentPage ? '#' + targetId : 'research.html#' + targetId;
    return (
      '<a class="btn btn-xs btn-ghost" href="' +
      u.escapeHtml(href) +
      '">Related Paper →</a>'
    );
  }

  function renderProjectListItems(arr, cls, u) {
    if (!Array.isArray(arr) || !arr.length) return '';
    return (
      '<ul class="' +
      cls +
      '">' +
      arr
        .map(function (item) {
          return '<li>' + u.escapeHtml(item) + '</li>';
        })
        .join('') +
      '</ul>'
    );
  }

  function renderProjectMetrics(metrics, u, limit) {
    if (!Array.isArray(metrics) || !metrics.length) return '';
    var list = limit && limit > 0 ? metrics.slice(0, limit) : metrics;
    return (
      '<div class="system-metrics">' +
      list
        .map(function (m) {
          return '<span class="metric-badge">' + u.escapeHtml(m) + '</span>';
        })
        .join('') +
      '</div>'
    );
  }

  function renderProjectTags(tags, u) {
    if (!Array.isArray(tags) || !tags.length) return '';
    return (
      '<div class="system-tags">' +
      tags
        .map(function (t) {
          return '<span class="tag-chip">' + u.escapeHtml(t) + '</span>';
        })
        .join('') +
      '</div>'
    );
  }

  function renderProjectFooter(project, u, compact) {
    var parts = [];
    if (project.repoUrl) {
      var safeRepo = u.sanitizeUrl(project.repoUrl);
      if (safeRepo) {
        parts.push(
          '<a class="btn btn-xs btn-outline" href="' +
            safeRepo +
            '" target="_blank" rel="noopener noreferrer">' +
            (compact ? 'Repo' : 'Repository') +
            ' ↗</a>'
        );
      }
    }
    if (project.relatedPublicationId) {
      parts.push(buildRelatedPubLink(project.relatedPublicationId, u));
    }
    if (!parts.length) {
      return '<div class="system-footer"><span class="system-private-note">Academic Implementation</span></div>';
    }
    return '<div class="system-footer">' + parts.join('') + '</div>';
  }

  function renderInteractiveDiagram(frameClass, diagramKey, diagramSvg, u) {
    if (!diagramSvg) return '';
    var meta = DIAGRAM_META[diagramKey] || { title: diagramKey };
    return (
      '<div class="' +
      frameClass +
      ' svg-diagram-frame--interactive" role="button" tabindex="0" data-diagram-key="' +
      u.escapeHtml(diagramKey) +
      '" aria-label="Enlarge architecture diagram: ' +
      u.escapeHtml(meta.title) +
      '">' +
      diagramSvg +
      '<span class="diagram-zoom-hint" aria-hidden="true">' +
      u.getIconSvg('search', 12) +
      ' Enlarge</span>' +
      '</div>'
    );
  }

  function renderPermalinkButton(project, u) {
    var id = u.escapeHtml(project.id || '');
    return (
      '<button type="button" class="system-permalink-btn pub-permalink-btn" data-copy-permalink="proj-' +
      id +
      '" aria-label="Copy link to ' +
      u.escapeHtml(project.title) +
      '" title="Copy direct link">#</button>'
    );
  }

  function renderFeaturedPrimaryCard(project, u, compact) {
    var id = u.escapeHtml(project.id || '');
    var color = u.safeColor(project.color, 'blue');
    var diagramSvg = renderDiagramSvg(project.diagramKey);
    var meta = DIAGRAM_META[project.diagramKey] || {};
    var starsHtml =
      project.stars && project.stars > 0
        ? '<span class="system-stars">' + u.getIconSvg('star', 13) + ' ' + u.escapeHtml(project.stars) + '</span>'
        : '';
    var updatedHtml = project.updated
      ? '<span class="system-updated">' + u.escapeHtml(project.updated) + '</span>'
      : '';
    var summaryText = compact ? firstSentence(project.summary) : project.summary;
    var caveatHtml =
      !compact && project.caveat
        ? '<p class="system-caveat"><strong>Note:</strong> ' + u.escapeHtml(project.caveat) + '</p>'
        : '';

    return (
      '<article class="featured-system-card' +
      (compact ? ' featured-system-card--compact' : '') +
      ' accent-top--' +
      color +
      '" id="proj-' +
      id +
      '">' +
      '<div class="featured-system-body">' +
      '<div class="system-card-head">' +
      '<div class="system-head-meta">' +
      '<span class="tone-pill tone-pill--' +
      color +
      '">' +
      u.escapeHtml(project.category) +
      '</span>' +
      '<span class="system-lang-badge">' +
      u.escapeHtml(project.language) +
      '</span>' +
      '</div>' +
      '<div class="system-head-stats">' +
      starsHtml +
      updatedHtml +
      renderPermalinkButton(project, u) +
      '</div>' +
      '</div>' +
      '<h3 class="system-title">' +
      u.escapeHtml(project.title) +
      '</h3>' +
      (project.subtitle
        ? '<p class="system-subtitle">' + u.escapeHtml(project.subtitle) + '</p>'
        : '') +
      '<p class="system-summary">' +
      u.escapeHtml(summaryText) +
      '</p>' +
      (compact ? '' : renderProjectListItems(project.architecture, 'system-arch-list', u)) +
      renderProjectMetrics(project.metrics, u, compact ? 2 : 0) +
      caveatHtml +
      (compact ? '' : renderProjectTags(project.tags, u)) +
      renderProjectFooter(project, u, compact) +
      '</div>' +
      (diagramSvg
        ? '<div class="featured-system-visual">' +
          renderInteractiveDiagram('svg-diagram-frame', project.diagramKey, diagramSvg, u) +
          (meta.caption
            ? '<p class="diagram-caption">' + u.escapeHtml(meta.caption) + '</p>'
            : '') +
          '</div>'
        : '') +
      '</article>'
    );
  }

  function renderGridCard(project, u, compact) {
    var id = u.escapeHtml(project.id || '');
    var color = u.safeColor(project.color, 'blue');
    var diagramSvg = renderDiagramSvg(project.diagramKey);
    var starsHtml =
      project.stars && project.stars > 0
        ? '<span class="system-stars">' + u.getIconSvg('star', 13) + ' ' + u.escapeHtml(project.stars) + '</span>'
        : '';
    var updatedHtml = project.updated
      ? '<span class="system-updated">' + u.escapeHtml(project.updated) + '</span>'
      : '';
    var summaryText = compact ? firstSentence(project.summary) : project.summary;
    var caveatHtml =
      !compact && project.caveat
        ? '<p class="system-caveat"><strong>Note:</strong> ' + u.escapeHtml(project.caveat) + '</p>'
        : '';

    return (
      '<article class="system-card' +
      (compact ? ' system-card--compact' : '') +
      ' accent-top--' +
      color +
      '" id="proj-' +
      id +
      '">' +
      '<div class="system-card-head">' +
      '<div class="system-head-meta">' +
      '<span class="tone-pill tone-pill--' +
      color +
      '">' +
      u.escapeHtml(project.category) +
      '</span>' +
      '<span class="system-lang-badge">' +
      u.escapeHtml(project.language) +
      '</span>' +
      '</div>' +
      '<div class="system-head-stats">' +
      starsHtml +
      updatedHtml +
      renderPermalinkButton(project, u) +
      '</div>' +
      '</div>' +
      (diagramSvg
        ? renderInteractiveDiagram('system-diagram-mini', project.diagramKey, diagramSvg, u)
        : '') +
      '<h3 class="system-title">' +
      u.escapeHtml(project.title) +
      '</h3>' +
      (project.subtitle
        ? '<p class="system-subtitle">' + u.escapeHtml(project.subtitle) + '</p>'
        : '') +
      '<p class="system-summary">' +
      u.escapeHtml(summaryText) +
      '</p>' +
      (compact ? '' : renderProjectListItems(project.architecture, 'system-arch-list', u)) +
      renderProjectMetrics(project.metrics, u, compact ? 2 : 0) +
      caveatHtml +
      (compact ? '' : renderProjectTags(project.tags, u)) +
      renderProjectFooter(project, u, compact) +
      '</article>'
    );
  }

  function matchesProjectQuery(project, query) {
    if (!query) return true;
    var q = query.toLowerCase();
    var hay = [
      project.title,
      project.subtitle,
      project.category,
      project.language,
      project.summary,
      project.caveat,
      project.updated,
      Array.isArray(project.architecture) ? project.architecture.join(' ') : '',
      Array.isArray(project.metrics) ? project.metrics.join(' ') : '',
      Array.isArray(project.tags) ? project.tags.join(' ') : ''
    ]
      .join(' ')
      .toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  Portfolio.renderDiagramSvg = renderDiagramSvg;
  Portfolio.openDiagramDialog = openDiagramDialog;

  Portfolio.renderProjects = function (container, data) {
    if (!container) return;
    var u = getUtils();
    var allProjects = Array.isArray(data)
      ? data.slice()
      : data && Array.isArray(data.projects)
        ? data.projects.slice()
        : [];

    var featuredOnly = container.getAttribute('data-featured-only') === 'true';
    var isCompact = container.getAttribute('data-compact') === 'true';
    var showFilters = container.getAttribute('data-show-filters') === 'true';
    var showSearch = container.getAttribute('data-show-search') === 'true';
    var limitAttr = parseInt(container.getAttribute('data-limit'), 10);

    var scoped = featuredOnly
      ? allProjects.filter(function (p) {
          return Boolean(p && p.featuredOnHome);
        })
      : allProjects;

    if (Number.isFinite(limitAttr) && limitAttr > 0) {
      scoped = scoped.slice(0, limitAttr);
    }

    if (!scoped.length) {
      container.innerHTML = '<div class="empty-state">No systems recorded yet.</div>';
      return;
    }

    var categories = deriveCategories(scoped);
    var state = { category: 'All', query: '' };

    var filterHtml = '';
    if (showFilters || showSearch) {
      var chipsHtml = showFilters
        ? '<div class="filter-chips" role="group" aria-label="Filter projects by domain">' +
          categories
            .map(function (cat) {
              var isAll = cat === 'All';
              return (
                '<button type="button" class="filter-chip' +
                (isAll ? ' is-active' : '') +
                '" data-category="' +
                u.escapeHtml(cat) +
                '" aria-pressed="' +
                (isAll ? 'true' : 'false') +
                '">' +
                u.escapeHtml(cat) +
                '</button>'
              );
            })
            .join('') +
          '</div>'
        : '';

      var searchHtml = showSearch
        ? '<div class="pub-search-wrap">' +
          '<input type="search" class="pub-search-input projects-search-input" placeholder="Search systems, RTL, Triton, O-RAN..." aria-label="Search engineering projects" />' +
          '<span class="systems-count" aria-live="polite"></span>' +
          '</div>'
        : '<span class="systems-count" aria-live="polite"></span>';

      filterHtml =
        '<div class="filter-bar">' +
        chipsHtml +
        searchHtml +
        '</div>';
    }

    container.innerHTML = filterHtml + '<div class="systems-content"></div>';
    var contentEl = container.querySelector('.systems-content');
    var countEl = container.querySelector('.systems-count');
    var searchInput = container.querySelector('.projects-search-input');

    function renderScoped() {
      var filtered = scoped.filter(function (p) {
        var catOk = state.category === 'All' || p.category === state.category;
        return catOk && matchesProjectQuery(p, state.query);
      });

      if (countEl) {
        countEl.textContent =
          filtered.length === scoped.length
            ? scoped.length + (scoped.length === 1 ? ' system' : ' systems')
            : filtered.length + ' of ' + scoped.length + ' systems';
      }

      if (!filtered.length) {
        contentEl.innerHTML =
          '<div class="empty-state">' +
          '<p>No engineering systems match the current filter.</p>' +
          (showFilters || showSearch
            ? '<button type="button" class="btn btn-xs btn-outline proj-reset-btn">Reset filters</button>'
            : '') +
          '</div>';
        return;
      }

      var primary = null;
      var rest = [];
      filtered.forEach(function (p) {
        if (!primary && p.featuredPrimary) {
          primary = p;
        } else {
          rest.push(p);
        }
      });

      var html = '';
      if (primary) {
        html += renderFeaturedPrimaryCard(primary, u, isCompact);
      }
      if (rest.length) {
        html +=
          '<div class="systems-grid' +
          (isCompact ? ' systems-grid--compact' : '') +
          '">' +
          rest
            .map(function (p) {
              return renderGridCard(p, u, isCompact);
            })
            .join('') +
          '</div>';
      }
      contentEl.innerHTML = html;
    }

    function resetFilters() {
      state.category = 'All';
      state.query = '';
      var inputEl = container.querySelector('.projects-search-input');
      if (inputEl) inputEl.value = '';
      container.querySelectorAll('.filter-chip[data-category]').forEach(function (btn) {
        var isAll = btn.getAttribute('data-category') === 'All';
        btn.classList.toggle('is-active', isAll);
        btn.setAttribute('aria-pressed', isAll ? 'true' : 'false');
      });
      renderScoped();
    }

    renderScoped();

    container._projRender = {
      state: state,
      setCategory: function (nextCat) {
        state.category = nextCat;
        renderScoped();
      },
      resetFilters: resetFilters,
      revealById: function (targetDomId) {
        if (!targetDomId || targetDomId.indexOf('proj-') !== 0) return false;
        var projId = targetDomId.slice(5);
        var hasMatch = scoped.some(function (p) {
          return p && p.id === projId;
        });
        if (!hasMatch) return false;
        if (!document.getElementById(targetDomId)) {
          resetFilters();
        }
        return Boolean(document.getElementById(targetDomId));
      }
    };

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.query = searchInput.value.trim();
        renderScoped();
      });
    }

    if (container.dataset.projBound === '1') return;
    container.dataset.projBound = '1';

    container.addEventListener('click', function (e) {
      var resetBtn = e.target.closest('.proj-reset-btn');
      if (resetBtn && container.contains(resetBtn)) {
        if (container._projRender) container._projRender.resetFilters();
        return;
      }

      var chip = e.target.closest('.filter-chip[data-category]');
      if (chip && container.contains(chip)) {
        var nextCat = chip.getAttribute('data-category') || 'All';
        container.querySelectorAll('.filter-chip[data-category]').forEach(function (btn) {
          var selected = btn === chip;
          btn.classList.toggle('is-active', selected);
          btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
        });
        if (container._projRender) {
          container._projRender.setCategory(nextCat);
        }
        return;
      }

      var diagramTrigger = e.target.closest('[data-diagram-key]');
      if (diagramTrigger && container.contains(diagramTrigger)) {
        var key = diagramTrigger.getAttribute('data-diagram-key');
        if (key) {
          openDiagramDialog(key, diagramTrigger);
        }
      }
    });

    container.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      var diagramTrigger = e.target.closest('[data-diagram-key]');
      if (diagramTrigger && container.contains(diagramTrigger)) {
        e.preventDefault();
        var key = diagramTrigger.getAttribute('data-diagram-key');
        if (key) {
          openDiagramDialog(key, diagramTrigger);
        }
      }
    });
  };
})(window);
