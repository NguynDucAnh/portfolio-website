import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';

const SHOWCASE_PROJECTS = [
  {
    id: 'harmonia-web',
    shortName: 'Harmonia',
    title: 'Harmonia-Web',
    repo: 'Harmonia-FA26SE066-GFA143 / Harmonia-Web',
    tag: 'CAPSTONE #01',
    badge: 'LIVE · VERCEL',
    accentDark: '#3B82F6',
    accentLight: '#1D4ED8',
    highlight: '#60A5FA',
    statPrimary: '350+ commits',
    statSecondary: '220+ PRs · 3.6 MB TS',
    stack: ['React 19', 'TypeScript', 'Vite 8', 'Ant Design 6', 'Verovio', 'WaveSurfer.js', 'SignalR'],
  },
  {
    id: 'skillhub-monorepo',
    shortName: 'SkillHub',
    title: 'SkillHub Monorepo',
    repo: 'memora-alpha / skillhub',
    tag: 'MONOREPO #02',
    badge: 'TURBOREPO · FULL-STACK',
    accentDark: '#3B82F6',
    accentLight: '#1D4ED8',
    highlight: '#7DD3FC',
    statPrimary: '121 commits',
    statSecondary: '18 PRs · pnpm',
    stack: ['Next.js 16', 'NestJS 11', 'Prisma', 'PostgreSQL', 'MongoDB', 'Redis / BullMQ'],
  },
  {
    id: 'documind-ai',
    shortName: 'DocuMind',
    title: 'DocuMind AI',
    repo: 'trieu-teach / SWPBl3',
    tag: 'AI PLATFORM #03',
    badge: 'CITED STUDY WORKSPACE',
    accentDark: '#3B82F6',
    accentLight: '#1D4ED8',
    highlight: '#93C5FD',
    statPrimary: '10 PRs',
    statSecondary: 'React 19 · MUI 9',
    stack: ['React 19', 'Material-UI 9', 'Vite 5', 'Firebase', 'Recharts', 'docx-preview'],
  },
  {
    id: 'simplequiz-fullstack',
    shortName: 'SimpleQuiz',
    title: 'SimpleQuiz MERN',
    repo: 'NguynDucAnh / AS4_FE + AS3_BE_Auth',
    tag: 'FULL-STACK #04',
    badge: 'SOLO MERN · JWT',
    accentDark: '#3B82F6',
    accentLight: '#1D4ED8',
    highlight: '#60A5FA',
    statPrimary: 'Paired FE+BE',
    statSecondary: 'Redux + Express 5',
    stack: ['React 19', 'Redux Toolkit', 'Express 5', 'MongoDB', 'JWT Auth', 'Axios'],
  },
];

const BAR_COUNT = 15;
const LOUVER_COUNT = 12;

// Precomputed normalized harmonic wave amplitudes (48 bars) for Harmonia WaveSurfer preview
const HARMONIA_WAVE = [
  0.22, 0.34, 0.52, 0.44, 0.68, 0.84, 0.74, 0.56, 0.38, 0.62, 0.92, 0.86,
  0.64, 0.48, 0.36, 0.54, 0.78, 0.95, 0.88, 0.7, 0.5, 0.34, 0.46, 0.66,
  0.82, 0.72, 0.58, 0.4, 0.6, 0.9, 0.96, 0.76, 0.54, 0.42, 0.64, 0.8,
  0.68, 0.52, 0.38, 0.48, 0.72, 0.86, 0.62, 0.44, 0.32, 0.42, 0.3, 0.2,
];

function createRoundedRectShape(width, height, radius) {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);

  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

function createRoundedRectPath(width, height, radius) {
  const path = new THREE.Path();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);

  path.moveTo(-hw + r, -hh);
  path.lineTo(hw - r, -hh);
  path.quadraticCurveTo(hw, -hh, hw, -hh + r);
  path.lineTo(hw, hh - r);
  path.quadraticCurveTo(hw, hh, hw - r, hh);
  path.lineTo(-hw + r, hh);
  path.quadraticCurveTo(-hw, hh, -hw, hh - r);
  path.lineTo(-hw, -hh + r);
  path.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return path;
}

function fillRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawScreenBase(ctx, project, projectIdx) {
  const W = 1024;
  const H = 640;

  // Deep architectural ink canvas (#090D16 -> #0C1220)
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#090D16');
  bg.addColorStop(1, '#0E1525');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Crisp top hairline cobalt accent
  ctx.fillStyle = '#3B82F6';
  ctx.fillRect(0, 0, W, 3);

  // Architectural header bar (zero macOS traffic lights!)
  ctx.fillStyle = '#101726';
  ctx.fillRect(0, 3, W, 56);
  ctx.fillStyle = 'rgba(216, 226, 245, 0.12)';
  ctx.fillRect(0, 59, W, 1);

  // DA. Monogram badge
  fillRoundedRect(ctx, 26, 15, 48, 30, 6);
  ctx.fillStyle = 'rgba(59, 130, 246, 0.18)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(96, 165, 250, 0.45)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = '#F1F5FB';
  ctx.font = '700 16px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillText('DA.', 37, 36);

  // Repo path
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  ctx.fillText(project.repo, 90, 36);

  // Right badge
  ctx.fillStyle = '#60A5FA';
  ctx.font = '600 13px "JetBrains Mono", monospace';
  const badgeW = ctx.measureText(project.badge).width;
  ctx.fillText(project.badge, W - badgeW - 32, 36);

  // Right architectural spec rail (x: 740..1024)
  ctx.fillStyle = 'rgba(18, 23, 34, 0.82)';
  ctx.fillRect(744, 60, 280, H - 108);
  ctx.fillStyle = 'rgba(216, 226, 245, 0.1)';
  ctx.fillRect(744, 60, 1, H - 108);

  // Spec rail content
  ctx.fillStyle = '#60A5FA';
  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillText(project.tag, 770, 98);

  ctx.fillStyle = '#F1F5FB';
  ctx.font = '700 24px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillText(project.title, 770, 134);

  // Key metrics hairline ledger
  ctx.fillStyle = 'rgba(216, 226, 245, 0.1)';
  ctx.fillRect(770, 156, 226, 1);

  ctx.fillStyle = '#F1F5FB';
  ctx.font = '700 26px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillText(project.statPrimary, 770, 196);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillText(project.statSecondary, 770, 222);

  ctx.fillStyle = 'rgba(216, 226, 245, 0.1)';
  ctx.fillRect(770, 244, 226, 1);

  // Verified Stack list
  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('VERIFIED STACK', 770, 274);

  let tagX = 770;
  let tagY = 294;
  ctx.font = '500 13.5px "JetBrains Mono", monospace';
  for (let i = 0; i < project.stack.length; i += 1) {
    const label = project.stack[i];
    const tw = ctx.measureText(label).width + 20;
    if (tagX + tw > 998) {
      tagX = 770;
      tagY += 34;
    }
    fillRoundedRect(ctx, tagX, tagY, tw, 26, 5);
    ctx.fillStyle = 'rgba(59, 130, 246, 0.12)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(148, 184, 240, 0.22)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = '#DBEAFE';
    ctx.fillText(label, tagX + 10, tagY + 17);
    tagX += tw + 8;
  }

  // Author signature at bottom of rail
  ctx.fillStyle = 'rgba(216, 226, 245, 0.1)';
  ctx.fillRect(770, 502, 226, 1);
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillText('Nguyen Duc Anh · HCMC', 770, 528);
  ctx.fillStyle = '#60A5FA';
  ctx.fillText('@NguynDucAnh', 770, 550);

  // Bottom status bar
  ctx.fillStyle = '#0C121E';
  ctx.fillRect(0, H - 48, W, 48);
  ctx.fillStyle = 'rgba(216, 226, 245, 0.11)';
  ctx.fillRect(0, H - 48, W, 1);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 13.5px "JetBrains Mono", monospace';
  ctx.fillText(
    `0${projectIdx + 1} / 0${SHOWCASE_PROJECTS.length}   ·   CLICK DISPLAY TO SWITCH PROJECT`,
    28,
    H - 19,
  );

  // Project progress pips on bottom right
  for (let i = 0; i < SHOWCASE_PROJECTS.length; i += 1) {
    const px = W - 128 + i * 26;
    fillRoundedRect(ctx, px, H - 27, i === projectIdx ? 18 : 8, 6, 3);
    ctx.fillStyle = i === projectIdx ? '#3B82F6' : 'rgba(148, 163, 184, 0.28)';
    ctx.fill();
  }
}

