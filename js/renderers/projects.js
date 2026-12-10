/**
 * Systems & Open-Source Engineering Renderer
 * --------------------------------------------------------------------------
 * Renders featured system showcase card, filterable system grid cards,
 * inline technical microarchitecture SVGs, and graceful null-field handling.
 */
(function (global) {
  'use strict';

  var Portfolio = (global.Portfolio = global.Portfolio || {});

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
    var size = o.size || 10;
    var weight = o.weight || 600;
    var fill = o.fill || 'var(--ink-primary)';
    var mono = o.mono ? "font-family='var(--font-mono)'" : "font-family='var(--font-sans)'";
    return (
      '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" ' +
      mono + ' font-size="' + size + '" font-weight="' + weight + '" fill="' + fill + '">' +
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
        svgText(260, 16, 'RV32IM_Zicsr_Zifencei · 2-Issue Superscalar Pipeline', { size: 9.5, mono: true, fill: 'var(--ink-muted)', weight: 500 }) +
        // Stage 1: IF / BTB
        svgBox(12, 30, 82, 92, { fill: 'var(--bg-canvas)' }) +
        svgText(53, 52, 'IF / BTB', { size: 10, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgText(53, 72, '2-Wide Fetch', { size: 9, weight: 500, fill: 'var(--ink-secondary)' }) +
        svgText(53, 88, 'Tagged BTB', { size: 8.5, weight: 400, fill: 'var(--ink-muted)', mono: true }) +
        svgText(53, 103, '2-bit PHT', { size: 8.5, weight: 400, fill: 'var(--ink-muted)', mono: true }) +
        svgArrowRight(94, 76, 108, 'var(--accent)') +
        // Stage 2: Rename / PRF
        svgBox(108, 30, 88, 92, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)' }) +
        svgText(152, 52, 'RENAME', { size: 10, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgText(152, 72, '4R / 2W PRF', { size: 9, weight: 600, fill: 'var(--ink-primary)' }) +
        svgText(152, 88, 'Spec Map', { size: 8.5, weight: 400, fill: 'var(--ink-secondary)', mono: true }) +
        svgText(152, 103, 'Arch Map', { size: 8.5, weight: 400, fill: 'var(--ink-secondary)', mono: true }) +
        svgArrowRight(196, 76, 210, 'var(--accent)') +
        // Stage 3: Issue / ROB
        svgBox(210, 30, 90, 92, { fill: 'var(--bg-canvas)' }) +
        svgText(255, 52, 'ISSUE / ROB', { size: 10, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgText(255, 72, 'Oldest-Ready', { size: 9, weight: 500, fill: 'var(--ink-secondary)' }) +
        svgText(255, 88, 'RAW Wakeup', { size: 8.5, weight: 400, fill: 'var(--ink-muted)', mono: true }) +
        svgText(255, 103, 'Reorder Buf', { size: 8.5, weight: 400, fill: 'var(--ink-muted)', mono: true }) +
        svgArrowRight(300, 76, 314, 'var(--accent)') +
        // Stage 4: Execution Lanes
        svgBox(314, 30, 96, 92, { fill: 'var(--bg-surface)', stroke: 'var(--border-strong)' }) +
        svgText(362, 47, 'EXECUTION', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(322, 54, 80, 18, { fill: 'var(--bg-canvas)', rx: 3 }) +
        svgText(362, 66, '2x Int ALU', { size: 8.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgBox(322, 76, 80, 18, { fill: 'var(--bg-canvas)', rx: 3 }) +
        svgText(362, 88, 'Iter Mul/Div', { size: 8.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgBox(322, 98, 80, 18, { fill: 'var(--bg-canvas)', rx: 3 }) +
        svgText(362, 110, 'Ordered LSU', { size: 8.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgArrowRight(410, 76, 424, 'var(--accent)') +
        // Stage 5: Commit
        svgBox(424, 30, 84, 92, { fill: 'var(--g-green-soft)', stroke: 'var(--g-green)' }) +
        svgText(466, 52, 'COMMIT', { size: 10, mono: true, fill: 'var(--g-green-ink)' }) +
        svgText(466, 72, 'In-Order ROB', { size: 9, weight: 600, fill: 'var(--ink-primary)' }) +
        svgText(466, 88, 'CSR + IRQ', { size: 8.5, weight: 400, fill: 'var(--ink-secondary)', mono: true }) +
        svgText(466, 103, 'AXI4 Bus', { size: 8.5, weight: 400, fill: 'var(--ink-secondary)', mono: true }) +
        // Trap / branch mispredict recovery feedback
        '<path d="M 466 122 L 466 154 L 53 154 L 53 128" fill="none" stroke="var(--g-red)" stroke-width="1.3" stroke-dasharray="4 3"/>' +
        '<polygon points="53,122 49.5,129 56.5,129" fill="var(--g-red)"/>' +
        svgBox(162, 143, 196, 20, { fill: 'var(--bg-canvas)', stroke: 'var(--g-red)', rx: 4 }) +
        svgText(260, 156, 'Branch Mispredict / Cancel-Drain Trap', { size: 8.5, mono: true, fill: 'var(--g-red-ink)' }) +
        svgText(260, 178, '755,125 checks (0 fail) · 135/135 ACT4 ELFs', { size: 9, mono: true, fill: 'var(--ink-muted)', weight: 500 });
    } else if (diagramKey === 'attention-paged') {
      body =
        svgText(130, 18, 'Fused Triton FlashAttention-2', { size: 9.5, mono: true, fill: 'var(--ink-muted)' }) +
        svgText(392, 18, 'PagedAttention KV Pool', { size: 9.5, mono: true, fill: 'var(--ink-muted)' }) +
        // Left: HBM -> SRAM
        svgBox(16, 30, 224, 38, { fill: 'var(--bg-canvas)' }) +
        svgText(128, 47, 'GPU HBM (561 GB/s)', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgText(128, 61, 'Q, K, V, O Tensors (No N×N Materialize)', { size: 8.5, fill: 'var(--ink-muted)' }) +
        '<line x1="90" y1="68" x2="90" y2="90" stroke="var(--g-yellow)" stroke-width="1.5"/>' +
        '<polygon points="90,94 86.5,87 93.5,87" fill="var(--g-yellow)"/>' +
        svgText(62, 84, 'Q_i, K_j', { size: 8.5, mono: true, fill: 'var(--ink-secondary)' }) +
        '<line x1="166" y1="94" x2="166" y2="74" stroke="var(--g-green)" stroke-width="1.5"/>' +
        '<polygon points="166,68 162.5,75 169.5,75" fill="var(--g-green)"/>' +
        svgText(192, 84, 'O_i', { size: 8.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgBox(16, 94, 224, 68, { fill: 'var(--g-yellow-soft)', stroke: 'var(--g-yellow)' }) +
        svgText(128, 112, 'On-Chip SRAM Tile (sm_120)', { size: 9.5, mono: true, fill: 'var(--g-yellow-ink)' }) +
        svgBox(26, 122, 62, 28, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(57, 139, 'Q_i K_j^T', { size: 8.5, mono: true }) +
        svgArrowRight(88, 136, 98, 'var(--ink-muted)') +
        svgBox(98, 122, 68, 28, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(132, 139, 'Online Softmax', { size: 8, mono: true }) +
        svgArrowRight(166, 136, 176, 'var(--ink-muted)') +
        svgBox(176, 122, 54, 28, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(203, 139, 'P · V_j', { size: 8.5, mono: true }) +
        // Divider
        '<line x1="256" y1="24" x2="256" y2="170" stroke="var(--border-subtle)" stroke-width="1" stroke-dasharray="3 3"/>' +
        // Right: Logical -> Physical KV Pool
        svgBox(270, 30, 102, 132, { fill: 'var(--bg-canvas)' }) +
        svgText(321, 48, 'Logical KV', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(280, 60, 82, 24, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)', rx: 4 }) +
        svgText(321, 75, 'Seq A: [B0,B1]', { size: 8.2, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgBox(280, 94, 82, 24, { fill: 'var(--g-green-soft)', stroke: 'var(--g-green)', rx: 4 }) +
        svgText(321, 109, 'Seq B: [B0,B2]', { size: 8.2, mono: true, fill: 'var(--g-green-ink)' }) +
        svgText(321, 146, 'Block Table', { size: 8.5, mono: true, fill: 'var(--ink-muted)' }) +
        // Mapping lines
        '<line x1="362" y1="72" x2="394" y2="62" stroke="var(--accent)" stroke-width="1.3"/>' +
        '<line x1="362" y1="76" x2="394" y2="100" stroke="var(--accent)" stroke-width="1.3"/>' +
        '<line x1="362" y1="104" x2="394" y2="66" stroke="var(--g-green)" stroke-width="1.3"/>' +
        '<line x1="362" y1="108" x2="394" y2="136" stroke="var(--g-green)" stroke-width="1.3"/>' +
        svgBox(394, 30, 112, 132, { fill: 'var(--bg-surface)' }) +
        svgText(450, 48, 'KV Block Pool', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(404, 54, 92, 24, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)', rx: 4 }) +
        svgText(450, 69, 'P0 (CoW Shared)', { size: 8, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgBox(404, 88, 92, 24, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(450, 103, 'P1 (Seq A Tail)', { size: 8, mono: true, fill: 'var(--ink-secondary)' }) +
        svgBox(404, 122, 92, 24, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(450, 137, 'P2 (Seq B Tail)', { size: 8, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(260, 178, '49 FlashAttention + 20 PagedAttention checks verified', { size: 9, mono: true, fill: 'var(--ink-muted)', weight: 500 });
    } else if (diagramKey === 'oran-dsic') {
      body =
        svgText(260, 16, 'O-RAN Near-RT RIC · DSIC Mechanism + Q-Learning Loop', { size: 9.5, mono: true, fill: 'var(--ink-muted)' }) +
        svgBox(14, 32, 146, 68, { fill: 'var(--bg-canvas)' }) +
        svgText(87, 53, 'Slice Tenants', { size: 10, mono: true, fill: 'var(--ink-primary)' }) +
        svgText(87, 70, 'URLLC · eMBB · mMTC', { size: 8.5, fill: 'var(--ink-secondary)' }) +
        svgText(87, 86, 'Reported Type b_hat', { size: 8.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgArrowRight(160, 64, 184, 'var(--g-green)') +
        svgBox(184, 28, 152, 76, { fill: 'var(--g-green-soft)', stroke: 'var(--g-green)' }) +
        svgText(260, 49, 'Near-RT RIC xApp', { size: 10, mono: true, fill: 'var(--g-green-ink)' }) +
        svgText(260, 66, 'DSIC Myerson Critical', { size: 8.5, weight: 600, fill: 'var(--ink-primary)' }) +
        svgText(260, 81, 'Value + Tabular Q-RL', { size: 8.5, weight: 600, fill: 'var(--ink-primary)' }) +
        svgText(260, 96, 'Bayesian Belief Update', { size: 8, mono: true, fill: 'var(--ink-secondary)' }) +
        svgArrowRight(336, 64, 360, 'var(--g-green)') +
        svgBox(360, 32, 146, 68, { fill: 'var(--bg-canvas)' }) +
        svgText(433, 53, '5G NR MAC (50 PRB)', { size: 10, mono: true, fill: 'var(--ink-primary)' }) +
        svgText(433, 70, 'CQI 1–15 · Rayleigh', { size: 8.5, fill: 'var(--ink-secondary)' }) +
        svgText(433, 86, '2ms / 8ms / 20ms SLA', { size: 8.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        // Feedback loops
        '<path d="M 225 104 L 225 136 L 87 136 L 87 106" fill="none" stroke="var(--accent)" stroke-width="1.3"/>' +
        '<polygon points="87,100 83.5,107 90.5,107" fill="var(--accent)"/>' +
        svgBox(102, 125, 112, 20, { fill: 'var(--bg-canvas)', stroke: 'var(--accent)', rx: 4 }) +
        svgText(158, 138, 'Myerson Payment p_i', { size: 8, mono: true, fill: 'var(--g-blue-ink)' }) +
        '<path d="M 433 100 L 433 136 L 295 136 L 295 110" fill="none" stroke="var(--ink-muted)" stroke-width="1.3" stroke-dasharray="4 3"/>' +
        '<polygon points="295,104 291.5,111 298.5,111" fill="var(--ink-muted)"/>' +
        svgBox(308, 125, 114, 20, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(365, 138, 'E2 KPIs & SLA Slack', { size: 8, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(260, 174, 'rho = 0.00 IC slack @ 0.55 load · Monotone 200+ scenarios', { size: 9, mono: true, fill: 'var(--ink-muted)' });
    } else if (diagramKey === 'crossbar-voq') {
      body =
        svgText(260, 16, 'SystemVerilog NxM GPU Crossbar & VOQ Fabric', { size: 9.5, mono: true, fill: 'var(--ink-muted)' }) +
        svgBox(16, 30, 130, 126, { fill: 'var(--bg-canvas)' }) +
        svgText(81, 48, 'Input Virtual Queues', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(26, 58, 110, 22, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)', rx: 4 }) +
        svgText(81, 72, 'Port 0: VOQ[0..M-1]', { size: 8, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgBox(26, 88, 110, 22, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)', rx: 4 }) +
        svgText(81, 102, 'Port 1: VOQ[0..M-1]', { size: 8, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgBox(26, 118, 110, 22, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)', rx: 4 }) +
        svgText(81, 132, 'Port N: VOQ[0..M-1]', { size: 8, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgArrowRight(146, 69, 178, 'var(--accent)') +
        svgArrowRight(146, 99, 178, 'var(--accent)') +
        svgArrowRight(146, 129, 178, 'var(--accent)') +
        svgBox(178, 30, 164, 126, { fill: 'var(--bg-surface)', stroke: 'var(--accent)' }) +
        svgText(260, 48, 'NxM Crossbar + Arbiters', { size: 9.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        '<line x1="204" y1="68" x2="316" y2="68" stroke="var(--border-strong)" stroke-width="1.2"/>' +
        '<line x1="204" y1="96" x2="316" y2="96" stroke="var(--border-strong)" stroke-width="1.2"/>' +
        '<line x1="204" y1="124" x2="316" y2="124" stroke="var(--border-strong)" stroke-width="1.2"/>' +
        '<line x1="224" y1="58" x2="224" y2="134" stroke="var(--border-strong)" stroke-width="1.2"/>' +
        '<line x1="260" y1="58" x2="260" y2="134" stroke="var(--border-strong)" stroke-width="1.2"/>' +
        '<line x1="296" y1="58" x2="296" y2="134" stroke="var(--border-strong)" stroke-width="1.2"/>' +
        '<circle cx="224" cy="68" r="4" fill="var(--accent)"/>' +
        '<circle cx="260" cy="96" r="4" fill="var(--g-green)"/>' +
        '<circle cx="296" cy="124" r="4" fill="var(--accent)"/>' +
        svgText(260, 148, 'Grant / Arbiter Matrix', { size: 8.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgArrowRight(342, 69, 374, 'var(--g-green)') +
        svgArrowRight(342, 99, 374, 'var(--g-green)') +
        svgArrowRight(342, 129, 374, 'var(--g-green)') +
        svgBox(374, 30, 130, 126, { fill: 'var(--bg-canvas)' }) +
        svgText(439, 48, 'Output FIFOs', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgBox(386, 58, 106, 22, { fill: 'var(--bg-surface)', rx: 4 }) +
        svgText(439, 72, 'Out 0 · Bank / SM', { size: 8, mono: true, fill: 'var(--ink-secondary)' }) +
        svgBox(386, 88, 106, 22, { fill: 'var(--bg-surface)', rx: 4 }) +
        svgText(439, 102, 'Out 1 · Bank / SM', { size: 8, mono: true, fill: 'var(--ink-secondary)' }) +
        svgBox(386, 118, 106, 22, { fill: 'var(--bg-surface)', rx: 4 }) +
        svgText(439, 132, 'Out M · Bank / SM', { size: 8, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(260, 174, 'Zero HoL Blocking · Randomized & VOQ SV Testbenches', { size: 9, mono: true, fill: 'var(--ink-muted)' });
    } else if (diagramKey === 'async-fifo') {
      body =
        svgText(260, 16, 'Dual-Clock Asynchronous FIFO · 2-FF CDC Architecture', { size: 9.5, mono: true, fill: 'var(--ink-muted)' }) +
        // WCLK domain
        svgBox(14, 28, 138, 130, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)', dash: '4 3' }) +
        svgText(83, 46, 'WCLK Domain', { size: 9.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgBox(26, 56, 114, 28, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(83, 73, 'wptr (Bin → Gray)', { size: 8.5, mono: true }) +
        svgBox(26, 94, 114, 28, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(83, 111, 'fifo_full.v (Full)', { size: 8.5, mono: true }) +
        svgText(83, 144, 'WDATA + WEN', { size: 8.5, mono: true, fill: 'var(--ink-secondary)' }) +
        // Center Memory + 2-FF Syncs
        svgBox(172, 28, 176, 36, { fill: 'var(--bg-canvas)', stroke: 'var(--border-strong)' }) +
        svgText(260, 45, 'Dual-Port SRAM (fifo_mem.v)', { size: 8.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgText(260, 58, 'WCLK Write / RCLK Read', { size: 8, fill: 'var(--ink-muted)' }) +
        svgArrowRight(140, 68, 180, 'var(--accent)') +
        svgBox(180, 74, 160, 34, { fill: 'var(--bg-surface)', stroke: 'var(--accent)', rx: 4 }) +
        svgText(260, 89, '2-FF CDC Sync (w2r)', { size: 8.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgText(260, 102, 'FF1 → FF2 (Gray wptr)', { size: 8, mono: true, fill: 'var(--ink-secondary)' }) +
        svgArrowRight(340, 91, 380, 'var(--accent)') +
        svgArrowLeft(380, 134, 340, 'var(--g-green)') +
        svgBox(180, 118, 160, 34, { fill: 'var(--bg-surface)', stroke: 'var(--g-green)', rx: 4 }) +
        svgText(260, 133, '2-FF CDC Sync (r2w)', { size: 8.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgText(260, 146, 'FF1 → FF2 (Gray rptr)', { size: 8, mono: true, fill: 'var(--ink-secondary)' }) +
        svgArrowLeft(180, 134, 140, 'var(--g-green)') +
        // RCLK domain
        svgBox(368, 28, 138, 130, { fill: 'var(--g-green-soft)', stroke: 'var(--g-green)', dash: '4 3' }) +
        svgText(437, 46, 'RCLK Domain', { size: 9.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgBox(380, 56, 114, 28, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(437, 73, 'rptr (Bin → Gray)', { size: 8.5, mono: true }) +
        svgBox(380, 94, 114, 28, { fill: 'var(--bg-canvas)', rx: 4 }) +
        svgText(437, 111, 'fifo_empty.v (Empty)', { size: 8.5, mono: true }) +
        svgText(437, 144, 'RDATA + REN', { size: 8.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(260, 175, 'Metastability-safe Gray pointer CDC · Vivado verified', { size: 9, mono: true, fill: 'var(--ink-muted)' });
    } else if (diagramKey === 'ssl-classifier') {
      body =
        svgText(260, 16, 'Long-Tail Multi-Label Retinal Pipeline (ODIR-5K)', { size: 9.5, mono: true, fill: 'var(--ink-muted)' }) +
        svgBox(14, 32, 112, 116, { fill: 'var(--bg-canvas)' }) +
        svgText(70, 54, 'ODIR-5K Input', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgText(70, 74, '5,000 Fundus', { size: 8.5, fill: 'var(--ink-secondary)' }) +
        svgText(70, 90, '8 Disease Labels', { size: 8.5, fill: 'var(--ink-secondary)' }) +
        svgText(70, 110, 'Rare-Class', { size: 8.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgText(70, 124, 'Oversampling', { size: 8.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgArrowRight(126, 90, 146, 'var(--g-green)') +
        svgBox(146, 32, 118, 116, { fill: 'var(--g-green-soft)', stroke: 'var(--g-green)' }) +
        svgText(205, 54, 'SimCLR SSL', { size: 9.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgText(205, 74, 'Contrastive', { size: 8.5, fill: 'var(--ink-primary)', weight: 600 }) +
        svgText(205, 90, 'Pretraining', { size: 8.5, fill: 'var(--ink-primary)', weight: 600 }) +
        svgText(205, 112, 'NT-Xent Loss', { size: 8.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(205, 126, 'z_i <-> z_j', { size: 8.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgArrowRight(264, 90, 284, 'var(--g-green)') +
        svgBox(284, 32, 106, 116, { fill: 'var(--bg-canvas)' }) +
        svgText(337, 54, 'InceptionV3', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgText(337, 74, 'Multi-Scale', { size: 8.5, fill: 'var(--ink-secondary)' }) +
        svgText(337, 90, 'CNN Stem', { size: 8.5, fill: 'var(--ink-secondary)' }) +
        svgText(337, 112, 'vs ResNet-50', { size: 8, mono: true, fill: 'var(--ink-muted)' }) +
        svgText(337, 126, 'vs VGG16', { size: 8, mono: true, fill: 'var(--ink-muted)' }) +
        svgArrowRight(390, 90, 410, 'var(--accent)') +
        svgBox(410, 32, 96, 116, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)' }) +
        svgText(458, 54, 'Long-Tail Head', { size: 9, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgText(458, 74, 'CB / Focal / LDAM', { size: 8, mono: true, fill: 'var(--ink-primary)' }) +
        svgText(458, 98, '79.8% F1', { size: 9.5, mono: true, weight: 700, fill: 'var(--g-green-ink)' }) +
        svgText(458, 114, '76.5% mAP', { size: 8.5, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(458, 129, '66.7% Rare Rec.', { size: 8, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(260, 174, '+17.0% Rare-Class Recall gain over InceptionV3 baseline', { size: 9, mono: true, fill: 'var(--ink-muted)' });
    } else if (diagramKey === 'truthful-ran') {
      body =
        svgText(260, 16, 'Truthful RAN Slicing Control Loop (ICC 2027 Working Paper · v0.3.0)', { size: 9.2, mono: true, fill: 'var(--ink-muted)' }) +
        svgBox(14, 32, 142, 114, { fill: 'var(--bg-canvas)' }) +
        svgText(85, 54, 'Tenant Reports', { size: 9.5, mono: true, fill: 'var(--ink-primary)' }) +
        svgText(85, 74, 'Honest vs. Strategic', { size: 8.5, fill: 'var(--ink-secondary)' }) +
        svgText(85, 92, 'Unconstrained RL:', { size: 8, mono: true, fill: 'var(--ink-muted)' }) +
        svgBox(26, 102, 118, 28, { fill: 'var(--g-red-soft)', stroke: 'var(--g-red)', rx: 4 }) +
        svgText(85, 119, '-19.13% Honest Drop', { size: 8, mono: true, fill: 'var(--g-red-ink)' }) +
        svgArrowRight(156, 89, 182, 'var(--g-green)') +
        svgBox(182, 28, 156, 122, { fill: 'var(--g-green-soft)', stroke: 'var(--g-green)' }) +
        svgText(260, 50, 'DSIC Mechanism Gate', { size: 9.5, mono: true, fill: 'var(--g-green-ink)' }) +
        svgText(260, 70, 'Protected Truthful RL', { size: 8.8, weight: 600, fill: 'var(--ink-primary)' }) +
        svgText(260, 90, '108 Neural Runs', { size: 8.2, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(260, 106, '36,864 Trajectories', { size: 8.2, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(260, 122, '5-Seed Supplement', { size: 8.2, mono: true, fill: 'var(--ink-secondary)' }) +
        svgArrowRight(338, 89, 364, 'var(--accent)') +
        svgBox(364, 32, 142, 114, { fill: 'var(--g-blue-soft)', stroke: 'var(--accent)' }) +
        svgText(435, 54, 'Protected Allocator', { size: 9.5, mono: true, fill: 'var(--g-blue-ink)' }) +
        svgText(435, 74, 'Honest SLA Guard', { size: 8.5, fill: 'var(--ink-primary)', weight: 600 }) +
        svgText(435, 98, '+16.13% Welfare', { size: 9.5, mono: true, weight: 700, fill: 'var(--g-green-ink)' }) +
        svgText(435, 116, '95% CI: 13.65-18.48%', { size: 8, mono: true, fill: 'var(--ink-secondary)' }) +
        svgText(435, 132, '32 Windows · 160 Cases', { size: 7.8, mono: true, fill: 'var(--ink-muted)' }) +
        svgText(260, 174, 'Strategic misreporting mitigated with verified confidence intervals', { size: 9, mono: true, fill: 'var(--ink-muted)' });
    }

    if (!body) return '';
    var meta = DIAGRAM_META[diagramKey] || { title: diagramKey };
    return (
      '<svg class="arch-diagram-svg" viewBox="0 0 520 186" width="100%" role="img" aria-label="' +
      getUtils().escapeHtml(meta.title) +
      '">' +
      '<title>' +
      getUtils().escapeHtml(meta.title) +
      '</title>' +
      body +
      '</svg>'
    );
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

  function renderProjectMetrics(metrics, u) {
    if (!Array.isArray(metrics) || !metrics.length) return '';
    return (
      '<div class="system-metrics">' +
      metrics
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

  function renderProjectFooter(project, u) {
    var parts = [];
    if (project.repoUrl) {
      var safeRepo = u.sanitizeUrl(project.repoUrl);
      if (safeRepo) {
        parts.push(
          '<a class="btn btn-xs btn-outline" href="' +
            safeRepo +
            '" target="_blank" rel="noopener noreferrer">Repository ↗</a>'
        );
      }
    }
    if (project.relatedPublicationId) {
      parts.push(buildRelatedPubLink(project.relatedPublicationId, u));
    }
    if (!parts.length) {
      return '<div class="system-footer"><span class="system-private-note">Private / Academic Implementation</span></div>';
    }
    return '<div class="system-footer">' + parts.join('') + '</div>';
  }

  function renderFeaturedPrimaryCard(project, u) {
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
    var caveatHtml = project.caveat
      ? '<p class="system-caveat"><strong>Note:</strong> ' + u.escapeHtml(project.caveat) + '</p>'
      : '';

    return (
      '<article class="featured-system-card accent-top--' +
      color +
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
      '</div>' +
      '</div>' +
      '<h3 class="system-title">' +
      u.escapeHtml(project.title) +
      '</h3>' +
      (project.subtitle
        ? '<p class="system-subtitle">' + u.escapeHtml(project.subtitle) + '</p>'
        : '') +
      '<p class="system-summary">' +
      u.escapeHtml(project.summary) +
      '</p>' +
      renderProjectListItems(project.architecture, 'system-arch-list', u) +
      renderProjectMetrics(project.metrics, u) +
      caveatHtml +
      renderProjectTags(project.tags, u) +
      renderProjectFooter(project, u) +
      '</div>' +
      (diagramSvg
        ? '<div class="featured-system-visual">' +
          '<div class="svg-diagram-frame">' +
          diagramSvg +
          '</div>' +
          (meta.caption
            ? '<p class="diagram-caption">' + u.escapeHtml(meta.caption) + '</p>'
            : '') +
          '</div>'
        : '') +
      '</article>'
    );
  }

  function renderGridCard(project, u) {
    var color = u.safeColor(project.color, 'blue');
    var diagramSvg = renderDiagramSvg(project.diagramKey);
    var starsHtml =
      project.stars && project.stars > 0
        ? '<span class="system-stars">' + u.getIconSvg('star', 13) + ' ' + u.escapeHtml(project.stars) + '</span>'
        : '';
    var updatedHtml = project.updated
      ? '<span class="system-updated">' + u.escapeHtml(project.updated) + '</span>'
      : '';
    var caveatHtml = project.caveat
      ? '<p class="system-caveat"><strong>Note:</strong> ' + u.escapeHtml(project.caveat) + '</p>'
      : '';

    return (
      '<article class="system-card accent-top--' +
      color +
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
      '</div>' +
      '</div>' +
      (diagramSvg ? '<div class="system-diagram-mini">' + diagramSvg + '</div>' : '') +
      '<h3 class="system-title">' +
      u.escapeHtml(project.title) +
      '</h3>' +
      (project.subtitle
        ? '<p class="system-subtitle">' + u.escapeHtml(project.subtitle) + '</p>'
        : '') +
      '<p class="system-summary">' +
      u.escapeHtml(project.summary) +
      '</p>' +
      renderProjectListItems(project.architecture, 'system-arch-list', u) +
      renderProjectMetrics(project.metrics, u) +
      caveatHtml +
      renderProjectTags(project.tags, u) +
      renderProjectFooter(project, u) +
      '</article>'
    );
  }

  Portfolio.renderProjects = function (container, data) {
    if (!container) return;
    var u = getUtils();
    var allProjects = Array.isArray(data)
      ? data.slice()
      : data && Array.isArray(data.projects)
        ? data.projects.slice()
        : [];

    var featuredOnly = container.getAttribute('data-featured-only') === 'true';
    var showFilters = container.getAttribute('data-show-filters') === 'true';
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
    var activeCategory = 'All';

    var filterHtml = '';
    if (showFilters) {
      filterHtml =
        '<div class="filter-bar">' +
        '<div class="filter-chips" role="group" aria-label="Filter projects by domain">' +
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
        '</div>' +
        '<span class="systems-count" aria-live="polite"></span>' +
        '</div>';
    }

    container.innerHTML = filterHtml + '<div class="systems-content"></div>';
    var contentEl = container.querySelector('.systems-content');
    var countEl = container.querySelector('.systems-count');

    function renderScoped() {
      var filtered = scoped.filter(function (p) {
        return activeCategory === 'All' || p.category === activeCategory;
      });

      if (countEl) {
        countEl.textContent =
          filtered.length === scoped.length
            ? scoped.length + (scoped.length === 1 ? ' system' : ' systems')
            : filtered.length + ' of ' + scoped.length + ' systems';
      }

      if (!filtered.length) {
        contentEl.innerHTML = '<div class="empty-state">No projects match this category.</div>';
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
        html += renderFeaturedPrimaryCard(primary, u);
      }
      if (rest.length) {
        html +=
          '<div class="systems-grid">' +
          rest
            .map(function (p) {
              return renderGridCard(p, u);
            })
            .join('') +
          '</div>';
      }
      contentEl.innerHTML = html;
    }

    renderScoped();

    container._projRender = {
      setCategory: function (nextCat) {
        activeCategory = nextCat;
        renderScoped();
      }
    };

    if (showFilters && container.dataset.projBound !== '1') {
      container.dataset.projBound = '1';
      container.addEventListener('click', function (e) {
        var chip = e.target.closest('.filter-chip[data-category]');
        if (!chip || !container.contains(chip)) return;
        var nextCat = chip.getAttribute('data-category') || 'All';
        container.querySelectorAll('.filter-chip[data-category]').forEach(function (btn) {
          var selected = btn === chip;
          btn.classList.toggle('is-active', selected);
          btn.setAttribute('aria-pressed', selected ? 'true' : 'false');
        });
        if (container._projRender) {
          container._projRender.setCategory(nextCat);
        }
      });
    }
  };
})(window);