function drawHarmoniaDynamic(ctx, phase) {
  // Panel 1: Verovio Musical Staff Engraving (x: 28..716, y: 82..354)
  fillRoundedRect(ctx, 28, 82, 688, 272, 10);
  ctx.fillStyle = '#111827';
  ctx.fill();
  ctx.strokeStyle = 'rgba(216, 226, 245, 0.12)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 12.5px "JetBrains Mono", monospace';
  ctx.fillText('VEROVIO · SHEET MUSIC ENGRAVING', 48, 110);
  ctx.fillStyle = '#60A5FA';
  ctx.fillText('SATB CHOIR · 4/4 · 96 BPM', 494, 110);

  // Two crisp 5-line musical staves
  const staves = [150, 250];
  for (let s = 0; s < staves.length; s += 1) {
    const sy = staves[s];
    ctx.strokeStyle = 'rgba(216, 226, 245, 0.24)';
    ctx.lineWidth = 1.2;
    for (let line = 0; line < 5; line += 1) {
      ctx.beginPath();
      ctx.moveTo(52, sy + line * 14);
      ctx.lineTo(692, sy + line * 14);
      ctx.stroke();
    }
    // Vertical measure barlines
    for (let bar = 0; bar <= 3; bar += 1) {
      const bx = 52 + bar * 213.3;
      ctx.beginPath();
      ctx.moveTo(bx, sy);
      ctx.lineTo(bx, sy + 56);
      ctx.stroke();
    }
  }

  // Stylized crisp engraved notes on both staves
  const notes = [
    // Staff 1
    { x: 108, y: 178, stemUp: true },
    { x: 158, y: 164, stemUp: true },
    { x: 208, y: 157, stemUp: false },
    { x: 304, y: 171, stemUp: true },
    { x: 356, y: 164, stemUp: true },
    { x: 406, y: 150, stemUp: false },
    { x: 518, y: 164, stemUp: true },
    { x: 572, y: 178, stemUp: true },
    { x: 632, y: 171, stemUp: true },
    // Staff 2
    { x: 112, y: 278, stemUp: true },
    { x: 166, y: 271, stemUp: true },
    { x: 218, y: 264, stemUp: false },
    { x: 312, y: 285, stemUp: true },
    { x: 370, y: 271, stemUp: true },
    { x: 422, y: 257, stemUp: false },
    { x: 526, y: 264, stemUp: false },
    { x: 586, y: 278, stemUp: true },
    { x: 642, y: 271, stemUp: true },
  ];

  const cursorX = 56 + phase * 630;
  for (let i = 0; i < notes.length; i += 1) {
    const n = notes[i];
    const isNear = Math.abs(n.x - cursorX) < 34;
    ctx.fillStyle = isNear ? '#60A5FA' : '#E2E8F0';
    ctx.strokeStyle = isNear ? '#60A5FA' : '#CBD5E1';
    ctx.lineWidth = 2;

    // Oval notehead
    ctx.save();
    ctx.translate(n.x, n.y);
    ctx.rotate(-0.28);
    ctx.beginPath();
    ctx.ellipse(0, 0, 7.5, 5.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Stem
    ctx.beginPath();
    if (n.stemUp) {
      ctx.moveTo(n.x + 6.5, n.y);
      ctx.lineTo(n.x + 6.5, n.y - 32);
    } else {
      ctx.moveTo(n.x - 6.5, n.y);
      ctx.lineTo(n.x - 6.5, n.y + 32);
    }
    ctx.stroke();
  }

  // Animated vertical Verovio playhead cursor
  ctx.fillStyle = '#3B82F6';
  ctx.fillRect(cursorX, 136, 2.5, 194);
  ctx.fillStyle = 'rgba(59, 130, 246, 0.14)';
  ctx.fillRect(cursorX - 10, 136, 22, 194);

  // Panel 2: WaveSurfer.js Live Audio Waveform (x: 28..716, y: 374..568)
  fillRoundedRect(ctx, 28, 374, 688, 194, 10);
  ctx.fillStyle = '#111827';
  ctx.fill();
  ctx.strokeStyle = 'rgba(216, 226, 245, 0.12)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 12.5px "JetBrains Mono", monospace';
  ctx.fillText('WAVESURFER.JS · MULTI-TRACK REHEARSAL AUDIO', 48, 402);

  // SignalR live badge
  ctx.fillStyle = '#34D399';
  ctx.beginPath();
  ctx.arc(522, 398, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#CBD5E1';
  ctx.fillText('SIGNALR 4-ROLE SYNC', 534, 402);

  // Center baseline
  const waveMidY = 474;
  ctx.fillStyle = 'rgba(148, 163, 184, 0.16)';
  ctx.fillRect(48, waveMidY, 648, 1);

  const barCount = HARMONIA_WAVE.length;
  const barStep = 648 / barCount;
  const activeIdx = Math.floor(phase * barCount);

  for (let i = 0; i < barCount; i += 1) {
    const baseAmp = HARMONIA_WAVE[i];
    const shimmer = 1 + 0.08 * Math.sin(phase * Math.PI * 4 + i * 0.45);
    const barH = Math.max(10, baseAmp * 92 * shimmer);
    const bx = 50 + i * barStep;
    const isPlayed = i <= activeIdx;

    fillRoundedRect(ctx, bx, waveMidY - barH / 2, barStep - 4.5, barH, 2.5);
    ctx.fillStyle = isPlayed
      ? i === activeIdx
        ? '#93C5FD'
        : '#3B82F6'
      : 'rgba(148, 163, 184, 0.28)';
    ctx.fill();
  }

  // Bottom voice track legend
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillText('TRACKS:  SOPRANO  ·  ALTO  ·  TENOR  ·  BASS', 48, 548);
  ctx.fillStyle = '#60A5FA';
  const secs = Math.floor(phase * 185);
  const mm = String(Math.floor(secs / 60)).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');
  ctx.fillText(`${mm}:${ss} / 03:05`, 596, 548);
}

function drawSkillHubDynamic(ctx, phase) {
  // Architectural Monorepo Topology Board
  fillRoundedRect(ctx, 28, 82, 688, 486, 10);
  ctx.fillStyle = '#111827';
  ctx.fill();
  ctx.strokeStyle = 'rgba(216, 226, 245, 0.12)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 12.5px "JetBrains Mono", monospace';
  ctx.fillText('TURBOREPO · FULL-STACK SERVICE TOPOLOGY', 48, 112);
  ctx.fillStyle = '#60A5FA';
  ctx.fillText('PNPM WORKSPACE', 576, 112);

  // Subtle connector wires
  ctx.strokeStyle = 'rgba(96, 165, 250, 0.35)';
  ctx.lineWidth = 2;
  // Web -> API
  ctx.beginPath();
  ctx.moveTo(256, 260);
  ctx.lineTo(318, 260);
  ctx.stroke();
  // API -> 3 Data stores
  const dbYs = [194, 290, 386];
  for (let i = 0; i < dbYs.length; i += 1) {
    ctx.beginPath();
    ctx.moveTo(516, 260);
    ctx.lineTo(542, 260);
    ctx.lineTo(542, dbYs[i]);
    ctx.lineTo(564, dbYs[i]);
    ctx.stroke();
  }

  // Animated cobalt data pulse travelling across topology
  const pulse1X = 256 + ((phase * 2) % 1) * 62;
  ctx.fillStyle = '#60A5FA';
  ctx.beginPath();
  ctx.arc(pulse1X, 260, 4.5, 0, Math.PI * 2);
  ctx.fill();

  const dbIdx = Math.floor(phase * 3) % 3;
  const subP = (phase * 3) % 1;
  const targetY = dbYs[dbIdx];
  const pulse2Y = 260 + (targetY - 260) * Math.min(1, subP * 1.6);
  ctx.fillStyle = '#93C5FD';
  ctx.beginPath();
  ctx.arc(542, pulse2Y, 4.2, 0, Math.PI * 2);
  ctx.fill();

  // Node 1: apps/web (Next.js 16)
  fillRoundedRect(ctx, 48, 148, 208, 232, 8);
  ctx.fillStyle = '#161F31';
  ctx.fill();
  ctx.strokeStyle = 'rgba(59, 130, 246, 0.5)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.fillStyle = '#60A5FA';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('apps/web', 66, 176);
  ctx.fillStyle = '#F1F5FB';
  ctx.font = '700 19px "Bricolage Grotesque", sans-serif';
  ctx.fillText('Next.js 16', 66, 204);
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 12.5px "JetBrains Mono", monospace';
  ctx.fillText('React 19 · TanStack Q5', 66, 226);

  const portals = ['User Portal', 'Staff Operations', 'Admin Console'];
  for (let i = 0; i < portals.length; i += 1) {
    const py = 246 + i * 38;
    fillRoundedRect(ctx, 64, py, 176, 28, 5);
    ctx.fillStyle = 'rgba(59, 130, 246, 0.14)';
    ctx.fill();
    ctx.fillStyle = '#E2E8F0';
    ctx.font = '500 13px "Be Vietnam Pro", sans-serif';
    ctx.fillText(portals[i], 76, py + 19);
  }

  // Node 2: apps/api (NestJS 11)
  fillRoundedRect(ctx, 318, 172, 198, 184, 8);
  ctx.fillStyle = '#161F31';
  ctx.fill();
  ctx.strokeStyle = 'rgba(216, 226, 245, 0.22)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.fillStyle = '#7DD3FC';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('apps/api', 336, 200);
  ctx.fillStyle = '#F1F5FB';
  ctx.font = '700 19px "Bricolage Grotesque", sans-serif';
  ctx.fillText('NestJS 11', 336, 228);
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 12.5px "JetBrains Mono", monospace';
  ctx.fillText('Strict TypeScript', 336, 250);

  fillRoundedRect(ctx, 334, 272, 166, 62, 6);
  ctx.fillStyle = 'rgba(59, 130, 246, 0.12)';
  ctx.fill();
  ctx.fillStyle = '#DBEAFE';
  ctx.font = '600 12.5px "JetBrains Mono", monospace';
  ctx.fillText('Credit Fee Policy', 346, 297);
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 12px "JetBrains Mono", monospace';
  ctx.fillText('Versioned Ledger', 346, 318);

  // Node 3: Data Layer (Postgres, MongoDB, Redis)
  const dbs = [
    { name: 'PostgreSQL', sub: 'Prisma ORM', y: 158 },
    { name: 'MongoDB', sub: 'Document Store', y: 254 },
    { name: 'Redis + BullMQ', sub: 'Async Queues', y: 350 },
  ];
  for (let i = 0; i < dbs.length; i += 1) {
    const db = dbs[i];
    const active = i === dbIdx;
    fillRoundedRect(ctx, 564, db.y, 132, 72, 8);
    ctx.fillStyle = active ? 'rgba(59, 130, 246, 0.16)' : '#161F31';
    ctx.fill();
    ctx.strokeStyle = active ? '#60A5FA' : 'rgba(216, 226, 245, 0.14)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.fillStyle = '#F1F5FB';
    ctx.font = '600 14px "Bricolage Grotesque", sans-serif';
    ctx.fillText(db.name, 578, db.y + 32);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 11.5px "JetBrains Mono", monospace';
    ctx.fillText(db.sub, 578, db.y + 52);
  }

  // Bottom architecture summary strip
  fillRoundedRect(ctx, 48, 456, 648, 86, 8);
  ctx.fillStyle = '#0D1320';
  ctx.fill();
  ctx.strokeStyle = 'rgba(216, 226, 245, 0.1)';
  ctx.stroke();

  ctx.fillStyle = '#60A5FA';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('KEY ENGINEERING CONTRIBUTIONS', 68, 484);
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '500 14.5px "Be Vietnam Pro", sans-serif';
  ctx.fillText('Redesigned User / Staff / Admin portals & versioned credit fee policies', 68, 516);
}

function drawDocuMindDynamic(ctx, phase) {
  // Split Architectural Document Reader + AI Citations
  // Left Document Surface
  fillRoundedRect(ctx, 28, 82, 344, 486, 10);
  ctx.fillStyle = '#111827';
  ctx.fill();
  ctx.strokeStyle = 'rgba(216, 226, 245, 0.12)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('DOCUMENT VIEWER · DOCX / XLSX', 48, 112);

  // Document heading & outline lines
  ctx.fillStyle = '#F1F5FB';
  ctx.font = '700 18px "Bricolage Grotesque", sans-serif';
  ctx.fillText('Software Architecture Spec', 48, 152);

  ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
  ctx.fillRect(48, 174, 280, 9);
  ctx.fillRect(48, 194, 246, 9);
  ctx.fillRect(48, 214, 294, 9);

  // Highlighted source citation passage
  const glowAlpha = 0.14 + 0.08 * Math.sin(phase * Math.PI * 2);
  fillRoundedRect(ctx, 44, 244, 312, 106, 8);
  ctx.fillStyle = `rgba(59, 130, 246, ${glowAlpha.toFixed(3)})`;
  ctx.fill();
  ctx.strokeStyle = '#3B82F6';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = '#60A5FA';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('SOURCE EXCERPT [§ 2.4]', 60, 270);
  ctx.fillStyle = '#E2E8F0';
  ctx.font = '500 13.5px "Be Vietnam Pro", sans-serif';
  ctx.fillText('Lazy-loaded role routes isolate', 60, 298);
  ctx.fillText('student study sets & admin review.', 60, 322);

  // Lower chart/table preview lines
  ctx.fillStyle = 'rgba(148, 163, 184, 0.22)';
  ctx.fillRect(48, 382, 260, 9);
  ctx.fillRect(48, 402, 290, 9);

  // Mini Recharts progress bars inside document
  const bars = [0.68, 0.86, 0.54, 0.92, 0.74];
  for (let i = 0; i < bars.length; i += 1) {
    const bh = bars[i] * 78;
    fillRoundedRect(ctx, 56 + i * 56, 526 - bh, 34, bh, 4);
    ctx.fillStyle = i === 3 ? '#3B82F6' : 'rgba(148, 184, 240, 0.28)';
    ctx.fill();
  }

  // Right AI Citation Panel
  fillRoundedRect(ctx, 388, 82, 328, 486, 10);
  ctx.fillStyle = '#111827';
  ctx.fill();
  ctx.strokeStyle = 'rgba(216, 226, 245, 0.12)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = '#60A5FA';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('AI SYNTHESIS · CITED ANSWERS', 408, 112);

  // Citation Card 1
  fillRoundedRect(ctx, 408, 136, 288, 164, 8);
  ctx.fillStyle = '#161F31';
  ctx.fill();
  ctx.strokeStyle = 'rgba(96, 165, 250, 0.35)';
  ctx.stroke();

  ctx.fillStyle = '#F1F5FB';
  ctx.font = '600 14.5px "Be Vietnam Pro", sans-serif';
  ctx.fillText('Key Takeaway Summary', 424, 168);
  ctx.fillStyle = '#CBD5E1';
  ctx.font = '400 13.5px "Be Vietnam Pro", sans-serif';
  ctx.fillText('Documents parse client-side', 424, 198);
  ctx.fillText('with instant citation anchors', 424, 222);
  ctx.fillText('and Firebase sync.', 424, 246);

  fillRoundedRect(ctx, 424, 262, 86, 24, 5);
  ctx.fillStyle = 'rgba(59, 130, 246, 0.22)';
  ctx.fill();
  ctx.fillStyle = '#93C5FD';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('[1] § 2.4', 435, 278);

  // Citation Card 2
  fillRoundedRect(ctx, 408, 322, 288, 146, 8);
  ctx.fillStyle = '#161F31';
  ctx.fill();
  ctx.strokeStyle = 'rgba(216, 226, 245, 0.14)';
  ctx.stroke();

  ctx.fillStyle = '#F1F5FB';
  ctx.font = '600 14.5px "Be Vietnam Pro", sans-serif';
  ctx.fillText('Supported Formats', 424, 354);
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 13px "JetBrains Mono", monospace';
  ctx.fillText('· docx-preview  (Word)', 424, 386);
  ctx.fillText('· read-excel-file (XLSX)', 424, 412);
  ctx.fillText('· react-markdown (Notes)', 424, 438);

  // Active status row at bottom right
  const scanW = 70 + Math.round(140 * (0.5 + 0.5 * Math.sin(phase * Math.PI * 2)));
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 12px "JetBrains Mono", monospace';
  ctx.fillText('FIREBASE + MUI 9 WORKSPACE', 408, 514);
  fillRoundedRect(ctx, 408, 528, 288, 6, 3);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.2)';
  ctx.fill();
  fillRoundedRect(ctx, 408, 528, scanW, 6, 3);
  ctx.fillStyle = '#3B82F6';
  ctx.fill();
}

function drawSimpleQuizDynamic(ctx, phase) {
  // Split Client + Express 5 JWT REST API Architecture
  fillRoundedRect(ctx, 28, 82, 688, 486, 10);
  ctx.fillStyle = '#111827';
  ctx.fill();
  ctx.strokeStyle = 'rgba(216, 226, 245, 0.12)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 12.5px "JetBrains Mono", monospace';
  ctx.fillText('MERN FULL-STACK · JWT ROLE AUTHORIZATION', 48, 112);

  // Left: Redux Toolkit Client Slice
  fillRoundedRect(ctx, 48, 136, 250, 310, 8);
  ctx.fillStyle = '#161F31';
  ctx.fill();
  ctx.strokeStyle = 'rgba(59, 130, 246, 0.42)';
  ctx.stroke();

  ctx.fillStyle = '#60A5FA';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('AS4_FE · REACT 19 CLIENT', 66, 166);

  const slices = [
    { k: 'authSlice', v: 'Bearer JWT' },
    { k: 'quizSlice', v: 'Timed Attempt' },
    { k: 'adminSlice', v: 'Question CRUD' },
    { k: 'axiosClient', v: 'Auto-Refresh' },
  ];
  for (let i = 0; i < slices.length; i += 1) {
    const sy = 190 + i * 60;
    fillRoundedRect(ctx, 64, sy, 218, 46, 6);
    ctx.fillStyle = '#0E1525';
    ctx.fill();
    ctx.fillStyle = '#F1F5FB';
    ctx.font = '600 13.5px "JetBrains Mono", monospace';
    ctx.fillText(slices[i].k, 78, sy + 20);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 12px "JetBrains Mono", monospace';
    ctx.fillText(slices[i].v, 78, sy + 37);
  }

  // Right: Express 5 + MongoDB REST Endpoints
  fillRoundedRect(ctx, 326, 136, 370, 310, 8);
  ctx.fillStyle = '#161F31';
  ctx.fill();
  ctx.strokeStyle = 'rgba(216, 226, 245, 0.16)';
  ctx.stroke();

  ctx.fillStyle = '#7DD3FC';
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillText('AS3_BE_Auth · EXPRESS 5 + MONGODB', 344, 166);

  const endpoints = [
    { method: 'POST', path: '/api/auth/login', status: '200 JWT' },
    { method: 'GET ', path: '/api/quizzes', status: '200 OK' },
    { method: 'POST', path: '/api/admin/questions', status: '201 ADMIN' },
    { method: 'POST', path: '/api/quizzes/submit', status: '200 SCORE' },
  ];
  const activeRow = Math.floor(phase * endpoints.length) % endpoints.length;

  for (let i = 0; i < endpoints.length; i += 1) {
    const ep = endpoints[i];
    const ey = 190 + i * 60;
    const isActive = i === activeRow;
    fillRoundedRect(ctx, 342, ey, 338, 46, 6);
    ctx.fillStyle = isActive ? 'rgba(59, 130, 246, 0.18)' : '#0E1525';
    ctx.fill();
    if (isActive) {
      ctx.strokeStyle = '#60A5FA';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }

    ctx.fillStyle = ep.method.trim() === 'POST' ? '#60A5FA' : '#34D399';
    ctx.font = '700 12.5px "JetBrains Mono", monospace';
    ctx.fillText(ep.method, 356, ey + 28);

    ctx.fillStyle = '#F1F5FB';
    ctx.font = '500 13px "JetBrains Mono", monospace';
    ctx.fillText(ep.path, 404, ey + 28);

    ctx.fillStyle = isActive ? '#93C5FD' : '#94A3B8';
    ctx.font = '600 11.5px "JetBrains Mono", monospace';
    ctx.fillText(ep.status, 598, ey + 28);
  }

  // Bottom verification strip
  fillRoundedRect(ctx, 48, 468, 648, 74, 8);
  ctx.fillStyle = '#0D1320';
  ctx.fill();
  ctx.strokeStyle = 'rgba(216, 226, 245, 0.1)';
  ctx.stroke();
  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 13.5px "JetBrains Mono", monospace';
  ctx.fillText('SECURITY:  bcryptjs password hashing  ·  stateless JWT  ·  role middleware', 68, 510);
}

function drawDisplayFrame(ctx, bgCanvas, projectIdx, phase) {
  ctx.drawImage(bgCanvas, 0, 0);
  switch (projectIdx) {
    case 0:
      drawHarmoniaDynamic(ctx, phase);
      break;
    case 1:
      drawSkillHubDynamic(ctx, phase);
      break;
    case 2:
      drawDocuMindDynamic(ctx, phase);
      break;
    default:
      drawSimpleQuizDynamic(ctx, phase);
      break;
  }
}

function drawFloatingSpecCard(ctx, project, projectIdx) {
  const W = 512;
  const H = 300;
  ctx.clearRect(0, 0, W, H);

  // High-contrast architectural obsidian slate in both Dark & Light modes (zero washout)
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#0E1525');
  bg.addColorStop(1, '#162033');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Crisp top cobalt accent bar
  ctx.fillStyle = '#3B82F6';
  ctx.fillRect(0, 0, W, 7);

  // Precision perimeter frame
  ctx.strokeStyle = 'rgba(148, 184, 240, 0.36)';
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, W - 3, H - 3);

  // Top header row
  ctx.fillStyle = '#60A5FA';
  ctx.font = '700 22px "JetBrains Mono", monospace';
  ctx.fillText('DA. · @NguynDucAnh', 32, 54);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText(`0${projectIdx + 1}/0${SHOWCASE_PROJECTS.length}`, 426, 54);

  // Hairline divider
  ctx.fillStyle = 'rgba(216, 226, 245, 0.18)';
  ctx.fillRect(32, 74, W - 64, 2);

  // Project Title
  ctx.fillStyle = '#F8FAFC';
  ctx.font = '700 34px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.fillText(project.title, 32, 130);

  // Stats
  ctx.fillStyle = '#60A5FA';
  ctx.font = '700 22px "JetBrains Mono", monospace';
  ctx.fillText(project.statPrimary, 32, 174);

  // Interactive Case Study affordance badge on right of stats row
  fillRoundedRect(ctx, 336, 150, 144, 30, 6);
  ctx.fillStyle = 'rgba(59, 130, 246, 0.22)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(96, 165, 250, 0.58)';
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.fillStyle = '#DBEAFE';
  ctx.font = '700 13.5px "JetBrains Mono", monospace';
  ctx.fillText('CASE STUDY ↗', 351, 170);

  ctx.fillStyle = '#CBD5E1';
  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillText(project.statSecondary, 32, 206);

  // Bottom stack pills (first 3)
  let px = 32;
  ctx.font = '600 15px "JetBrains Mono", monospace';
  const topStack = project.stack.slice(0, 3);
  for (let i = 0; i < topStack.length; i += 1) {
    const label = topStack[i];
    const w = ctx.measureText(label).width + 24;
    fillRoundedRect(ctx, px, 234, w, 34, 6);
    ctx.fillStyle = 'rgba(59, 130, 246, 0.22)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(96, 165, 250, 0.35)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#EFF6FF';
    ctx.fillText(label, px + 12, 256);
    px += w + 10;
  }
}

function drawRearMonogramPlate(ctx) {
  const W = 512;
  const H = 256;
  ctx.fillStyle = '#182030';
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, W - 16, H - 16);

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '700 88px "Bricolage Grotesque", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('DA.', W / 2, 124);

  ctx.fillStyle = '#60A5FA';
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.fillText('@NguynDucAnh', W / 2, 176);

  ctx.fillStyle = '#94A3B8';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  ctx.fillText('NGUYEN DUC ANH  ·  HCMC STUDIO', W / 2, 214);
  ctx.textAlign = 'left';
}

function getHarmonicTargetHeight(barIdx, projectIdx, t, animate) {
  const norm = barIdx / (BAR_COUNT - 1); // 0..1
  const centerEnv = Math.sin(norm * Math.PI); // arch envelope
  const waveTime = animate ? t : 0.8;

  if (projectIdx === 0) {
    // Harmonia: expressive acoustic dual-harmonic waveform
    const w1 = Math.sin(norm * Math.PI * 3.0 - waveTime * 2.1);
    const w2 = Math.cos(norm * Math.PI * 5.0 + waveTime * 1.4);
    return 0.16 + centerEnv * (0.42 + 0.18 * w1 + 0.09 * w2);
  }
  if (projectIdx === 1) {
    // SkillHub: structured 3-tier monorepo clusters (Web / API / Data)
    const cluster = barIdx < 5 ? 0.54 : barIdx < 10 ? 0.72 : 0.44;
    const step = ((barIdx % 5) / 4) * 0.14;
    const breath = 0.04 * Math.sin(waveTime * 1.6 + barIdx * 0.5);
    return Math.max(0.16, cluster - step + breath);
  }
  if (projectIdx === 2) {
    // DocuMind: calm editorial ascending document cadence
    const cadence = 0.22 + 0.48 * Math.pow(Math.sin((norm * 0.85 + 0.08) * Math.PI), 0.7);
    const breath = 0.05 * Math.sin(waveTime * 1.3 + barIdx * 0.35);
    return Math.max(0.16, cadence + breath);
  }
  // SimpleQuiz: symmetric REST request/response pulse
  const sym = 1 - Math.abs(norm - 0.5) * 1.6;
  const pulse = 0.07 * Math.sin(waveTime * 2.0 - Math.abs(norm - 0.5) * 6);
  return Math.max(0.16, 0.2 + Math.max(0, sym) * 0.5 + pulse);
}

export default function HeroModel({
  active = true,
  reducedMotion = false,
  isPaused = false,
  themeMode = 'dark',
  projectIdx = 0,
  onCycleProject,
  onOpenCaseStudy,
}) {
  const rootRef = useRef(null);
  const specCardRef = useRef(null);
  const barsRef = useRef(null);
  const louversRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [cardHovered, setCardHovered] = useState(false);

  const invalidate = useThree((state) => state.invalidate);
  const isDark = themeMode === 'dark';
  const safeIdx = projectIdx % SHOWCASE_PROJECTS.length;
  const activeProject = SHOWCASE_PROJECTS[safeIdx];

  // Build custom CNC-bevelled geometries once & dispose cleanly on unmount
  const geometries = useMemo(() => {
    // 1. Main unibody studio display chassis (rounded bevelled aluminum slab)
    const chassisShape = createRoundedRectShape(2.12, 1.36, 0.072);
    const chassisGeo = new THREE.ExtrudeGeometry(chassisShape, {
      depth: 0.048,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.014,
      bevelSegments: 5,
      curveSegments: 16,
    });
    chassisGeo.center();

    // 2. Machined metallic front chamfer rim (rounded frame with hollow center)
    const rimOuter = createRoundedRectShape(2.13, 1.37, 0.074);
    const rimHole = createRoundedRectPath(1.98, 1.22, 0.036);
    rimOuter.holes.push(rimHole);
    const rimGeo = new THREE.ExtrudeGeometry(rimOuter, {
      depth: 0.01,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.004,
      bevelSegments: 3,
      curveSegments: 16,
    });
    rimGeo.center();

    // 3. Weighted rounded rectangular stand plinth base
    const baseShape = createRoundedRectShape(0.84, 0.54, 0.06);
    const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
      depth: 0.022,
      bevelEnabled: true,
      bevelThickness: 0.007,
      bevelSize: 0.007,
      bevelSegments: 4,
      curveSegments: 14,
    });
    baseGeo.rotateX(-Math.PI / 2);
    baseGeo.center();

    // 4. Floating glass spec card bevelled frame
    const cardShape = createRoundedRectShape(0.76, 0.45, 0.04);
    const cardGeo = new THREE.ExtrudeGeometry(cardShape, {
      depth: 0.014,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.005,
      bevelSegments: 4,
      curveSegments: 12,
    });
    cardGeo.center();

    // 5. Harmonic pillar unit geometry (scaled dynamically via InstancedMesh)
    const barGeo = new THREE.BoxGeometry(0.032, 1, 0.032);
    // 6. Rear ventilation louver bar
    const louverGeo = new THREE.BoxGeometry(0.012, 0.075, 0.008);

    return { chassisGeo, rimGeo, baseGeo, cardGeo, barGeo, louverGeo };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((geo) => geo.dispose());
    };
  }, [geometries]);

  // Persistent offscreen canvases & CanvasTextures allocated once and disposed cleanly
  const textures = useMemo(() => {
    // Main high-DPI screen texture (1024x640)
    const screenBgCanvas = document.createElement('canvas');
    screenBgCanvas.width = 1024;
    screenBgCanvas.height = 640;
    const screenBgCtx = screenBgCanvas.getContext('2d');

    const screenCanvas = document.createElement('canvas');
    screenCanvas.width = 1024;
    screenCanvas.height = 640;
    const screenCtx = screenCanvas.getContext('2d');

    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.colorSpace = THREE.SRGBColorSpace;
    screenTexture.anisotropy = 8;

    // Floating telemetry glass card texture (512x300)
    const cardCanvas = document.createElement('canvas');
    cardCanvas.width = 512;
    cardCanvas.height = 300;
    const cardCtx = cardCanvas.getContext('2d');

    const cardTexture = new THREE.CanvasTexture(cardCanvas);
    cardTexture.colorSpace = THREE.SRGBColorSpace;
    cardTexture.anisotropy = 4;

    // Rear etched monogram plate texture (512x256)
    const rearCanvas = document.createElement('canvas');
    rearCanvas.width = 512;
    rearCanvas.height = 256;
    const rearCtx = rearCanvas.getContext('2d');
    drawRearMonogramPlate(rearCtx);

    const rearTexture = new THREE.CanvasTexture(rearCanvas);
    rearTexture.colorSpace = THREE.SRGBColorSpace;
    rearTexture.anisotropy = 4;
    rearTexture.needsUpdate = true;

    return {
      screenBgCanvas,
      screenBgCtx,
      screenCanvas,
      screenCtx,
      screenTexture,
      cardCanvas,
      cardCtx,
      cardTexture,
      rearTexture,
    };
  }, []);

  useEffect(() => {
    return () => {
      textures.screenTexture.dispose();
      textures.cardTexture.dispose();
      textures.rearTexture.dispose();
    };
  }, [textures]);

  // Redraw static backdrop + floating spec card whenever project or theme changes
  useEffect(() => {
    drawScreenBase(textures.screenBgCtx, activeProject, safeIdx);
    drawDisplayFrame(textures.screenCtx, textures.screenBgCanvas, safeIdx, 0.36);
    textures.screenTexture.needsUpdate = true;

    drawFloatingSpecCard(textures.cardCtx, activeProject, safeIdx);
    textures.cardTexture.needsUpdate = true;

    invalidate();
  }, [activeProject, safeIdx, textures, invalidate]);

  // Initialize static rear ventilation louvers once
  useEffect(() => {
    if (!louversRef.current) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < LOUVER_COUNT; i += 1) {
      const offset = (i - (LOUVER_COUNT - 1) / 2) * 0.056;
      dummy.position.set(offset, 0.44, -0.043);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      louversRef.current.setMatrixAt(i, dummy.matrix);
    }
    louversRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  // Pre-allocated helpers for zero-allocation useFrame
  const dummyObj = useMemo(() => new THREE.Object3D(), []);
  const colorLow = useMemo(() => new THREE.Color(), []);
  const colorHigh = useMemo(() => new THREE.Color(), []);
  const tempColor = useMemo(() => new THREE.Color(), []);
  const barHeightsRef = useRef(new Float32Array(BAR_COUNT).fill(0.32));

  // Initialize harmonic pillar positions & colors cleanly fanned horizontally along local X above the dock rail
  useEffect(() => {
    if (!barsRef.current) return;
    colorLow.set(isDark ? '#2563EB' : '#1E3A8A');
    colorHigh.set(isDark ? '#93C5FD' : '#3B82F6');

    for (let i = 0; i < BAR_COUNT; i += 1) {
      const norm = i / (BAR_COUNT - 1);
      const localX = (i - (BAR_COUNT - 1) / 2) * 0.068;
      const localZ = Math.cos((norm - 0.5) * Math.PI) * 0.014;
      const h = getHarmonicTargetHeight(i, safeIdx, 0.8, false) * 0.46;
      barHeightsRef.current[i] = h;

      dummyObj.position.set(localX, 0.012 + h / 2, localZ);
      dummyObj.rotation.set(0, 0, 0);
      dummyObj.scale.set(1, h, 1);
      dummyObj.updateMatrix();
      barsRef.current.setMatrixAt(i, dummyObj.matrix);

      tempColor.lerpColors(colorLow, colorHigh, Math.min(1, h / 0.36));
      barsRef.current.setColorAt(i, tempColor);
    }
    barsRef.current.instanceMatrix.needsUpdate = true;
    if (barsRef.current.instanceColor) {
      barsRef.current.instanceColor.needsUpdate = true;
    }
    invalidate();
  }, [isDark, safeIdx, dummyObj, colorLow, colorHigh, tempColor, invalidate]);

  // Cursor feedback
  useEffect(() => {
    document.body.style.cursor = hovered || cardHovered ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hovered, cardHovered]);

  // Frame loop timers & tactile spring refs (zero allocations)
  const elapsedRef = useRef(0);
  const screenAccumRef = useRef(0);
  const screenPhaseRef = useRef(0.36);
  const pulseOffsetRef = useRef(0);
  const pulseVelRef = useRef(0);
  const lastIdxRef = useRef(safeIdx);

  // Subtle spring confirmation pulse on project switch
  useEffect(() => {
    if (lastIdxRef.current !== safeIdx) {
      lastIdxRef.current = safeIdx;
      if (!reducedMotion) {
        pulseVelRef.current = -0.45;
      }
    }
  }, [safeIdx, reducedMotion]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const animate = active && !reducedMotion && !isPaused;

    // 1. Damped tactile spring scale + gentle architectural poise & pointer parallax
    if (rootRef.current) {
      if (
        !reducedMotion &&
        (Math.abs(pulseOffsetRef.current) > 0.0004 || Math.abs(pulseVelRef.current) > 0.0004)
      ) {
        const accel = -220 * pulseOffsetRef.current - 16 * pulseVelRef.current;
        pulseVelRef.current += accel * dt;
        pulseOffsetRef.current += pulseVelRef.current * dt;
        rootRef.current.scale.setScalar(1 + pulseOffsetRef.current);
      } else if (pulseOffsetRef.current !== 0) {
        pulseOffsetRef.current = 0;
        pulseVelRef.current = 0;
        rootRef.current.scale.setScalar(1);
      }

      if (animate) {
        elapsedRef.current += dt;
        const t = elapsedRef.current;

        const targetY = 0.12 + Math.sin(t * 0.95) * 0.024;
        rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, 0.06);

        const targetTiltX = 0.02 + state.pointer.y * 0.055;
        const targetTiltZ = -state.pointer.x * 0.04;
        rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, targetTiltX, 0.05);
        rootRef.current.rotation.z = THREE.MathUtils.lerp(rootRef.current.rotation.z, targetTiltZ, 0.05);
      }
    }

    // 2. Gentle counter-phase float & hover lift for foreground glass spec card
    if (specCardRef.current) {
      if (animate) {
        const t = elapsedRef.current;
        const cardY = -0.42 + Math.sin(t * 1.15 + 1.2) * 0.02;
        specCardRef.current.position.y = THREE.MathUtils.lerp(specCardRef.current.position.y, cardY, 0.06);
      }
      if (active && !reducedMotion) {
        const targetZ = cardHovered ? 0.4 : 0.34;
        const targetScale = cardHovered ? 1.035 : 1;
        specCardRef.current.position.z = THREE.MathUtils.lerp(specCardRef.current.position.z, targetZ, 0.12);
        const nextScale = THREE.MathUtils.lerp(specCardRef.current.scale.x, targetScale, 0.12);
        specCardRef.current.scale.setScalar(nextScale);
      }
    }

    // 3. Smooth harmonic acoustic pillars fanned horizontally on the foreground dock rail (1 instanced draw call)
    if (barsRef.current && animate) {
      const t = elapsedRef.current;
      colorLow.set(isDark ? '#2563EB' : '#1E3A8A');
      colorHigh.set(isDark ? '#93C5FD' : '#3B82F6');

      for (let i = 0; i < BAR_COUNT; i += 1) {
        const norm = i / (BAR_COUNT - 1);
        const localX = (i - (BAR_COUNT - 1) / 2) * 0.068;
        const localZ = Math.cos((norm - 0.5) * Math.PI) * 0.014;
        const targetH = getHarmonicTargetHeight(i, safeIdx, t, true) * 0.46;
        const currH = THREE.MathUtils.lerp(barHeightsRef.current[i], targetH, 0.08);
        barHeightsRef.current[i] = currH;

        dummyObj.position.set(localX, 0.012 + currH / 2, localZ);
        dummyObj.rotation.set(0, 0, 0);
        dummyObj.scale.set(1, currH, 1);
        dummyObj.updateMatrix();
        barsRef.current.setMatrixAt(i, dummyObj.matrix);

        tempColor.lerpColors(colorLow, colorHigh, Math.min(1, currH / 0.36));
        barsRef.current.setColorAt(i, tempColor);
      }
      barsRef.current.instanceMatrix.needsUpdate = true;
      if (barsRef.current.instanceColor) {
        barsRef.current.instanceColor.needsUpdate = true;
      }
    }

    // 4. Throttled ~8fps live screen CanvasTexture refresh (Verovio cursor / WaveSurfer / topology pulse)
    if (animate) {
      screenAccumRef.current += dt;
      if (screenAccumRef.current >= 0.125) {
        screenAccumRef.current %= 0.125;
        screenPhaseRef.current = (screenPhaseRef.current + 0.014) % 1;
        drawDisplayFrame(
          textures.screenCtx,
          textures.screenBgCanvas,
          safeIdx,
          screenPhaseRef.current,
        );
        textures.screenTexture.needsUpdate = true;
      }
    }
  });

  const handleInteract = (event) => {
    event.stopPropagation();
    if (onCycleProject) {
      onCycleProject();
    }
  };

  const handleOpenCaseStudy = (event) => {
    event.stopPropagation();
    if (onOpenCaseStudy) {
      onOpenCaseStudy(activeProject.id);
    } else if (onCycleProject) {
      onCycleProject();
    }
  };

  // Architectural Space-Slate & Machined Aluminum material tones
  const chassisColor = isDark ? '#1E2738' : '#2A3548';
  const rimColor = isDark ? '#94A3B8' : '#CBD5E1';
  const standColor = isDark ? '#8B9BB2' : '#94A3B8';
  const cobaltAccent = isDark ? '#3B82F6' : '#1D4ED8';

  return (
    <group
      ref={rootRef}
      position={[0, 0.12, 0]}
      rotation={[0.02, -0.22, 0]}
    >
      {/* === 1. ARCHITECTURAL SPACE-SLATE STUDIO DISPLAY === */}
      <group
        position={[0, 0.14, 0]}
        onClick={handleInteract}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        {/* Main CNC-bevelled anodized aluminum unibody chassis */}
        <mesh geometry={geometries.chassisGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color={chassisColor}
            metalness={0.82}
            roughness={0.28}
          />
        </mesh>

        {/* Machined brushed-aluminum front chamfer perimeter frame */}
        <mesh geometry={geometries.rimGeo} position={[0, 0, 0.036]} castShadow>
          <meshStandardMaterial
            color={rimColor}
            metalness={0.92}
            roughness={0.2}
          />
        </mesh>

        {/* Front deep matte obsidian display bezel backing */}
        <mesh position={[0, 0, 0.041]}>
          <planeGeometry args={[1.99, 1.23]} />
          <meshStandardMaterial color="#060911" roughness={0.22} metalness={0.08} />
        </mesh>

        {/* High-DPI 16:10 Retina Studio Screen (Clearcoat optical glass + live CanvasTexture) */}
        <mesh position={[0, 0.008, 0.0445]}>
          <planeGeometry args={[1.92, 1.18]} />
          <meshPhysicalMaterial
            map={textures.screenTexture}
            emissiveMap={textures.screenTexture}
            emissive="#ffffff"
            emissiveIntensity={isDark ? 0.88 : 0.76}
            roughness={0.16}
            metalness={0.03}
            clearcoat={0.9}
            clearcoatRoughness={0.08}
            reflectivity={0.85}
          />
        </mesh>

        {/* Subtle front chin cobalt live status hairline */}
        <mesh position={[0, -0.605, 0.044]}>
          <boxGeometry args={[0.08, 0.007, 0.004]} />
          <meshStandardMaterial
            color={cobaltAccent}
            emissive={cobaltAccent}
            emissiveIntensity={isDark ? 1.1 : 0.65}
            roughness={0.2}
          />
        </mesh>

        {/* Rear industrial dark-slate inset panel (visible on 360° orbit) */}
        <mesh position={[0, 0, -0.041]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[1.92, 1.16]} />
          <meshStandardMaterial color="#111827" metalness={0.62} roughness={0.42} />
        </mesh>

        {/* Rear Personalized Etched Monogram Plate (DA. / @NguynDucAnh) */}
        <mesh position={[0, 0.08, -0.044]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[0.52, 0.26]} />
          <meshStandardMaterial
            map={textures.rearTexture}
            metalness={0.55}
            roughness={0.32}
          />
        </mesh>

        {/* Rear Instanced CNC Ventilation Louvers (1 draw call) */}
        <instancedMesh
          ref={louversRef}
          args={[geometries.louverGeo, null, LOUVER_COUNT]}
        >
          <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.3} />
        </instancedMesh>
      </group>

      {/* === 2. PRECISION CANTILEVER ALUMINUM STAND === */}
      <group>
        {/* Rear VESA mount boss */}
        <mesh position={[0, 0.06, -0.064]} castShadow>
          <boxGeometry args={[0.28, 0.22, 0.04]} />
          <meshStandardMaterial color={chassisColor} metalness={0.82} roughness={0.28} />
        </mesh>

        {/* Tapered angled brushed-aluminum neck */}
        <mesh position={[0, -0.37, -0.145]} rotation={[0.17, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.15, 0.88, 0.036]} />
          <meshStandardMaterial color={standColor} metalness={0.9} roughness={0.22} />
        </mesh>

        {/* Weighted bevelled aluminum plinth base */}
        <mesh
          geometry={geometries.baseGeo}
          position={[0, -0.79, -0.08]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color={standColor} metalness={0.88} roughness={0.24} />
        </mesh>

        {/* Subtle matte underside architectural foot pad */}
        <mesh position={[0, -0.812, -0.08]}>
          <boxGeometry args={[0.74, 0.01, 0.44]} />
          <meshStandardMaterial color="#0F172A" roughness={0.85} metalness={0.1} />
        </mesh>
      </group>

      {/* === 3. FLOATING FRONT-LEFT GLASS ARCHITECTURE SPEC CARD === */}
      <group
        ref={specCardRef}
        position={[-0.9, -0.42, 0.34]}
        rotation={[-0.04, 0.24, 0.02]}
        onClick={handleOpenCaseStudy}
        onPointerOver={(e) => {
          e.stopPropagation();
          setCardHovered(true);
        }}
        onPointerOut={() => setCardHovered(false)}
      >
        {/* Bevelled architectural dark obsidian glass housing (crisp in both Dark & Light modes) */}
        <mesh geometry={geometries.cardGeo} castShadow>
          <meshPhysicalMaterial
            color="#1A2438"
            metalness={0.42}
            roughness={0.18}
            clearcoat={0.9}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Crisp front telemetry print */}
        <mesh position={[0, 0, 0.0145]}>
          <planeGeometry args={[0.72, 0.415]} />
          <meshStandardMaterial
            map={textures.cardTexture}
            emissiveMap={textures.cardTexture}
            emissive="#ffffff"
            emissiveIntensity={isDark ? 0.64 : 0.54}
            roughness={0.22}
            metalness={0.04}
          />
        </mesh>
      </group>

      {/* === 4. SCULPTED 3D HARMONIC ACOUSTIC WAVE ARRAY (Harmonia signature, fanned along X) === */}
      <group position={[0.66, -0.77, 0.36]} rotation={[0, -0.12, 0]}>
        {/* Precision anodized aluminum dock rail directly supporting all 15 harmonic pillars */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.08, 0.024, 0.084]} />
          <meshStandardMaterial color={standColor} metalness={0.9} roughness={0.22} />
        </mesh>

        {/* Subtle matte dark underside pad beneath the harmonic rail */}
        <mesh position={[0, -0.014, 0]}>
          <boxGeometry args={[1.04, 0.006, 0.074]} />
          <meshStandardMaterial color="#0F172A" roughness={0.85} metalness={0.1} />
        </mesh>

        {/* 15 Instanced 3D Harmonic Pillars seated flush along local X (1 draw call) */}
        <instancedMesh
          ref={barsRef}
          args={[geometries.barGeo, null, BAR_COUNT]}
          castShadow
          receiveShadow
          onClick={handleInteract}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
          }}
          onPointerOut={() => setHovered(false)}
        >
          <meshPhysicalMaterial
            color="#ffffff"
            metalness={0.42}
            roughness={0.2}
            clearcoat={0.85}
            clearcoatRoughness={0.12}
          />
        </instancedMesh>
      </group>
    </group>
  );
}
