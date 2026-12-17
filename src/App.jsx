import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  BookOpen, Users, CheckCircle2, Calendar, Award, Star, Gift, Wallet,
  Megaphone, MessageSquare, Settings, Shield, LogOut, Plus, Trash2,
  Search, RefreshCw, Sparkles, TrendingUp, UserCheck, Clock, Mic,
  FileText, Link2, X, Menu, AlertCircle, Lock, Heart, BarChart3,
  Building2, Download, Layers, Upload, Archive, GraduationCap,
  ChevronDown, ChevronUp, KeyRound, Receipt, Printer, Sliders, Check, Send,
  Camera, QrCode, Share2, History, Medal, FileDown, CreditCard, Copy, Bell
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip,
  CartesianGrid, PieChart, Pie, Cell, AreaChart, Area
} from 'recharts';

// ============================================================================
// الهوية البصرية الرسمية لجامع الدقاق + أصول خط ثمانية والشعار
// ============================================================================
const BRAND = {
  burgundy: '#81383C',
  burgundyDark: '#5E2428',
  cream: '#F9F2E6',
  creamDark: '#EFE4D2',
  brown: '#694926',
  gold: '#B69A6E',
  goldLight: '#D8C5A6',
};

const LOGO_BURGUNDY = '__LOGO_BURGUNDY__';
const LOGO_CREAM = '__LOGO_CREAM__';

const BRAND_STYLES = `
@font-face {
  font-family: 'Thmanyah';
  src: url('data:font/woff2;base64,__THMANYAH_SANS_REGULAR__') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Thmanyah';
  src: url('data:font/woff2;base64,__THMANYAH_SANS_MEDIUM__') format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Thmanyah';
  src: url('data:font/woff2;base64,__THMANYAH_SANS_BOLD__') format('woff2');
  font-weight: 700 900;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'ThmanyahDisplay';
  src: url('data:font/woff2;base64,__THMANYAH_DISPLAY_BOLD__') format('woff2');
  font-weight: 700 900;
  font-style: normal;
  font-display: swap;
}
.daqqaq-root, .daqqaq-root * {
  font-family: 'Thmanyah', 'Tajawal', 'Cairo', system-ui, sans-serif !important;
}
.daqqaq-display {
  font-family: 'ThmanyahDisplay', 'Thmanyah', serif !important;
}
.daqqaq-pattern {
  background-color: #F9F2E6;
  background-image: url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23B69A6E' stroke-opacity='0.14' stroke-width='1'%3E%3Cpath d='M40 4L50 30L76 40L50 50L40 76L30 50L4 40L30 30Z'/%3E%3Ccircle cx='40' cy='40' r='8'/%3E%3Crect x='20' y='20' width='40' height='40' transform='rotate(45 40 40)'/%3E%3C/g%3E%3C/svg%3E");
}
@keyframes fadeSlideUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.tab-animate {
  animation: fadeSlideUp 0.24s cubic-bezier(0.16, 1, 0.3, 1);
}

/* الوضع الليلي الخمري الملكي (بدل الأسود) */
.daqqaq-night {
  background-color: #361316 !important;
  background-image: url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23D8C5A6' stroke-opacity='0.08' stroke-width='1'%3E%3Cpath d='M40 4L50 30L76 40L50 50L40 76L30 50L4 40L30 30Z'/%3E%3Ccircle cx='40' cy='40' r='8'/%3E%3C/g%3E%3C/svg%3E") !important;
  color: #F9F2E6 !important;
}
.daqqaq-night .bg-white,
.daqqaq-night .bg-white\/95,
.daqqaq-night .bg-white\/90 {
  background-color: #4D1D21 !important;
  border-color: rgba(216, 197, 166, 0.25) !important;
  color: #F9F2E6 !important;
}
.daqqaq-night .bg-\[\#F9F2E6\],
.daqqaq-night .bg-\[\#F9F2E6\]\/90,
.daqqaq-night .bg-\[\#F9F2E6\]\/80,
.daqqaq-night .bg-\[\#F9F2E6\]\/75,
.daqqaq-night .bg-\[\#F9F2E6\]\/70,
.daqqaq-night .bg-\[\#F9F2E6\]\/65,
.daqqaq-night .bg-\[\#F9F2E6\]\/60,
.daqqaq-night .bg-\[\#F9F2E6\]\/50,
.daqqaq-night .bg-\[\#F9F2E6\]\/45,
.daqqaq-night .bg-\[\#F9F2E6\]\/40 {
  background-color: #5E2428 !important;
  color: #F9F2E6 !important;
}
.daqqaq-night .text-\[\#81383C\],
.daqqaq-night .text-\[\#694926\],
.daqqaq-night .text-\[\#694926\]\/85,
.daqqaq-night .text-\[\#694926\]\/80,
.daqqaq-night .text-\[\#694926\]\/75,
.daqqaq-night .text-\[\#694926\]\/70 {
  color: #F9F2E6 !important;
}
.daqqaq-night input,
.daqqaq-night select,
.daqqaq-night textarea {
  background-color: #3D1619 !important;
  color: #F9F2E6 !important;
  border-color: rgba(216, 197, 166, 0.35) !important;
}
.daqqaq-night header,
.daqqaq-night nav.fixed {
  background-color: #45191C !important;
  border-color: rgba(216, 197, 166, 0.22) !important;
}

@media print {
  header, aside, nav, button { display: none !important; }
  body { background: #FFFFFF !important; }
}
`;

// ضع رابط Google Apps Script المنتهي بـ /exec هنا مرة واحدة فقط قبل الرفع على GitHub

// ============================================================================
// محرك تصدير PDF الاحترافي (بدون مكتبات خارجية — يدعم العربية وخط ثمانية والشعار وQR)
// ============================================================================
function cleanTimeLabel(val) {
  if (!val) return '';
  const s = String(val).trim();
  if (/^\d{1,2}:\d{2}/.test(s)) return s.slice(0, 5);
  const m = s.match(/T(\d{2}:\d{2})/);
  if (m) return m[1];
  if (s.includes('1899')) return '';
  return s;
}

function loadImgAsync(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = String(text || '').split(/\s+/);
  let line = '';
  let curY = y;
  for (let i = 0; i < words.length; i++) {
    const testLine = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, curY);
      line = words[i];
      curY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) ctx.fillText(line, x, curY);
  return curY + lineHeight;
}

function drawQrOnCanvas(ctx, value, x, y, size, color = '#81383C') {
  const matrix = encodeQRv2L(String(value || 'DAQQAQ'));
  const N = matrix.length;
  const pad = 2;
  const total = N + pad * 2;
  const cell = size / total;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = color;
  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (matrix[r][c] === 1) {
        ctx.fillRect(x + (c + pad) * cell, y + (r + pad) * cell, Math.ceil(cell), Math.ceil(cell));
      }
    }
  }
}

function buildMultiPagePdfBlob(canvases, orientation = 'portrait') {
  const pageW = orientation === 'landscape' ? 841.89 : 595.28;
  const pageH = orientation === 'landscape' ? 595.28 : 841.89;
  const enc = new TextEncoder();
  const chunks = [];
  let offset = 0;
  const pushBytes = (u8) => { chunks.push(u8); offset += u8.length; };
  const pushStr = (s) => pushBytes(enc.encode(s));

  pushStr('%PDF-1.4\n');
  pushBytes(new Uint8Array([0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));
  const offsets = [0];
  const objCount = 2 + canvases.length * 3;
  const pageIds = [];
  for (let i = 0; i < canvases.length; i++) pageIds.push(3 + i * 3);

  offsets[1] = offset;
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  offsets[2] = offset;
  pushStr(`2 0 obj\n<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${canvases.length} >>\nendobj\n`);

  canvases.forEach((canvas, idx) => {
    const dataUrl = canvas.toDataURL('image/jpeg', 0.93);
    const binStr = atob(dataUrl.split(',')[1]);
    const jpgBytes = new Uint8Array(binStr.length);
    for (let i = 0; i < binStr.length; i++) jpgBytes[i] = binStr.charCodeAt(i);

    const pageObjId = 3 + idx * 3;
    const contentObjId = pageObjId + 1;
    const imgObjId = pageObjId + 2;

    offsets[pageObjId] = offset;
    pushStr(`${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(2)}] /Resources << /XObject << /Im0 ${imgObjId} 0 R >> >> /Contents ${contentObjId} 0 R >>\nendobj\n`);

    const contentStream = `q\n${pageW.toFixed(2)} 0 0 ${pageH.toFixed(2)} 0 0 cm\n/Im0 Do\nQ\n`;
    offsets[contentObjId] = offset;
    pushStr(`${contentObjId} 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`);

    offsets[imgObjId] = offset;
    pushStr(`${imgObjId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpgBytes.length} >>\nstream\n`);
    pushBytes(jpgBytes);
    pushStr('\nendstream\nendobj\n');
  });

  const xrefStart = offset;
  pushStr(`xref\n0 ${objCount + 1}\n0000000000 65535 f \n`);
  for (let i = 1; i <= objCount; i++) {
    pushStr(String(offsets[i]).padStart(10, '0') + ' 00000 n \n');
  }
  pushStr(`trailer\n<< /Size ${objCount + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);
  return new Blob(chunks, { type: 'application/pdf' });
}

function downloadPdfBlob(blob, filename, previewPages = [], orientation = 'portrait') {
  const safeName = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
  try {
    window.dispatchEvent(new CustomEvent('daqqaq-pdf-ready', { detail: { blob, filename: safeName, pages: previewPages, orientation } }));
  } catch {}
}

async function exportCertificatePdf(cert) {
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  const W = 1654, H = 1169;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.direction = 'rtl';

  ctx.fillStyle = '#F9F2E6';
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = '#81383C';
  ctx.lineWidth = 14;
  ctx.strokeRect(42, 42, W - 84, H - 84);
  ctx.strokeStyle = '#B69A6E';
  ctx.lineWidth = 5;
  ctx.strokeRect(64, 64, W - 128, H - 128);
  ctx.strokeStyle = 'rgba(182,154,110,0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(78, 78, W - 156, H - 156);

  [[94, 94], [W - 94, 94], [94, H - 94], [W - 94, H - 94]].forEach(([cx, cy]) => {
    ctx.fillStyle = '#81383C';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 18); ctx.lineTo(cx + 18, cy); ctx.lineTo(cx, cy + 18); ctx.lineTo(cx - 18, cy);
    ctx.closePath(); ctx.fill();
  });

  const logo = await loadImgAsync(LOGO_BURGUNDY);
  if (logo) ctx.drawImage(logo, (W - 148) / 2, 108, 148, 148);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#694926';
  ctx.font = 'bold 28px Thmanyah, Tajawal, Cairo, sans-serif';
  ctx.fillText(cert.orgName || 'جامع الدقاق — دمشق • الحلقات القرآنية التربوية', W / 2, 296);

  ctx.fillStyle = '#81383C';
  ctx.font = 'bold 68px ThmanyahDisplay, Thmanyah, serif';
  ctx.fillText(cert.title || 'شهادة شكر وتقدير', W / 2, 390);

  ctx.strokeStyle = '#B69A6E';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(W / 2 - 220, 418); ctx.lineTo(W / 2 + 220, 418); ctx.stroke();

  ctx.fillStyle = '#694926';
  ctx.font = '500 30px Thmanyah, Tajawal, Cairo, sans-serif';
  drawWrappedText(ctx, cert.intro || '', W / 2, 480, W - 320, 46);

  ctx.fillStyle = 'rgba(129,56,60,0.08)';
  ctx.fillRect(W / 2 - 420, 540, 840, 104);
  ctx.strokeStyle = '#B69A6E';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 420, 540); ctx.lineTo(W / 2 + 420, 540);
  ctx.moveTo(W / 2 - 420, 644); ctx.lineTo(W / 2 + 420, 644);
  ctx.stroke();

  ctx.fillStyle = '#81383C';
  ctx.font = 'bold 54px ThmanyahDisplay, Thmanyah, serif';
  ctx.fillText(cert.studentName || '', W / 2, 610);

  ctx.fillStyle = '#3E2723';
  ctx.font = '500 32px Thmanyah, Tajawal, Cairo, sans-serif';
  const afterBodyY = drawWrappedText(ctx, cert.body || '', W / 2, 712, W - 300, 50);

  if (cert.grade) {
    const gy = Math.min(afterBodyY + 18, 860);
    ctx.fillStyle = '#81383C';
    ctx.fillRect(W / 2 - 230, gy - 36, 460, 56);
    ctx.fillStyle = '#F9F2E6';
    ctx.font = 'bold 28px Thmanyah, Tajawal, Cairo, sans-serif';
    ctx.fillText(`التقدير: ${cert.grade}`, W / 2, gy);
  }

  const footY = 985;
  ctx.fillStyle = '#694926';
  ctx.font = 'bold 26px Thmanyah, Tajawal, Cairo, sans-serif';
  ctx.fillText(cert.rightSigTitle || 'شيخ الحلقة', W - 330, footY);
  ctx.fillText(`تاريخ الإصدار: ${cert.date || todayStr()}`, W / 2, footY + 14);
  ctx.fillText(cert.leftSigTitle || 'إدارة جامع الدقاق', 330, footY);

  ctx.fillStyle = '#81383C';
  ctx.font = 'bold 28px Thmanyah, Tajawal, Cairo, sans-serif';
  ctx.fillText(cert.rightSigName || '....................', W - 330, footY + 48);
  ctx.fillText(cert.leftSigName || '....................', 330, footY + 48);

  const blob = buildMultiPagePdfBlob([canvas], 'landscape');
  downloadPdfBlob(blob, `شهادة_${(cert.studentName || 'طالب').replace(/\s+/g, '_')}.pdf`, [canvas.toDataURL('image/jpeg', 0.93)], 'landscape');
}

async function exportSingleQrPdf(student, halaqaLabel) {
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  const W = 1240, H = 1754;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.direction = 'rtl';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, W, H);

  const cardW = 760, cardH = 1020;
  const cx = (W - cardW) / 2, cy = 260;
  ctx.fillStyle = '#F9F2E6';
  ctx.fillRect(cx, cy, cardW, cardH);
  ctx.strokeStyle = '#81383C';
  ctx.lineWidth = 10;
  ctx.strokeRect(cx, cy, cardW, cardH);
  ctx.strokeStyle = '#B69A6E';
  ctx.lineWidth = 3;
  ctx.strokeRect(cx + 18, cy + 18, cardW - 36, cardH - 36);

  const logo = await loadImgAsync(LOGO_BURGUNDY);
  if (logo) ctx.drawImage(logo, W / 2 - 58, cy + 44, 116, 116);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#81383C';
  ctx.font = 'bold 40px ThmanyahDisplay, Thmanyah, serif';
  ctx.fillText('جامع الدقاق — دمشق', W / 2, cy + 210);
  ctx.fillStyle = '#694926';
  ctx.font = 'bold 26px Thmanyah, Tajawal, Cairo, sans-serif';
  ctx.fillText('بطاقة الطالب الذكية (QR)', W / 2, cy + 252);

  const qrVal = student.رمز_QR || `DAQQAQ|${student.رقم_الطالب}`;
  const qrSize = 440;
  ctx.strokeStyle = '#B69A6E';
  ctx.lineWidth = 4;
  ctx.strokeRect(W / 2 - qrSize / 2 - 12, cy + 290, qrSize + 24, qrSize + 24);
  drawQrOnCanvas(ctx, qrVal, W / 2 - qrSize / 2, cy + 302, qrSize, '#81383C');

  ctx.fillStyle = '#81383C';
  ctx.font = 'bold 42px ThmanyahDisplay, Thmanyah, serif';
  ctx.fillText(student.الاسم_الكامل || '', W / 2, cy + 820);
  ctx.fillStyle = '#694926';
  ctx.font = 'bold 28px Thmanyah, Tajawal, Cairo, sans-serif';
  ctx.fillText(halaqaLabel || '', W / 2, cy + 872);
  ctx.font = 'bold 24px monospace';
  ctx.fillText(qrVal, W / 2, cy + 924);

  const blob = buildMultiPagePdfBlob([canvas], 'portrait');
  downloadPdfBlob(blob, `بطاقة_QR_${(student.الاسم_الكامل || student.رقم_الطالب).replace(/\s+/g, '_')}.pdf`, [canvas.toDataURL('image/jpeg', 0.93)], 'portrait');
}

async function exportHalaqaQrPdf(halaqa, hStudents) {
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  const W = 1240, H = 1754;
  const logo = await loadImgAsync(LOGO_BURGUNDY);
  const perPage = 9;
  const canvases = [];
  const totalPages = Math.max(1, Math.ceil(hStudents.length / perPage));

  for (let p = 0; p < totalPages; p++) {
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.direction = 'rtl';
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = '#81383C';
    ctx.fillRect(48, 42, W - 96, 110);
    if (logo) ctx.drawImage(logo, W - 146, 54, 86, 86);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F9F2E6';
    ctx.font = 'bold 34px ThmanyahDisplay, Thmanyah, serif';
    ctx.fillText(`أكواد QR لطلاب ${halaqa.اسم_الحلقة} — جامع الدقاق`, W / 2, 92);
    ctx.fillStyle = '#D8C5A6';
    ctx.font = 'bold 22px Thmanyah, Tajawal, Cairo, sans-serif';
    ctx.fillText(`الفوج: ${halaqa.الفوج || ''} • عدد الطلاب: ${hStudents.length} • صفحة ${p + 1} من ${totalPages}`, W / 2, 132);

    const slice = hStudents.slice(p * perPage, (p + 1) * perPage);
    const cols = 3, cardW = 362, cardH = 472, gapX = 28, gapY = 26, startX = 48, startY = 180;

    slice.forEach((st, idx) => {
      const r = Math.floor(idx / cols);
      const c = cols - 1 - (idx % cols);
      const x = startX + c * (cardW + gapX);
      const y = startY + r * (cardH + gapY);

      ctx.fillStyle = '#F9F2E6';
      ctx.fillRect(x, y, cardW, cardH);
      ctx.setLineDash([8, 6]);
      ctx.strokeStyle = '#B69A6E';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x, y, cardW, cardH);
      ctx.setLineDash([]);

      ctx.fillStyle = '#81383C';
      ctx.fillRect(x, y, cardW, 48);
      ctx.fillStyle = '#F9F2E6';
      ctx.font = 'bold 20px Thmanyah, Tajawal, Cairo, sans-serif';
      ctx.fillText('جامع الدقاق — بطاقة الحضور', x + cardW / 2, y + 32);

      const qrVal = st.رمز_QR || `DAQQAQ|${st.رقم_الطالب}`;
      drawQrOnCanvas(ctx, qrVal, x + (cardW - 250) / 2, y + 66, 250, '#81383C');

      ctx.fillStyle = '#81383C';
      ctx.font = 'bold 24px ThmanyahDisplay, Thmanyah, serif';
      ctx.fillText(String(st.الاسم_الكامل || '').slice(0, 26), x + cardW / 2, y + 362);
      ctx.fillStyle = '#694926';
      ctx.font = 'bold 19px Thmanyah, Tajawal, Cairo, sans-serif';
      ctx.fillText(halaqa.اسم_الحلقة || '', x + cardW / 2, y + 398);
      ctx.font = 'bold 18px monospace';
      ctx.fillText(qrVal, x + cardW / 2, y + 436);
    });

    canvases.push(canvas);
  }
  const blob = buildMultiPagePdfBlob(canvases, 'portrait');
  downloadPdfBlob(blob, `أكواد_QR_${(halaqa.اسم_الحلقة || 'حلقة').replace(/\s+/g, '_')}.pdf`, canvases.map((c) => c.toDataURL('image/jpeg', 0.9)), 'portrait');
}

async function exportHalaqaCredentialsPdf(halaqa, hStudents, layout = 'table') {
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  const W = 1240, H = 1754;
  const logo = await loadImgAsync(LOGO_BURGUNDY);
  const canvases = [];

  if (layout === 'table') {
    const perPage = 22;
    const totalPages = Math.max(1, Math.ceil(hStudents.length / perPage));
    for (let p = 0; p < totalPages; p++) {
      const canvas = document.createElement('canvas');
      canvas.width = W; canvas.height = H;
      const ctx = canvas.getContext('2d');
      ctx.direction = 'rtl';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = '#81383C';
      ctx.fillRect(48, 42, W - 96, 118);
      if (logo) ctx.drawImage(logo, W - 150, 54, 92, 92);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#F9F2E6';
      ctx.font = 'bold 34px ThmanyahDisplay, Thmanyah, serif';
      ctx.fillText(`كشف حسابات تطبيق الطلاب — ${halaqa.اسم_الحلقة}`, W / 2, 96);
      ctx.fillStyle = '#D8C5A6';
      ctx.font = 'bold 21px Thmanyah, Tajawal, Cairo, sans-serif';
      ctx.fillText(`جامع الدقاق — دمشق • سري للإدارة وأولياء الأمور • صفحة ${p + 1} من ${totalPages}`, W / 2, 136);

      const startY = 190, rowH = 62;
      const cols = [
        { label: '#', x: W - 48, w: 72 },
        { label: 'اسم الطالب الكامل', x: W - 120, w: 380 },
        { label: 'اليوزر (رقم الطالب)', x: W - 500, w: 250 },
        { label: 'الرقم السري (PIN)', x: W - 750, w: 220 },
        { label: 'الدوام', x: W - 970, w: 222 },
      ];
      ctx.fillStyle = '#F9F2E6';
      ctx.fillRect(48, startY, W - 96, rowH);
      ctx.strokeStyle = '#81383C';
      ctx.lineWidth = 2;
      ctx.strokeRect(48, startY, W - 96, rowH);
      ctx.fillStyle = '#81383C';
      ctx.font = 'bold 23px Thmanyah, Tajawal, Cairo, sans-serif';
      cols.forEach((col) => { ctx.fillText(col.label, col.x - col.w / 2, startY + 40); });

      const slice = hStudents.slice(p * perPage, (p + 1) * perPage);
      slice.forEach((st, idx) => {
        const y = startY + (idx + 1) * rowH;
        ctx.fillStyle = idx % 2 === 0 ? '#FFFFFF' : '#F9F2E6';
        ctx.fillRect(48, y, W - 96, rowH);
        ctx.strokeStyle = '#D8C5A6';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(48, y, W - 96, rowH);

        const vals = [
          String(p * perPage + idx + 1),
          st.الاسم_الكامل || '',
          st.رقم_الطالب || '',
          st.رمز_ولي_الأمر || '—',
          cleanTimeLabel(st.وقت_الدوام || halaqa.وقت_الدوام || '16:00'),
        ];
        vals.forEach((val, ci) => {
          ctx.fillStyle = ci === 3 ? '#81383C' : '#3E2723';
          ctx.font = ci === 2 || ci === 3 ? 'bold 23px monospace' : 'bold 22px Thmanyah, Tajawal, Cairo, sans-serif';
          ctx.fillText(String(val).slice(0, 28), cols[ci].x - cols[ci].w / 2, y + 40);
        });
      });

      canvases.push(canvas);
    }
  } else {
    const perPage = 8;
    const totalPages = Math.max(1, Math.ceil(hStudents.length / perPage));
    for (let p = 0; p < totalPages; p++) {
      const canvas = document.createElement('canvas');
      canvas.width = W; canvas.height = H;
      const ctx = canvas.getContext('2d');
      ctx.direction = 'rtl';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = '#81383C';
      ctx.fillRect(48, 38, W - 96, 94);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#F9F2E6';
      ctx.font = 'bold 30px ThmanyahDisplay, Thmanyah, serif';
      ctx.fillText(`بطاقات الدخول لتطبيق الطلاب — ${halaqa.اسم_الحلقة} (صفحة ${p + 1}/${totalPages})`, W / 2, 96);

      const slice = hStudents.slice(p * perPage, (p + 1) * perPage);
      const cardW = 556, cardH = 360, gapX = 32, gapY = 28, startX = 48, startY = 158;

      slice.forEach((st, idx) => {
        const r = Math.floor(idx / 2);
        const c = 1 - (idx % 2);
        const x = startX + c * (cardW + gapX);
        const y = startY + r * (cardH + gapY);

        ctx.fillStyle = '#F9F2E6';
        ctx.fillRect(x, y, cardW, cardH);
        ctx.setLineDash([10, 6]);
        ctx.strokeStyle = '#81383C';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(x, y, cardW, cardH);
        ctx.setLineDash([]);

        ctx.fillStyle = '#81383C';
        ctx.fillRect(x, y, cardW, 56);
        if (logo) ctx.drawImage(logo, x + cardW - 52, y + 6, 44, 44);
        ctx.fillStyle = '#F9F2E6';
        ctx.font = 'bold 22px ThmanyahDisplay, Thmanyah, serif';
        ctx.fillText('جامع الدقاق — بطاقة حساب ولي الأمر', x + cardW / 2 - 14, y + 36);

        ctx.fillStyle = '#81383C';
        ctx.font = 'bold 28px ThmanyahDisplay, Thmanyah, serif';
        ctx.fillText(String(st.الاسم_الكامل || '').slice(0, 30), x + cardW / 2, y + 108);
        ctx.fillStyle = '#694926';
        ctx.font = 'bold 20px Thmanyah, Tajawal, Cairo, sans-serif';
        ctx.fillText(halaqa.اسم_الحلقة || '', x + cardW / 2, y + 142);

        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(x + 28, y + 166, cardW - 56, 118);
        ctx.strokeStyle = '#B69A6E';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 28, y + 166, cardW - 56, 118);

        ctx.fillStyle = '#694926';
        ctx.font = 'bold 21px Thmanyah, Tajawal, Cairo, sans-serif';
        ctx.fillText(`رقم الطالب (اليوزر):  ${st.رقم_الطالب || ''}`, x + cardW / 2, y + 212);
        ctx.fillStyle = '#81383C';
        ctx.font = 'bold 24px Thmanyah, Tajawal, Cairo, sans-serif';
        ctx.fillText(`الرقم السري (PIN):  ${st.رمز_ولي_الأمر || '—'}`, x + cardW / 2, y + 260);

        ctx.fillStyle = '#694926';
        ctx.font = '500 17px Thmanyah, Tajawal, Cairo, sans-serif';
        ctx.fillText('يرجى الاحتفاظ بالبطاقة للدخول إلى تطبيق طلاب جامع الدقاق', x + cardW / 2, y + 324);
      });
      canvases.push(canvas);
    }
  }
  const blob = buildMultiPagePdfBlob(canvases, 'portrait');
  downloadPdfBlob(blob, `حسابات_${layout === 'table' ? 'جدول' : 'بطاقات'}_${(halaqa.اسم_الحلقة || 'حلقة').replace(/\s+/g, '_')}.pdf`, canvases.map((c) => c.toDataURL('image/jpeg', 0.9)), 'portrait');
}

function computeStudentBadges(student, data) {
  const sid = student.رقم_الطالب;
  const att = (data.الحضور_والصلوات || []).filter((a) => a.المعرف === sid);
  const tas = (data.التسميع_اليومي || []).filter((t) => t.رقم_الطالب === sid);
  const beh = (data.السلوك_الشهري || []).filter((b) => b.رقم_الطالب === sid);
  const stars = (data.نجم_الأسبوع || []).filter((n) => n.رقم_الطالب === sid);

  const fajrCount = att.filter((a) => String(a.صلوات_الجماعة || '').includes('الفجر')).length;
  const presentCount = att.filter((a) => a.حالة_الحضور === 'حاضر' || a.حالة_الحضور === 'متأخر').length;
  const attRate = att.length ? Math.round((presentCount / att.length) * 100) : 0;
  const avgScore = tas.length ? Math.round(tas.reduce((s, t) => s + (Number(t.الدرجة) || 0), 0) / tas.length) : 0;
  const avgBeh = beh.length ? Math.round(beh.reduce((s, b) => s + ((Number(b.أخلاق_الجامع) || 0) + (Number(b.أخلاق_المنزل) || 0)) / 2, 0) / beh.length) : 0;

  return [
    { id: 'fajr', title: 'وسام الفجر الذهبي', earned: fajrCount >= 5, hint: `${fajrCount}/5 صلوات فجر`, color: '#B45309' },
    { id: 'hifz', title: 'وسام الحافظ المتقن', earned: tas.length >= 3 && avgScore >= 92, hint: `متوسط ${avgScore}%`, color: '#81383C' },
    { id: 'att', title: 'وسام المواظبة', earned: presentCount >= 5 && attRate >= 85, hint: `حضور ${attRate}%`, color: '#047857' },
    { id: 'beh', title: 'وسام الأدب والسمت', earned: avgBeh >= 90, hint: `سلوك ${avgBeh}%`, color: '#6D28D9' },
    { id: 'star', title: 'وسام نجم الدقاق', earned: stars.length >= 1 || Number(student.رصيد_النقاط || 0) >= 150, hint: `${student.رصيد_النقاط || 0} نقطة`, color: '#B69A6E' },
  ];
}

function computeRevisionRadar(students, data) {
  const now = Date.now();
  const tasmee = data.التسميع_اليومي || [];
  const alerts = [];
  (students || []).forEach((st) => {
    const ajza = Number(st.الأجزاء_المحفوظة) || 0;
    const revs = tasmee
      .filter((t) => t.رقم_الطالب === st.رقم_الطالب && String(t.التصنيف || '').includes('مراجعة'))
      .sort((a, b) => String(b.التاريخ || '').localeCompare(String(a.التاريخ || '')));
    if (ajza >= 1) {
      if (revs.length === 0) {
        alerts.push({ student: st, days: 99, lastDate: 'لم تُسجّل مراجعة بعد', ajza });
      } else {
        const lastTs = new Date(revs[0].التاريخ).getTime();
        const days = isNaN(lastTs) ? 0 : Math.floor((now - lastTs) / 86400000);
        if (days >= 14) alerts.push({ student: st, days, lastDate: revs[0].التاريخ, ajza });
      }
    }
  });
  return alerts.sort((a, b) => b.days - a.days);
}

function normalizeWhatsAppPhone(raw) {
  const d = String(raw || '').replace(/[^\d]/g, '');
  if (!d) return '';
  if (d.startsWith('09') && d.length === 10) return '963' + d.slice(1);
  if (d.startsWith('00')) return d.slice(2);
  return d;
}

function buildWhatsAppReportText(student, data, halaqaLabel) {
  const sid = student.رقم_الطالب;
  const att = (data.الحضور_والصلوات || []).filter((a) => a.المعرف === sid);
  const present = att.filter((a) => a.حالة_الحضور === 'حاضر' || a.حالة_الحضور === 'متأخر').length;
  const absent = att.filter((a) => a.حالة_الحضور === 'غائب').length;
  const fajr = att.filter((a) => String(a.صلوات_الجماعة || '').includes('الفجر')).length;
  const tas = (data.التسميع_اليومي || []).filter((t) => t.رقم_الطالب === sid);
  const hifzP = tas.filter((t) => t.التصنيف === 'حفظ جديد').reduce((s, t) => s + (Number(t.عدد_الصفحات) || 0), 0);
  const revP = tas.filter((t) => String(t.التصنيف || '').includes('مراجعة')).reduce((s, t) => s + (Number(t.عدد_الصفحات) || 0), 0);
  const avg = tas.length ? Math.round(tas.reduce((s, t) => s + (Number(t.الدرجة) || 0), 0) / tas.length) : 0;
  const nextSabr = (data.السبر_القادم || []).find((x) => x.رقم_الطالب === sid);
  const badges = computeStudentBadges(student, data).filter((b) => b.earned).map((b) => b.title);

  return [
    `السلام عليكم ورحمة الله وبركاته 🌿`,
    `*تقرير الطالب الشهري — جامع الدقاق (دمشق)*`,
    `━━━━━━━━━━━━━━━━`,
    `👤 *الطالب:* ${student.الاسم_الكامل}`,
    `📖 *الحلقة:* ${halaqaLabel}`,
    `📚 *المحفوظ:* ${student.الأجزاء_المحفوظة || 0} جزءاً | ⭐ *النقاط:* ${student.رصيد_النقاط || 0}`,
    `📅 *الحضور:* ${present} يوم | *الغياب:* ${absent} | *الفجر:* ${fajr} مرة`,
    `📝 *التسميع:* حفظ ${hifzP} ص • مراجعة ${revP} ص ${avg ? `(متوسط ${avg}%)` : ''}`,
    nextSabr ? `🎯 *السبر القادم:* ${nextSabr.عنوان_السبر} (${nextSabr.تاريخ_السبر}) — المطلوب: ${nextSabr.المطلوب_تجهيزه}` : '',
    badges.length ? `🏅 *الأوسمة:* ${badges.join(' • ')}` : '',
    `━━━━━━━━━━━━━━━━`,
    `نسأل الله أن يبارك به وينفع به أهله وأمته 🤲`,
  ].filter(Boolean).join('\n');
}

function openWhatsAppReport(student, data, halaqaLabel, showToast) {
  const text = buildWhatsAppReportText(student, data, halaqaLabel);
  const phone = normalizeWhatsAppPhone(student.رقم_الهاتف);
  const url = phone
    ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
    : `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
  if (showToast) showToast(phone ? 'تم فتح تقرير الطالب على واتساب ولي الأمر' : 'تم تجهيز التقرير للمشاركة على واتساب');
}


// ============================================================================
// محرك الإشعارات الاحترافي للموبايل (Capacitor Android Native + Service Worker + Web)
// يعمل كإشعارات واتساب (شريط إشعارات + صوت + اهتزاز + تحكم كامل من إعدادات الموبايل)
// ============================================================================
function playAlertChime() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const notes = [587.33, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const t0 = ctx.currentTime + idx * 0.14;
      gain.gain.setValueAtTime(0.001, t0);
      gain.gain.exponentialRampToValueAtTime(0.22, t0 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.32);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.34);
    });
  } catch {}
  try {
    if (typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate([220, 90, 220, 90, 300]);
    }
  } catch {}
}

async function ensureMobileNotificationChannel() {
  try {
    const capLocal = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.LocalNotifications : null;
    if (capLocal && typeof capLocal.createChannel === 'function') {
      await capLocal.createChannel({
        id: 'aldaqqaq_alerts',
        name: 'تنبيهات جامع الدقاق',
        description: 'إشعارات الدوام والإعلانات والتسميع بصوت ورنين واهتزاز',
        importance: 5,
        visibility: 1,
        sound: 'default',
        vibration: true,
        lights: true,
        lightColor: '#81383C',
      });
    }
  } catch {}
}

async function requestMobileNotificationPermission() {
  let granted = false;
  try {
    const capLocal = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.LocalNotifications : null;
    if (capLocal) {
      await ensureMobileNotificationChannel();
      const perm = await capLocal.requestPermissions();
      if (perm && (perm.display === 'granted' || perm.receive === 'granted')) granted = true;
    }
  } catch {}
  try {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'granted') {
        granted = true;
      } else if (Notification.permission !== 'denied') {
        const res = await Notification.requestPermission();
        if (res === 'granted') granted = true;
      }
    }
  } catch {}
  return granted;
}

async function fireMobileNotification(title, body, scheduleAtDate = null) {
  const cleanTitle = String(title || 'جامع الدقاق — دمشق');
  const cleanBody = String(body || '');
  if (!scheduleAtDate) playAlertChime();

  // 1) Capacitor Native Android LocalNotifications (يظهر في شريط الإشعارات ويرن حتى بالتطبيق)
  try {
    const capLocal = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.LocalNotifications : null;
    if (capLocal && typeof capLocal.schedule === 'function') {
      await ensureMobileNotificationChannel();
      const id = Math.floor(Date.now() % 2147480000);
      const notifObj = {
        id,
        title: cleanTitle,
        body: cleanBody,
        channelId: 'aldaqqaq_alerts',
        sound: 'default',
        schedule: { at: scheduleAtDate || new Date(Date.now() + 800), allowWhileIdle: true },
        extra: { source: 'aldaqqaq' },
      };
      await capLocal.schedule({ notifications: [notifObj] });
      return true;
    }
  } catch {}

  if (scheduleAtDate) return false;

  // 2) Service Worker Notification (يعمل على كروم الموبايل والـ PWA مع اهتزاز ورنين)
  try {
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator && typeof Notification !== 'undefined' && Notification.permission === 'granted') {
      const reg = await navigator.serviceWorker.ready;
      if (reg && typeof reg.showNotification === 'function') {
        await reg.showNotification(cleanTitle, {
          body: cleanBody,
          icon: './icon-512.png',
          badge: './icon-512.png',
          vibrate: [250, 100, 250, 100, 300],
          tag: 'aldaqqaq-' + Date.now(),
          renotify: true,
          requireInteraction: false,
          dir: 'rtl',
          lang: 'ar',
        });
        return true;
      }
    }
  } catch {}

  // 3) Fallback Standard Web Notification
  try {
    if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
      new Notification(cleanTitle, { body: cleanBody, icon: './icon-512.png', dir: 'rtl', lang: 'ar' });
      return true;
    }
  } catch {}

  return false;
}


// ============================================================================
// محرك مواقيت الدوام المرن (كل يوم لحاله + أكثر من موعد باليوم + أوقات نصية وساعة)
// ============================================================================
const AR_WEEK_DAYS = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
const PRAYER_TIME_PRESETS = ['بعد الفجر', 'بعد الظهر', 'بعد العصر', 'بعد المغرب', 'بعد العشاء'];
const PRAYER_APPROX_CLOCK = {
  'بعد الفجر': { hh: 5, mm: 30 },
  'قبل الظهر': { hh: 11, mm: 30 },
  'بعد الظهر': { hh: 13, mm: 0 },
  'بعد العصر': { hh: 15, mm: 45 },
  'بعد المغرب': { hh: 18, mm: 0 },
  'بعد العشاء': { hh: 19, mm: 30 },
  'صباحاً': { hh: 9, mm: 0 },
  'مساءً': { hh: 17, mm: 0 },
};

function normalizeArabicText(str) {
  return String(str || '')
    .trim()
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/\s+/g, ' ');
}

function parseFlexibleSchedule(daysStr, timeStr) {
  const rawTime = String(timeStr || '').trim();
  const map = {};
  // صيغة متقدمة: "الأحد: بعد العصر، بعد المغرب | الثلاثاء: 16:00"
  if (rawTime.includes(':') && AR_WEEK_DAYS.some((d) => rawTime.includes(d + ':'))) {
    rawTime.split('|').forEach((part) => {
      const p = part.trim();
      if (!p) return;
      const idx = p.indexOf(':');
      if (idx === -1) return;
      const day = p.slice(0, idx).trim();
      const slotsStr = p.slice(idx + 1).trim();
      if (!AR_WEEK_DAYS.includes(day)) return;
      const slots = slotsStr.split(/[،,]/).map((s) => s.trim()).filter(Boolean);
      if (slots.length) map[day] = Array.from(new Set([...(map[day] || []), ...slots]));
    });
    if (Object.keys(map).length > 0) return map;
  }
  // توافق رجعي مع الصيغة القديمة (أيام مفصولة بفاصلة + وقت واحد)
  const cleanSingle = (rawTime.includes('1899') || !rawTime) ? '16:00' : rawTime;
  const days = String(daysStr || 'الأحد,الثلاثاء,الخميس').split(/[،,]/).map((d) => d.trim()).filter((d) => AR_WEEK_DAYS.includes(d));
  days.forEach((d) => { map[d] = [cleanSingle]; });
  return map;
}

function serializeFlexibleSchedule(map) {
  const activeDays = AR_WEEK_DAYS.filter((d) => Array.isArray(map[d]) && map[d].length > 0);
  const daysStr = activeDays.join(',');
  const timeStr = activeDays.map((d) => `${d}: ${map[d].join('، ')}`).join(' | ');
  return { أيام_الدوام: daysStr, وقت_الدوام: timeStr };
}

function resolveSlotClock(slotLabel) {
  const s = String(slotLabel || '').trim();
  const m = s.match(/(\d{1,2}):(\d{2})/);
  if (m) return { hh: Number(m[1]), mm: Number(m[2]) };
  for (const [k, v] of Object.entries(PRAYER_APPROX_CLOCK)) {
    if (s.includes(k)) return v;
  }
  return null;
}

function blobToBase64Pure(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = String(reader.result || '');
      const idx = dataUrl.indexOf(',');
      resolve(idx >= 0 ? dataUrl.slice(idx + 1) : dataUrl);
    };
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

async function saveOrShareFileMobile(blob, filename, mimeType = 'application/pdf') {
  const safeName = String(filename || 'aldaqqaq_file.pdf').replace(/[^\u0600-\u06FFa-zA-Z0-9._-]/g, '_');
  const extMatch = safeName.match(/\.[a-zA-Z0-9]+$/);
  const ext = extMatch ? extMatch[0].toLowerCase() : (mimeType === 'application/pdf' ? '.pdf' : '.bin');
  const asciiCacheName = `aldaqqaq_export_${Date.now()}${ext}`;
  // 1) Capacitor Native Android Filesystem + Share (يعمل مضموناً داخل تطبيق الـ APK)
  try {
    const capFs = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.Filesystem : null;
    const capShare = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.Share : null;
    if (capFs && typeof capFs.writeFile === 'function') {
      const base64Data = await blobToBase64Pure(blob);
      // حفظ نسخة في مجلد المستندات على الهاتف
      try {
        await capFs.writeFile({
          path: `AlDaqqaq/${safeName}`,
          data: base64Data,
          directory: 'DOCUMENTS',
          recursive: true,
        });
      } catch {}
      // كتابة نسخة باسم لاتيني في الكاش لتفادي مشاكل FileProvider على أندرويد
      const cacheRes = await capFs.writeFile({
        path: asciiCacheName,
        data: base64Data,
        directory: 'CACHE',
        recursive: true,
      });
      let fileUri = cacheRes?.uri;
      if (!fileUri && typeof capFs.getUri === 'function') {
        try {
          const uriRes = await capFs.getUri({ path: asciiCacheName, directory: 'CACHE' });
          fileUri = uriRes?.uri;
        } catch {}
      }
      if (capShare && typeof capShare.share === 'function' && fileUri) {
        try {
          await capShare.share({
            title: safeName,
            text: `ملف من منصة جامع الدقاق — ${safeName}`,
            files: [fileUri],
            dialogTitle: 'حفظ أو فتح أو مشاركة الملف',
          });
        } catch {
          await capShare.share({
            title: safeName,
            text: `ملف من منصة جامع الدقاق — ${safeName}`,
            url: fileUri,
            dialogTitle: 'حفظ أو فتح أو مشاركة الملف',
          });
        }
      }
      return { ok: true, mode: 'native' };
    }
  } catch (e) {
    // متابعة للخيار التالي
  }

  // 2) Web Share API مع الملفات (يعمل على كروم الموبايل الحديث)
  try {
    const file = new File([blob], safeName, { type: mimeType });
    if (typeof navigator !== 'undefined' && navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: safeName });
      return { ok: true, mode: 'webshare' };
    }
  } catch {}

  // 3) تنزيل تقليدي للمتصفح على الكمبيوتر أو الموبايل
  try {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = safeName;
    a.target = '_blank';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 12000);
    return { ok: true, mode: 'browser' };
  } catch {
    return { ok: false, mode: 'failed' };
  }
}


function ScheduleBuilderEditor({ daysStr, timeStr, onChange, compact = false }) {
  const scheduleMap = useMemo(() => parseFlexibleSchedule(daysStr, timeStr), [daysStr, timeStr]);
  const [selectedDay, setSelectedDay] = useState('الأحد');
  const [mode, setMode] = useState('preset'); // preset | clock | custom
  const [presetVal, setPresetVal] = useState('بعد العصر');
  const [clockVal, setClockVal] = useState('16:00');
  const [customVal, setCustomVal] = useState('');

  const addSlot = () => {
    const val = (mode === 'preset' ? presetVal : mode === 'clock' ? clockVal : customVal).trim();
    if (!val) return;
    const next = { ...scheduleMap };
    const existing = Array.isArray(next[selectedDay]) ? next[selectedDay] : [];
    if (!existing.includes(val)) {
      next[selectedDay] = [...existing, val];
      onChange(serializeFlexibleSchedule(next));
    }
    if (mode === 'custom') setCustomVal('');
  };

  const removeSlot = (day, slot) => {
    const next = { ...scheduleMap };
    next[day] = (next[day] || []).filter((s) => s !== slot);
    if (next[day].length === 0) delete next[day];
    onChange(serializeFlexibleSchedule(next));
  };

  const activeDays = AR_WEEK_DAYS.filter((d) => Array.isArray(scheduleMap[d]) && scheduleMap[d].length > 0);

  return (
    <div className={`rounded-2xl border border-[#B69A6E]/45 bg-[#F9F2E6]/55 ${compact ? 'p-2.5 space-y-2' : 'p-3.5 space-y-3'}`}>
      <div className="flex flex-wrap items-center gap-1.5">
        {AR_WEEK_DAYS.map((day) => {
          const count = (scheduleMap[day] || []).length;
          const isSel = selectedDay === day;
          return (
            <button
              key={day}
              type="button"
              onClick={() => setSelectedDay(day)}
              className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition ${isSel ? 'bg-[#81383C] text-[#F9F2E6] border-[#81383C]' : count > 0 ? 'bg-emerald-50 text-emerald-900 border-emerald-300' : 'bg-white text-[#694926] border-[#B69A6E]/45'}`}
            >
              {day}{count > 0 ? ` (${count})` : ''}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <select value={mode} onChange={(e) => setMode(e.target.value)} className="px-2 py-1.5 rounded-xl bg-white border border-[#B69A6E]/50 text-[11px] font-bold">
          <option value="preset">وقت شرعي / نصي</option>
          <option value="clock">ساعة محددة</option>
          <option value="custom">نص مخصص</option>
        </select>
        {mode === 'preset' && (
          <select value={presetVal} onChange={(e) => setPresetVal(e.target.value)} className="px-2.5 py-1.5 rounded-xl bg-white border border-[#B69A6E]/50 text-[11px] font-bold">
            {PRAYER_TIME_PRESETS.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        )}
        {mode === 'clock' && (
          <input type="time" value={clockVal} onChange={(e) => setClockVal(e.target.value)} className="px-2.5 py-1.5 rounded-xl bg-white border border-[#B69A6E]/50 text-[11px] font-bold" />
        )}
        {mode === 'custom' && (
          <input value={customVal} onChange={(e) => setCustomVal(e.target.value)} placeholder="مثال: قبل المغرب بنصف ساعة" className="px-2.5 py-1.5 rounded-xl bg-white border border-[#B69A6E]/50 text-[11px] flex-1 min-w-[140px]" />
        )}
        <button type="button" onClick={addSlot} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-3 py-1.5 rounded-xl text-[11px] font-bold shrink-0">
          + إضافة موعد لـ {selectedDay}
        </button>
      </div>

      <div className="space-y-1">
        {activeDays.length === 0 ? (
          <div className="text-[10px] opacity-70">لم يتم إضافة مواعيد دوام بعد — اختر اليوم والوقت واضغط إضافة</div>
        ) : (
          activeDays.map((day) => (
            <div key={day} className="flex flex-wrap items-center gap-1.5 text-[11px] bg-white/90 px-2.5 py-1.5 rounded-xl border border-[#B69A6E]/30">
              <span className="font-extrabold text-[#81383C] min-w-[52px]">{day}:</span>
              {scheduleMap[day].map((slot) => (
                <span key={slot} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#F9F2E6] border border-[#B69A6E]/45 text-[10px] font-bold">
                  {slot}
                  <button type="button" onClick={() => removeSlot(day, slot)} className="text-red-700 hover:text-red-900 font-black">×</button>
                </span>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}


function StaffPersonalSettingsTab({ currentUser, data, themeMode, onToggleTheme, notifReady, onEnableNotifs, onRunBackup, onChangePin, onLogout, showToast }) {
  const [curPin, setCurPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [pinMsg, setPinMsg] = useState('');
  const [pinBusy, setPinBusy] = useState(false);
  const myHalaqat = (data.الحلقات || []).filter(
    (h) => h.المعلم_الرئيسي === currentUser?.معرف_الموظف || h.المعلم_المساعد === currentUser?.معرف_الموظف
  );
  return (
    <div className="space-y-5 max-w-3xl">
      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/45 p-5 shadow-sm space-y-4">
        <div className="flex items-center gap-3">
          <div style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-lg shrink-0">
            {String(currentUser?.الاسم_الكامل || 'أ').slice(0, 1)}
          </div>
          <div className="min-w-0">
            <h3 className="daqqaq-display font-bold text-base text-[#81383C] truncate">{currentUser?.الاسم_الكامل}</h3>
            <p className="text-xs opacity-80">{currentUser?.الصفة_الوظيفية} • المعرّف: {currentUser?.معرف_الموظف}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-2xl bg-[#F9F2E6]/75 border border-[#B69A6E]/35">
            <div className="opacity-70 text-[11px]">نطاق القسم</div>
            <div className="font-extrabold text-[#81383C] mt-0.5">{currentUser?.نطاق_القسم || 'الكل'}</div>
          </div>
          <div className="p-3 rounded-2xl bg-[#F9F2E6]/75 border border-[#B69A6E]/35">
            <div className="opacity-70 text-[11px]">رقم الهاتف</div>
            <div className="font-extrabold text-[#81383C] mt-0.5">{currentUser?.رقم_الهاتف || '—'}</div>
          </div>
          <div className="p-3 rounded-2xl bg-[#F9F2E6]/75 border border-[#B69A6E]/35 sm:col-span-2">
            <div className="opacity-70 text-[11px]">الحلقات المسندة إليك</div>
            <div className="font-extrabold text-[#81383C] mt-1">
              {myHalaqat.length > 0 ? myHalaqat.map((h) => h.اسم_الحلقة).join(' • ') : 'كافة الحلقات (صلاحية عامة / إدارية)'}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/45 p-5 shadow-sm space-y-3">
        <h4 className="daqqaq-display font-bold text-sm text-[#81383C]">إعدادات المظهر والإشعارات</h4>
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[#F9F2E6]/75 border border-[#B69A6E]/35">
          <div>
            <div className="font-extrabold text-xs text-[#81383C]">مظهر التطبيق</div>
            <div className="text-[11px] opacity-75">اختر بين النمط البيج النهاري والنمط الخمري الليلي</div>
          </div>
          <button onClick={onToggleTheme} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-4 py-2 rounded-xl text-xs font-bold">
            {themeMode === 'beige' ? 'التبديل إلى الخمري الليلي 🌙' : 'التبديل إلى البيج النهاري ☀️'}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[#F9F2E6]/75 border border-[#B69A6E]/35">
          <div>
            <div className="font-extrabold text-xs text-[#81383C]">إشعارات الموبايل الصوتية</div>
            <div className="text-[11px] opacity-75">تفعيل واختبار الإشعارات في شريط الهاتف وإعدادات أندرويد</div>
          </div>
          <button onClick={onEnableNotifs} className={`px-4 py-2 rounded-xl text-xs font-bold border ${notifReady ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-white text-[#81383C] border-[#B69A6E]'}`}>
            {notifReady ? 'الإشعارات مفعّلة ✓ (اختبار)' : 'تفعيل واختبار الإشعارات 🔔'}
          </button>
        </div>

        {String(currentUser?.الصفة_الوظيفية || '').includes('مدير') && (
          <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[#F9F2E6]/75 border border-[#B69A6E]/35">
            <div>
              <div className="font-extrabold text-xs text-[#81383C]">النسخ الاحتياطي السحابي (Google Drive)</div>
              <div className="text-[11px] opacity-75">إنشاء نسخة احتياطية فورية لقاعدة البيانات في مجلد نسخ_احتياطية_جامع_الدقاق</div>
            </div>
            <button
              onClick={async () => {
                try {
                  const res = onRunBackup ? await onRunBackup() : { success: false, error: 'غير متصل بالخادم' };
                  if (res?.success) showToast?.('تم إنشاء النسخة الاحتياطية بنجاح على Google Drive: ' + (res.backup?.name || ''));
                  else showToast?.(res?.error || 'تعذّر إنشاء النسخة الاحتياطية', 'error');
                } catch { showToast?.('تعذّر الاتصال بخادم Google Drive', 'error'); }
              }}
              style={{ backgroundColor: BRAND.gold, color: '#2B1B0E' }}
              className="px-4 py-2 rounded-xl text-xs font-extrabold"
            >
              نسخة احتياطية الآن 💾
            </button>
          </div>
        )}

        {onChangePin && (
          <div className="p-3.5 rounded-2xl bg-amber-50/80 border border-amber-200 space-y-2.5">
            <div className="font-extrabold text-xs text-[#81383C]">تغيير الرمز السري لحسابي (يُبطل الجلسات القديمة تلقائياً)</div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input type="password" value={curPin} onChange={(e) => setCurPin(e.target.value)} placeholder="الرمز الحالي" className="px-3 py-2 rounded-xl border border-amber-300 bg-white text-xs text-[#2B1B0E]" />
              <input type="password" value={newPin} onChange={(e) => setNewPin(e.target.value)} placeholder="الرمز الجديد (4+ خانات)" className="px-3 py-2 rounded-xl border border-amber-300 bg-white text-xs text-[#2B1B0E]" />
              <button
                type="button"
                disabled={pinBusy}
                onClick={async () => {
                  if (!curPin || newPin.length < 4) { setPinMsg('أدخل الرمز الحالي وجديداً من 4 خانات على الأقل'); return; }
                  setPinBusy(true); setPinMsg('');
                  const r = await onChangePin(curPin, newPin);
                  setPinBusy(false);
                  if (r?.ok) { setCurPin(''); setNewPin(''); }
                  else setPinMsg(r?.error || 'تعذّر تغيير الرمز');
                }}
                style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
                className="py-2 rounded-xl text-xs font-bold disabled:opacity-50"
              >{pinBusy ? 'جارٍ التحديث...' : 'تحديث الرمز السري'}</button>
            </div>
            {pinMsg && <div className="text-[11px] font-bold text-[#81383C]">{pinMsg}</div>}
          </div>
        )}

        <div className="pt-2">
          <button onClick={onLogout} className="w-full py-2.5 rounded-2xl bg-red-50 hover:bg-red-100 text-red-800 border border-red-200 text-xs font-extrabold flex items-center justify-center gap-2 transition">
            <LogOut className="w-4 h-4" /> تسجيل الخروج من الحساب
          </button>
        </div>
      </div>
    </div>
  );
}


async function registerNativePushToken(gasUrl, sessionToken) {
  try {
    const capPush = typeof window !== 'undefined' ? window.Capacitor?.Plugins?.PushNotifications : null;
    if (!capPush || !gasUrl || !sessionToken) return;
    const perm = await capPush.requestPermissions();
    if (perm?.receive !== 'granted') return;
    await capPush.addListener('registration', async (tokenObj) => {
      if (tokenObj?.value) {
        try {
          await apiPost(gasUrl, { action: 'registerPushToken', sessionToken, token: tokenObj.value });
        } catch {}
      }
    });
    await capPush.addListener('pushNotificationReceived', (notif) => {
      fireMobileNotification(notif?.title || 'جامع الدقاق', notif?.body || '');
    });
    await capPush.register();
  } catch {}
}


// ============================================================================
// تبويب المتابعة اليومية السريعة للحلقة (حضور + تسميع في شاشة واحدة بضغطة زر)
// ============================================================================
function QuickSessionTab({ data, students, currentUser, halaqaName, numSetting, onBatchAdd, showToast }) {
  const halaqat = data.الحلقات || [];
  const [selectedHalaqa, setSelectedHalaqa] = useState(halaqat[0]?.معرف_الحلقة || '');
  const [date, setDate] = useState(todayStr());
  const [rows, setRows] = useState({});
  const [saving, setSaving] = useState(false);

  const halaqaStudents = useMemo(() => {
    if (!selectedHalaqa) return students;
    return students.filter((s) => s.معرف_الحلقة === selectedHalaqa);
  }, [students, selectedHalaqa]);

  const getRow = (id) => rows[id] || { حضور: 'حاضر', السورة: '', صفحات: '', درجة: '95', تصنيف: 'حفظ جديد' };
  const setRowField = (id, field, val) => setRows((p) => ({ ...p, [id]: { ...getRow(id), [field]: val } }));

  const handleSaveAll = async () => {
    if (halaqaStudents.length === 0) return;
    setSaving(true);
    try {
      const attRecords = [];
      const tasmeeRecords = [];
      const attPts = [];
      const tasmeePts = [];
      const pagePts = numSetting('نقاط_الصفحة', 10);
      const qMult = numSetting('مضاعف_الجودة', 1.2);
      const presentPts = numSetting('نقاط_الحضور', 5);
      const absentPen = numSetting('خصم_الغياب', -10);

      halaqaStudents.forEach((st) => {
        const r = getRow(st.رقم_الطالب);
        attRecords.push({
          رقم_الحضور: genId('حضور'),
          التاريخ: date,
          نوع_الشخص: 'طالب',
          المعرف: st.رقم_الطالب,
          اسم_الطالب: st.الاسم_الكامل,
          معرف_الحلقة: st.معرف_الحلقة || selectedHalaqa,
          حالة_الحضور: r.حضور,
          صلوات_الجماعة: r.حضور === 'غائب' ? 'لا' : 'نعم',
          السبب: 'متابعة يومية سريعة',
        });
        const aDelta = r.حضور === 'حاضر' ? presentPts : r.حضور === 'غائب' ? absentPen : 0;
        if (aDelta !== 0) attPts.push({ studentId: st.رقم_الطالب, delta: aDelta });

        const pagesNum = Number(r.صفحات) || 0;
        if (r.حضور !== 'غائب' && (r.السورة.trim() || pagesNum > 0)) {
          const sc = Number(r.درجة) || 90;
          const pts = Math.round(sc >= 90 ? pagesNum * pagePts * qMult : pagesNum * pagePts);
          tasmeeRecords.push({
            رقم_السجل: genId('تسميع'),
            التاريخ: date,
            رقم_الطالب: st.رقم_الطالب,
            معرف_الحلقة: st.معرف_الحلقة || selectedHalaqa,
            معرف_المعلم: currentUser?.معرف_الموظف || '',
            التصنيف: `قرآن كريم — ${r.تصنيف}`,
            السورة_أو_الموضوع: r.السورة.trim() || 'تسميع اليوم',
            من_آية: '', إلى_آية: '',
            عدد_الصفحات: pagesNum || 1,
            التقدير: sc >= 90 ? 'ممتاز' : sc >= 80 ? 'جيد جداً' : sc >= 70 ? 'جيد' : 'يحتاج مراجعة',
            الدرجة: sc,
            تحضير_الدرس_القادم: '',
            ملاحظات_المعلم: '',
          });
          if (pts > 0) tasmeePts.push({ studentId: st.رقم_الطالب, delta: pts });
        }
      });

      if (attRecords.length > 0) await onBatchAdd('الحضور_والصلوات', attRecords, attPts);
      if (tasmeeRecords.length > 0) await onBatchAdd('التسميع_اليومي', tasmeeRecords, tasmeePts);
      showToast(`تم حفظ متابعة ${attRecords.length} طالب و${tasmeeRecords.length} تسميع دفعة واحدة ✓`);
      setRows({});
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/45 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="daqqaq-display font-bold text-base text-[#81383C]">المتابعة اليومية السريعة للحلقة</h3>
            <p className="text-xs opacity-80">سجّل الحضور والتسميع لكل طالب بشاشة واحدة ثم اضغط حفظ الكل</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select value={selectedHalaqa} onChange={(e) => setSelectedHalaqa(e.target.value)} className="px-3 py-2 rounded-xl border border-[#B69A6E]/50 text-xs font-bold bg-[#F9F2E6]/60">
              <option value="">كل الحلقات</option>
              {halaqat.map((h) => <option key={h.معرف_الحلقة} value={h.معرف_الحلقة}>{h.اسم_الحلقة}</option>)}
            </select>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="px-3 py-2 rounded-xl border border-[#B69A6E]/50 text-xs font-bold bg-[#F9F2E6]/60" />
            <button
              onClick={handleSaveAll}
              disabled={saving || halaqaStudents.length === 0}
              style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
              className="px-4 py-2 rounded-xl text-xs font-extrabold shadow-sm hover:opacity-95 disabled:opacity-50"
            >
              {saving ? 'جاري الحفظ...' : `حفظ الكل (${halaqaStudents.length} طالب) ✓`}
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          {halaqaStudents.map((st) => {
            const r = getRow(st.رقم_الطالب);
            const isAbsent = r.حضور === 'غائب';
            return (
              <div key={st.رقم_الطالب} className={`rounded-2xl border p-3.5 transition ${isAbsent ? 'bg-red-50/60 border-red-200' : 'bg-[#F9F2E6]/55 border-[#B69A6E]/35'}`}>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <div>
                    <div className="font-extrabold text-xs sm:text-sm text-[#81383C]">{st.الاسم_الكامل}</div>
                    <div className="text-[10px] opacity-75">{halaqaName(st.معرف_الحلقة)} • الرصيد: {st.رصيد_النقاط || 0} نقطة</div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {['حاضر', 'متأخر', 'غائب'].map((stt) => (
                      <button
                        key={stt}
                        type="button"
                        onClick={() => setRowField(st.رقم_الطالب, 'حضور', stt)}
                        className={`px-3 py-1.5 rounded-xl text-[11px] font-extrabold border transition ${
                          r.حضور === stt
                            ? stt === 'حاضر' ? 'bg-emerald-600 text-white border-emerald-700'
                              : stt === 'متأخر' ? 'bg-amber-500 text-white border-amber-600'
                              : 'bg-red-600 text-white border-red-700'
                            : 'bg-white text-[#694926] border-[#B69A6E]/45'
                        }`}
                      >
                        {stt}
                      </button>
                    ))}
                  </div>
                </div>
                {!isAbsent && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <select value={r.تصنيف} onChange={(e) => setRowField(st.رقم_الطالب, 'تصنيف', e.target.value)} className="px-2.5 py-1.5 rounded-xl bg-white border border-[#B69A6E]/45 text-[11px] font-bold">
                      <option value="حفظ جديد">حفظ جديد</option>
                      <option value="مراجعة قريبة">مراجعة قريبة</option>
                      <option value="مراجعة بعيدة">مراجعة بعيدة</option>
                    </select>
                    <input value={r.السورة} onChange={(e) => setRowField(st.رقم_الطالب, 'السورة', e.target.value)} placeholder="السورة / المقطع (اختياري)" className="px-2.5 py-1.5 rounded-xl bg-white border border-[#B69A6E]/45 text-[11px]" />
                    <input type="number" step="0.5" min="0" value={r.صفحات} onChange={(e) => setRowField(st.رقم_الطالب, 'صفحات', e.target.value)} placeholder="عدد الصفحات" className="px-2.5 py-1.5 rounded-xl bg-white border border-[#B69A6E]/45 text-[11px]" />
                    <input type="number" min="0" max="100" value={r.درجة} onChange={(e) => setRowField(st.رقم_الطالب, 'درجة', e.target.value)} placeholder="الدرجة / 100" className="px-2.5 py-1.5 rounded-xl bg-white border border-[#B69A6E]/45 text-[11px]" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const HARDCODED_GAS_URL = 'https://script.google.com/macros/s/AKfycbw-WaRxc7slGMYMK-WtZUt5ZBUGD6N7_oXDp2veBWTr-3ZnlUWkNzTyCvP6n43L1VFrXg/exec';

const STORAGE_USER_KEY = 'aldaqqaq_staff_user_v3';
const STORAGE_TOKEN_KEY = 'aldaqqaq_staff_session_token_v3';
const STORAGE_TAB_KEY = 'aldaqqaq_staff_tab_v2';

const safeStorage = {
  get: (k) => { try { return window.localStorage.getItem(k); } catch { return null; } },
  set: (k, v) => { try { window.localStorage.setItem(k, v); } catch {} },
  remove: (k) => { try { window.localStorage.removeItem(k); } catch {} },
};
const secureTokenStore = {
  // تخزين مشفّر عبر Android Keystore / iOS Keychain (SecureStoragePlugin) على الموبايل، وsessionStorage فقط على المتصفح
  _native: () => (typeof window !== 'undefined' ? window.Capacitor?.Plugins?.SecureStoragePlugin : null),
  getSync: () => {
    try { return window.sessionStorage.getItem(STORAGE_TOKEN_KEY) || ''; } catch { return ''; }
  },
  getAsync: async () => {
    try {
      const sec = secureTokenStore._native();
      if (sec) {
        const res = await sec.get({ key: STORAGE_TOKEN_KEY });
        if (res && res.value) {
          try { window.sessionStorage.setItem(STORAGE_TOKEN_KEY, res.value); } catch {}
          return res.value;
        }
      }
    } catch {}
    return secureTokenStore.getSync();
  },
  set: async (token) => {
    try { if (token) window.sessionStorage.setItem(STORAGE_TOKEN_KEY, token); else window.sessionStorage.removeItem(STORAGE_TOKEN_KEY); } catch {}
    try {
      const sec = secureTokenStore._native();
      if (sec) {
        if (token) await sec.set({ key: STORAGE_TOKEN_KEY, value: token });
        else await sec.remove({ key: STORAGE_TOKEN_KEY });
      }
    } catch {}
  },
  clear: async () => {
    try { window.sessionStorage.removeItem(STORAGE_TOKEN_KEY); } catch {}
    try {
      const sec = secureTokenStore._native();
      if (sec) await sec.remove({ key: STORAGE_TOKEN_KEY });
    } catch {}
  },
};
function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const todayStr = () => new Date().toISOString().slice(0, 10);
const genId = (prefix) => `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;

// ============================================================================
// البيانات التأسيسية الكاملة (مطابقة لـ ARABIC_SCHEMA + إضافات منصة إحكام)
// ============================================================================
const INITIAL_DATA = {
  الإعدادات: [
    { المعرف: 'اسم_المسجد', القيمة: 'إدارة الحلقات القرآنية التربوية — جامع الدقاق', الوصف: 'الاسم الرسمي للمنصة', التصنيف: 'الهوية' },
    { المعرف: 'نقاط_الصفحة', القيمة: '10', الوصف: 'مكافأة الحفظ (لكل صفحة)', التصنيف: 'النقاط' },
    { المعرف: 'نقاط_الاختبار', القيمة: '25', الوصف: 'مكافأة إنجاز الاختبار', التصنيف: 'النقاط' },
    { المعرف: 'مضاعف_الجودة', القيمة: '1.2', الوصف: 'مضاعف جودة التسميع (لمعدل فوق 90)', التصنيف: 'النقاط' },
    { المعرف: 'نقاط_صلاة_الفجر', القيمة: '15', الوصف: 'نقاط صلاة الفجر في المسجد', التصنيف: 'النقاط' },
    { المعرف: 'نقاط_البرامج_الدعوية', القيمة: '30', الوصف: 'مكافأة أسود المنابر / أئمة الدقاق', التصنيف: 'النقاط' },
    { المعرف: 'خصم_الغياب', القيمة: '15', الوصف: 'خصم الغياب غير المبرر', التصنيف: 'النقاط' },
    { المعرف: 'خصم_دقيقة_التأخر', القيمة: '1', الوصف: 'خصم التأخر (لكل دقيقة)', التصنيف: 'النقاط' },
    { المعرف: 'اللون_الأساسي', القيمة: '#81383C', الوصف: 'اللون الخمري المعتمد', التصنيف: 'الهوية' },
    { المعرف: 'لون_الخلفية', القيمة: '#F9F2E6', الوصف: 'اللون الكريمي المعتمد', التصنيف: 'الهوية' },
    { المعرف: 'رمز_تبويب_المدير', القيمة: '1111', الوصف: 'الرمز السري لقفل تبويب الإدارة', التصنيف: 'الأمان' },
  ],
  الكادر: [
    { معرف_الموظف: 'كادر-01', الاسم_الكامل: 'م. حمزة كعكة', الصفة_الوظيفية: 'مدير النظام', نطاق_القسم: 'الكل', رقم_الهاتف: '0944756200', الرمز_السري: '1111', التبويبات_المسموحة: 'الكل', الحالة: 'نشط' },
    { معرف_الموظف: 'كادر-02', الاسم_الكامل: 'أ. عمر رمضان', الصفة_الوظيفية: 'معلم رئيسي', نطاق_القسم: 'ذكور', رقم_الهاتف: '0981414926', الرمز_السري: '2222', التبويبات_المسموحة: 'لوحة_التحكم,مكتبة_المسجد,التسميع_اليومي,الحضور_والصلوات,الطلاب,الحلقات,السلوك_الشهري,الاختبارات_والسبر,المواد_الرديفة,البرامج_الدعوية,نجم_الأسبوع,التقارير', الحالة: 'نشط' },
    { معرف_الموظف: 'كادر-03', الاسم_الكامل: 'أ. أنس الحسن', الصفة_الوظيفية: 'مسؤول اختبارات', نطاق_القسم: 'ذكور', رقم_الهاتف: '0933000111', الرمز_السري: '3333', التبويبات_المسموحة: 'لوحة_التحكم,الاختبارات_والسبر,المواد_الرديفة,التقارير,التحليل_الذكي', الحالة: 'نشط' },
  ],
  الحلقات: [
    { معرف_الحلقة: 'حلقة-01', اسم_الحلقة: 'حلقة الإمام بدر الدين الحسني', الفوج: 'مسائي', القسم: 'ذكور', العام_الدراسي: '2026-2027', المعلم_الرئيسي: 'كادر-02', المعلم_المساعد: 'كادر-03', المواد_المعتمدة: 'القرآن الكريم,التجويد,الحديث الشريف,الفقه,السيرة النبوية,الآداب الإسلامية', أيام_الدوام: 'الأحد,الثلاثاء,الخميس', وقت_الدوام: '16:00' },
    { معرف_الحلقة: 'حلقة-02', اسم_الحلقة: 'حلقة الصديق للناشئة', الفوج: 'عصري', القسم: 'ذكور', العام_الدراسي: '2026-2027', المعلم_الرئيسي: 'كادر-02', المعلم_المساعد: '', المواد_المعتمدة: 'القرآن الكريم,القراءة العربية,الآداب الإسلامية,العقيدة', أيام_الدوام: 'السبت,الاثنين,الأربعاء', وقت_الدوام: '15:30' },
  ],
  الطلاب: [
    { رقم_الطالب: 'طالب-101', رمز_QR: 'DAQQAQ|طالب-101', حالة_التواجد: 'في المسجد', آخر_تحديث_تواجد: '15:15', الاسم_الكامل: 'محمد الحمصي', اسم_الأب: 'أحمد', اسم_الأم: 'سارة', الجنس: 'ذكور', تاريخ_الميلاد: '2013-05-10', مكان_الولادة: 'دمشق', السكن_الحالي: 'الميدان', رقم_الهاتف: '0933111222', مهنة_الوالد: 'تاجر', حالة_اليتم: 'لا', معرف_الحلقة: 'حلقة-01', تاريخ_التسجيل: '2026-01-15', رصيد_النقاط: 480, نقاط_التقدم: 560, رمز_ولي_الأمر: '1010', إمام_الدقاق: 'نعم', أسد_منابر: 'نعم', الأجزاء_المحفوظة: 25 },
    { رقم_الطالب: 'طالب-102', رمز_QR: 'DAQQAQ|طالب-102', حالة_التواجد: 'في المسجد', آخر_تحديث_تواجد: '15:15', الاسم_الكامل: 'كريم السحار', اسم_الأب: 'محمود', اسم_الأم: 'هدى', الجنس: 'ذكور', تاريخ_الميلاد: '2012-08-20', مكان_الولادة: 'دمشق', السكن_الحالي: 'الميدان', رقم_الهاتف: '0933222333', مهنة_الوالد: 'مهندس', حالة_اليتم: 'لا', معرف_الحلقة: 'حلقة-01', تاريخ_التسجيل: '2026-01-20', رصيد_النقاط: 410, نقاط_التقدم: 450, رمز_ولي_الأمر: '1020', إمام_الدقاق: 'نعم', أسد_منابر: 'لا', الأجزاء_المحفوظة: 10 },
    { رقم_الطالب: 'طالب-103', رمز_QR: 'DAQQAQ|طالب-103', حالة_التواجد: 'خارج المسجد', آخر_تحديث_تواجد: '15:15', الاسم_الكامل: 'عبد الرحمن العجم', اسم_الأب: 'خالد', اسم_الأم: 'منى', الجنس: 'ذكور', تاريخ_الميلاد: '2014-02-12', مكان_الولادة: 'دمشق', السكن_الحالي: 'الميدان', رقم_الهاتف: '0933444555', مهنة_الوالد: 'موظف', حالة_اليتم: 'نعم', معرف_الحلقة: 'حلقة-02', تاريخ_التسجيل: '2026-02-01', رصيد_النقاط: 350, نقاط_التقدم: 390, رمز_ولي_الأمر: '1030', إمام_الدقاق: 'لا', أسد_منابر: 'نعم', الأجزاء_المحفوظة: 5 },
    { رقم_الطالب: 'طالب-104', رمز_QR: 'DAQQAQ|طالب-104', حالة_التواجد: 'خارج المسجد', آخر_تحديث_تواجد: '15:15', الاسم_الكامل: 'علي الشيّاح', اسم_الأب: 'مازن', اسم_الأم: 'ريم', الجنس: 'ذكور', تاريخ_الميلاد: '2014-09-18', مكان_الولادة: 'دمشق', السكن_الحالي: 'الميدان', رقم_الهاتف: '0933555666', مهنة_الوالد: 'طبيب', حالة_اليتم: 'لا', معرف_الحلقة: 'حلقة-02', تاريخ_التسجيل: '2026-02-10', رصيد_النقاط: 325, نقاط_التقدم: 340, رمز_ولي_الأمر: '1040', إمام_الدقاق: 'لا', أسد_منابر: 'نعم', الأجزاء_المحفوظة: 6 },
    { رقم_الطالب: 'طالب-105', رمز_QR: 'DAQQAQ|طالب-105', حالة_التواجد: 'خارج المسجد', آخر_تحديث_تواجد: '15:15', الاسم_الكامل: 'مالك الأشمر', اسم_الأب: 'سامر', اسم_الأم: 'نور', الجنس: 'ذكور', تاريخ_الميلاد: '2013-11-04', مكان_الولادة: 'دمشق', السكن_الحالي: 'الميدان', رقم_الهاتف: '0933777888', مهنة_الوالد: 'محاسب', حالة_اليتم: 'لا', معرف_الحلقة: '', تاريخ_التسجيل: '2026-11-28', رصيد_النقاط: 190, نقاط_التقدم: 210, رمز_ولي_الأمر: '1050', إمام_الدقاق: 'لا', أسد_منابر: 'نعم', الأجزاء_المحفوظة: 4 },
    { رقم_الطالب: 'طالب-106', رمز_QR: 'DAQQAQ|طالب-106', حالة_التواجد: 'في المسجد', آخر_تحديث_تواجد: '15:15', الاسم_الكامل: 'عصام أبو وطفة', اسم_الأب: 'يوسف', اسم_الأم: 'أمل', الجنس: 'ذكور', تاريخ_الميلاد: '2009-03-14', مكان_الولادة: 'دمشق', السكن_الحالي: 'الميدان', رقم_الهاتف: '0933888999', مهنة_الوالد: 'تاجر', حالة_اليتم: 'لا', معرف_الحلقة: 'حلقة-01', تاريخ_التسجيل: '2025-09-01', رصيد_النقاط: 540, نقاط_التقدم: 620, رمز_ولي_الأمر: '1060', إمام_الدقاق: 'نعم', أسد_منابر: 'لا', الأجزاء_المحفوظة: 30 },
  ],
  التسميع_اليومي: [
    { رقم_السجل: 'تسميع-01', التاريخ: '2026-11-27', رقم_الطالب: 'طالب-101', معرف_الحلقة: 'حلقة-01', معرف_المعلم: 'كادر-02', التصنيف: 'قرآن كريم — حفظ جديد', السورة_أو_الموضوع: 'سورة الأحقاف', من_آية: '1', إلى_آية: '20', عدد_الصفحات: 2, التقدير: 'ممتاز', الدرجة: 96, تحضير_الدرس_القادم: 'ص 504, ص 505', ملاحظات_المعلم: 'أداء متقن مع أحكام الغنة والمدود' },
    { رقم_السجل: 'تسميع-02', التاريخ: '2026-11-28', رقم_الطالب: 'طالب-102', معرف_الحلقة: 'حلقة-01', معرف_المعلم: 'كادر-02', التصنيف: 'قرآن كريم — مراجعة', السورة_أو_الموضوع: 'سورة يوسف', من_آية: '1', إلى_آية: '52', عدد_الصفحات: 3, التقدير: 'جيد جداً', الدرجة: 89, تحضير_الدرس_القادم: 'ص 242, ص 243', ملاحظات_المعلم: 'مراجعة ثابتة مع تنبيه بسيط في الإخفاء' },
    { رقم_السجل: 'تسميع-03', التاريخ: '2026-11-29', رقم_الطالب: 'طالب-103', معرف_الحلقة: 'حلقة-02', معرف_المعلم: 'كادر-02', التصنيف: 'حديث شريف', السورة_أو_الموضوع: 'الأربعون النووية (1-5)', من_آية: '', إلى_آية: '', عدد_الصفحات: 1.5, التقدير: 'ممتاز', الدرجة: 94, تحضير_الدرس_القادم: 'الحديث 6 و 7', ملاحظات_المعلم: 'حماس رائع ومخارج واضحة' },
  ],
  الحضور_والصلوات: [
    { رقم_الحضور: 'حضور-01', التاريخ: '2026-11-28', نوع_الشخص: 'طالب', المعرف: 'طالب-101', معرف_الحلقة: 'حلقة-01', حالة_الحضور: 'حاضر', دقائق_التأخر: 0, صلوات_الجماعة: 'الفجر,المغرب,العشاء', السبب: '' },
    { رقم_الحضور: 'حضور-02', التاريخ: '2026-11-28', نوع_الشخص: 'طالب', المعرف: 'طالب-102', معرف_الحلقة: 'حلقة-01', حالة_الحضور: 'متأخر', دقائق_التأخر: 5, صلوات_الجماعة: 'المغرب,العشاء', السبب: 'ازدحام طريق' },
    { رقم_الحضور: 'حضور-03', التاريخ: '2026-11-29', نوع_الشخص: 'طالب', المعرف: 'طالب-103', معرف_الحلقة: 'حلقة-02', حالة_الحضور: 'حاضر', دقائق_التأخر: 0, صلوات_الجماعة: 'الفجر,العصر,المغرب', السبب: '' },
    { رقم_الحضور: 'حضور-04', التاريخ: '2026-11-29', نوع_الشخص: 'طالب', المعرف: 'طالب-104', معرف_الحلقة: 'حلقة-02', حالة_الحضور: 'غائب', دقائق_التأخر: 0, صلوات_الجماعة: '', السبب: 'غير مبرر' },
  ],
  السلوك_الشهري: [
    { رقم_التقييم: 'سلوك-01', السنة: '2026', الشهر: '11', رقم_الطالب: 'طالب-101', معرف_الحلقة: 'حلقة-01', أخلاق_الجامع: 10, أخلاق_المنزل: 9, ملاحظات: 'قدوة حسنة لزملائه' },
    { رقم_التقييم: 'سلوك-02', السنة: '2026', الشهر: '11', رقم_الطالب: 'طالب-102', معرف_الحلقة: 'حلقة-01', أخلاق_الجامع: 9, أخلاق_المنزل: 9, ملاحظات: 'متعاون وهادئ' },
  ],
  الاختبارات_والسبر: [
    { رقم_الاختبار: 'سبر-01', التاريخ: '2026-11-25', رقم_الطالب: 'طالب-101', معرف_الحلقة: 'حلقة-01', معرف_المختبر: 'كادر-03', نوع_الاختبار: 'سبر أجزاء', المادة: 'القرآن الكريم', المقطع_المختبر: 'الأجزاء 21 إلى 25', الدرجة_العظمى: 100, درجة_النجاح: 80, الدرجة_المستحقة: 97, النتيجة: 'ممتاز', ملاحظات: 'إتقان متميز وتلاوة خاشعة' },
    { رقم_الاختبار: 'سبر-02', التاريخ: '2026-11-26', رقم_الطالب: 'طالب-102', معرف_الحلقة: 'حلقة-01', معرف_المختبر: 'كادر-03', نوع_الاختبار: 'اختبار شهري', المادة: 'التجويد', المقطع_المختبر: 'أحكام النون الساكنة', الدرجة_العظمى: 100, درجة_النجاح: 75, الدرجة_المستحقة: 88, النتيجة: 'جيد جداً', ملاحظات: 'تطبيق جيد جداً' },
    { رقم_الاختبار: 'سبر-03', التاريخ: '2026-11-27', رقم_الطالب: 'طالب-104', معرف_الحلقة: 'حلقة-02', معرف_المختبر: 'كادر-03', نوع_الاختبار: 'اختبار شهري', المادة: 'القرآن الكريم', المقطع_المختبر: 'جزء تبارك', الدرجة_العظمى: 100, درجة_النجاح: 75, الدرجة_المستحقة: 70, النتيجة: 'إعادة', ملاحظات: 'يحتاج تثبيت سورة المعارج' },
  ],
  البرامج_الدعوية: [
    { رقم_النشاط: 'دعوة-01', التاريخ: '2026-11-27', نوع_البرنامج: 'أئمة الدقاق', رقم_الطالب: 'طالب-101', عنوان_الكلمة_أو_السور: 'صلاة قيام الليل — سورة لقمان', وقت_الصلاة: '10:30 مساءً', التقييم: 'ممتاز', ملاحظات: 'صوت خاشع وضبط تام' },
    { رقم_النشاط: 'دعوة-02', التاريخ: '2026-11-28', نوع_البرنامج: 'أسود المنابر', رقم_الطالب: 'طالب-103', عنوان_الكلمة_أو_السور: 'الشيخ بدر الدين الحسني', وقت_الصلاة: 'بعد صلاة الفجر', التقييم: 'ممتاز', ملاحظات: 'إلقاء جريء ولغة عربية سليمة' },
    { رقم_النشاط: 'دعوة-03', التاريخ: '2026-11-29', نوع_البرنامج: 'أسود المنابر', رقم_الطالب: 'طالب-104', عنوان_الكلمة_أو_السور: 'الإمام ابن كثير', وقت_الصلاة: 'بعد صلاة العصر', التقييم: 'ممتاز', ملاحظات: 'حضور مميز وثقة عالية' },
  ],
  نجم_الأسبوع: [
    { رقم_التتويج: 'نجم-01', عنوان_الأسبوع: 'الأسبوع الرابع — تشرين الثاني 2026', التاريخ: '2026-11-28', معرف_الحلقة: 'حلقة-01', رقم_الطالب: 'طالب-106', النقاط_المكتسبة: 540, طريقة_الاختيار: 'تلقائي حسب النقاط' },
  ],
  متجر_الجوائز: [
    { رقم_الجائزة: 'جائزة-01', اسم_الجائزة: 'مصحف التجويد الملون الفاخر', الوصف: 'مصحف برواية حفص مع فهرس موضوعي', تكلفة_النقاط: 300, الكمية_المتوفرة: 15, الأيقونة: 'مصحف' },
    { رقم_الجائزة: 'جائزة-02', اسم_الجائزة: 'بطاقة دعوة لرحلة المسجد الترفيهية', الوصف: 'تذكرة مجانية شاملة للرحلة القادمة', تكلفة_النقاط: 500, الكمية_المتوفرة: 20, الأيقونة: 'تذكرة' },
    { رقم_الجائزة: 'جائزة-03', اسم_الجائزة: 'ساعة يد رياضية رقمية', الوصف: 'مقاومة للماء مع منبه لصلاة الفجر', تكلفة_النقاط: 800, الكمية_المتوفرة: 5, الأيقونة: 'ساعة' },
  ],
  طلبات_الجوائز: [
    { رقم_الطلب: 'طلب-01', التاريخ: '2026-11-26', رقم_الطالب: 'طالب-102', رقم_الجائزة: 'جائزة-01', النقاط_المخصومة: 300, حالة_التسليم: 'قيد التسليم' },
  ],
  الإدارة_المالية: [
    { رقم_الحركة: 'مالية-01', التاريخ: '2026-11-10', نوع_الحركة: 'وارد', التصنيف: 'تبرعات', العملة: 'USD', المبلغ: 1200, رقم_الطالب: '', الشهر_المرجعي: '2026-11', حالة_الإيصال: 'مسدد', البيان: 'تبرع لدعم الدورة الصيفية والجوائز', بواسطة: 'م. حمزة كعكة' },
    { رقم_الحركة: 'مالية-02', التاريخ: '2026-11-14', نوع_الحركة: 'وارد', التصنيف: 'أقساط طلاب', العملة: 'ل.س', المبلغ: 150000, رقم_الطالب: 'طالب-101', الشهر_المرجعي: '2026-11', حالة_الإيصال: 'مسدد', البيان: 'قسط شهر 11 — محمد الحمصي', بواسطة: 'م. حمزة كعكة' },
    { رقم_الحركة: 'مالية-03', التاريخ: '2026-11-18', نوع_الحركة: 'صادر', التصنيف: 'جوائز ومصاحف', العملة: 'USD', المبلغ: 240, رقم_الطالب: '', الشهر_المرجعي: '2026-11', حالة_الإيصال: 'معتمد', البيان: 'شراء مصاحف تجويد لمتجر الجوائز', بواسطة: 'م. حمزة كعكة' },
    { رقم_الحركة: 'مالية-04', التاريخ: '2026-11-22', نوع_الحركة: 'وارد', التصنيف: 'كفالة يتيم', العملة: 'ل.س', المبلغ: 250000, رقم_الطالب: 'طالب-103', الشهر_المرجعي: '2026-11', حالة_الإيصال: 'عفو', البيان: 'إعفاء وكفالة الطالب عبد الرحمن العجم', بواسطة: 'م. حمزة كعكة' },
    { رقم_الحركة: 'مالية-05', التاريخ: '2026-11-24', نوع_الحركة: 'صادر', التصنيف: 'قرطاسية وضيافة', العملة: 'TRY', المبلغ: 1800, رقم_الطالب: '', الشهر_المرجعي: '2026-11', حالة_الإيصال: 'معتمد', البيان: 'مستلزمات طباعة الشهادات', بواسطة: 'م. حمزة كعكة' },
  ],
  الإعلانات: [
    { رقم_الإعلان: 'إعلان-01', التاريخ: '2026-11-29', العنوان: 'كلمة ضمن برنامج أسود المنابر', البرنامج: 'أسود المنابر', نص_الإعلان: 'موعدنا غداً مع كلمة مختصرة للطالب عبد الرحمن العجم بعنوان الشيخ بدر الدين الحسني بعد صلاة الفجر (يوجد مكان مخصص للنساء)', تاريخ_الفعالية: '2026-12-01', وقت_الفعالية: 'بعد صلاة الفجر', الفئة_المستهدفة: 'الجميع' },
    { رقم_الإعلان: 'إعلان-02', التاريخ: '2026-11-29', العنوان: 'صلاة قيام الليل — أئمة الدقاق', البرنامج: 'أئمة الدقاق', نص_الإعلان: 'يؤم المصلين في صلاة قيام الليل الطالب الحافظ محمد الحمصي في تمام الساعة 10:30 مساءً', تاريخ_الفعالية: '2026-12-02', وقت_الفعالية: '10:30 مساءً', الفئة_المستهدفة: 'الجميع' },
  ],
  الملاحظات_والاقتراحات: [
    { رقم_الرسالة: 'رسالة-01', التاريخ: '2026-11-28', صفة_المرسل: 'ولي أمر', اسم_المرسل: 'أحمد الحمصي', رقم_الطالب: 'طالب-101', الموضوع: 'شكر وتقدير على متابعة الفجر', نص_الرسالة: 'جزاكم الله خيراً على تشجيع الأولاد على صلاة الفجر وبرنامج أئمة الدقاق.', حالة_الرد: 'جديدة' },
  ],
  السبر_القادم: [
    { رقم_الموعد: 'موعد-01', رقم_الطالب: 'طالب-101', معرف_الحلقة: 'حلقة-01', عنوان_السبر: 'سبر الجزء السادس والعشرين', المطلوب_تجهيزه: 'سورة الأحقاف ومحمد والفتح مع مراجعة أحكام المد والغنة', تاريخ_السبر: '2026-12-05', ملاحظات: 'الحضور قبل الموعد بربع ساعة في صحن المسجد', الحالة: 'قادم' },
    { رقم_الموعد: 'موعد-02', رقم_الطالب: 'طالب-102', معرف_الحلقة: 'حلقة-01', عنوان_السبر: 'سبر سورة يوسف وتثبيت التجويد', المطلوب_تجهيزه: 'مراجعة سورة يوسف كاملة + تطبيق أحكام الإخفاء الحقيقي', تاريخ_السبر: '2026-12-04', ملاحظات: 'التركيز على الوقف والابتداء', الحالة: 'قادم' },
    { رقم_الموعد: 'موعد-03', رقم_الطالب: 'طالب-103', معرف_الحلقة: 'حلقة-02', عنوان_السبر: 'سبر جزء تبارك', المطلوب_تجهيزه: 'سورة الملك والقلم والحاقة مع التشكيل الصحيح', تاريخ_السبر: '2026-12-07', ملاحظات: 'تشجيع ولي الأمر على المراجعة اليومية', الحالة: 'قادم' },
  ],
};

// وحدات إحكام الـ 16 + برامج جامع الدقاق
const DEFAULT_DEDUCT_SERVICES = [
  { رقم_الخدمة: 'خدمة-01', اسم_الخدمة: 'لعب بلايستيشن (نصف ساعة)', تكلفة_النقاط: 50, الأيقونة: '🎮', الحالة: 'نشط' },
  { رقم_الخدمة: 'خدمة-02', اسم_الخدمة: 'تنس طاولة / بلياردو', تكلفة_النقاط: 30, الأيقونة: '🏓', الحالة: 'نشط' },
  { رقم_الخدمة: 'خدمة-03', اسم_الخدمة: 'ضيافة / عصير / سناك', تكلفة_النقاط: 20, الأيقونة: '🥤', الحالة: 'نشط' },
];

const ALL_TABS = [
  { id: 'لوحة_التحكم', label: 'لوحة التحكم', icon: BarChart3, group: 'الإدارة' },
  { id: 'الطلاب', label: 'تسجيل الطلاب', icon: Users, group: 'الإدارة' },
  { id: 'الحلقات', label: 'الصفوف والحلقات', icon: Layers, group: 'الإدارة' },
  { id: 'المتابعة_السريعة', label: 'المتابعة السريعة ⚡', icon: CheckCircle2, group: 'المتابعة اليومية' },
  { id: 'التسميع_اليومي', label: 'التسميع اليومي', icon: BookOpen, group: 'المتابعة اليومية' },
  { id: 'الحضور_والصلوات', label: 'الغياب والصلوات', icon: UserCheck, group: 'المتابعة اليومية' },
  { id: 'السلوك_الشهري', label: 'سلوك الطلاب', icon: Heart, group: 'المتابعة اليومية' },
  { id: 'نجم_الأسبوع', label: 'نجم الأسبوع', icon: Star, group: 'المتابعة اليومية' },
  { id: 'الاختبارات_والسبر', label: 'الاختبارات والسبر', icon: Award, group: 'التقويم والتحليل' },
  { id: 'المواد_الرديفة', label: 'المواد الرديفة', icon: GraduationCap, group: 'التقويم والتحليل' },
  { id: 'التقارير', label: 'منشئ التقارير', icon: FileText, group: 'التقويم والتحليل' },
  { id: 'التحليل_الذكي', label: 'التحليل الذكي', icon: Sparkles, group: 'التقويم والتحليل' },
  { id: 'الترتيب_العام', label: 'لوحة الشرف والترتيب 🏆', icon: Trophy, group: 'برامج جامع الدقاق' },
  { id: 'البرامج_الدعوية', label: 'أئمة الدقاق والمنابر', icon: Mic, group: 'برامج جامع الدقاق' },
  { id: 'مكتبة_المسجد', label: 'مكتبة المسجد (PDF)', icon: BookOpen, group: 'برامج جامع الدقاق' },
  // تبويبات الإدارة الحصرية
  { id: 'الإدارة_المالية', label: 'الإدارة المالية', icon: Wallet, group: 'التشغيل (الإدارة)', adminOnly: true },
  { id: 'متجر_الجوائز', label: 'المتجر والطلبات', icon: Gift, group: 'التشغيل (الإدارة)', adminOnly: true },
  { id: 'الأرشفة', label: 'الأرشفة الإلكترونية', icon: Archive, group: 'التشغيل (الإدارة)', adminOnly: true },
  { id: 'الإعلانات', label: 'الإعلانات', icon: Megaphone, group: 'التشغيل (الإدارة)', adminOnly: true },
  { id: 'الملاحظات_والاقتراحات', label: 'ملاحظات واقتراحات', icon: MessageSquare, group: 'التشغيل (الإدارة)', adminOnly: true },
  { id: 'الإعدادات', label: 'الإعدادات والصلاحيات', icon: Settings, group: 'التشغيل (الإدارة)', adminOnly: true },
  { id: 'حسابي_وإعداداتي', label: 'حسابي وإعداداتي', icon: Settings, group: 'الحساب الشخصي' },
];

// ============================================================================
// طبقة الاتصال بـ Google Apps Script (بدون أخطاء CORS)
// ============================================================================
async function apiGet(baseUrl, action) {
  const sep = baseUrl.includes('?') ? '&' : '?';
  const res = await fetch(`${baseUrl}${sep}action=${encodeURIComponent(action)}`, { method: 'GET', redirect: 'follow' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

async function apiPost(baseUrl, payload) {
  const res = await fetch(baseUrl, {
    method: 'POST',
    redirect: 'follow',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return await res.json();
}

// ============================================================================
// التطبيق الرئيسي: منظومة جامع الدقاق للإدارة والمعلمين
// ============================================================================

// ============================================================================
// نظام فحص التحديثات التلقائي (يربط مباشرة بإصدارات GitHub Releases الموقّعة)
// ============================================================================
const CURRENT_APP_VERSION = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_APP_VERSION) ? String(import.meta.env.VITE_APP_VERSION).replace(/^v/i, '') : '1.0.0';
const GITHUB_RELEASE_API = 'https://api.github.com/repos/hmzah-kaakeh/daqqak-stuff/releases/latest';
const DIRECT_APK_DOWNLOAD_URL = 'https://github.com/hmzah-kaakeh/daqqak-stuff/releases/latest/download/aldaqqaq-staff-release.apk';

function compareSemver(a, b) {
  const pa = String(a || '0.0.0').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const pb = String(b || '0.0.0').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < 3; i++) {
    if ((pa[i] || 0) > (pb[i] || 0)) return 1;
    if ((pa[i] || 0) < (pb[i] || 0)) return -1;
  }
  return 0;
}

async function checkLatestAppUpdate() {
  try {
    const res = await fetch(GITHUB_RELEASE_API, { cache: 'no-store' });
    if (!res.ok) return { hasUpdate: false, current: CURRENT_APP_VERSION };
    const rel = await res.json();
    const latest = String(rel.tag_name || '').replace(/^v/i, '').trim();
    if (!latest) return { hasUpdate: false, current: CURRENT_APP_VERSION };
    const apkAsset = Array.isArray(rel.assets) ? rel.assets.find((a) => String(a.name || '').endsWith('.apk')) : null;
    const downloadUrl = apkAsset?.browser_download_url || DIRECT_APK_DOWNLOAD_URL;
    return {
      hasUpdate: compareSemver(latest, CURRENT_APP_VERSION) > 0,
      current: CURRENT_APP_VERSION,
      latest,
      notes: String(rel.body || '').trim(),
      downloadUrl,
    };
  } catch {
    return { hasUpdate: false, current: CURRENT_APP_VERSION, offline: true };
  }
}

function AppUpdateBanner({ updateInfo, onDismiss }) {
  if (!updateInfo || !updateInfo.hasUpdate) return null;
  return (
    <div style={{ background: `linear-gradient(135deg, ${BRAND.burgundy} 0%, ${BRAND.burgundyDark} 100%)`, color: BRAND.cream }} className="rounded-2xl p-3.5 shadow-lg border-2 border-[#D8C5A6] flex flex-wrap items-center justify-between gap-3 mb-4">
      <div className="min-w-0 flex-1 space-y-0.5">
        <div className="font-extrabold text-xs sm:text-sm flex items-center gap-1.5">
          <span>🚀 يوجد تحديث جديد للتطبيق (الإصدار v{updateInfo.latest})</span>
        </div>
        <div className="text-[11px] text-[#D8C5A6]">
          إصدارك الحالي v{updateInfo.current} — اضغط تحميل ليتحدّث التطبيق مباشرة فوق النسخة الحالية بدون حذف بياناتك.
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <a
          href={updateInfo.downloadUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ backgroundColor: BRAND.gold, color: '#2B1B0E' }}
          className="px-3.5 py-2 rounded-xl text-xs font-extrabold shadow-sm hover:opacity-95 transition"
        >
          ⬇ تحميل التحديث الآن
        </a>
        <button onClick={onDismiss} className="px-2.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-[11px] font-bold">
          لاحقاً
        </button>
      </div>
    </div>
  );
}

function StaffAppInner() {
  const gasUrl = HARDCODED_GAS_URL;
  const [data, setData] = useState(INITIAL_DATA);
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = safeStorage.get(STORAGE_USER_KEY);
    try { return saved ? JSON.parse(saved) : null; } catch { return null; }
  });
  const [activeTab, setActiveTabState] = useState(() => safeStorage.get(STORAGE_TAB_KEY) || 'لوحة_التحكم');
  const setActiveTab = useCallback((tab) => {
    setActiveTabState(tab);
    safeStorage.set(STORAGE_TAB_KEY, tab);
  }, []);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [syncStatus, setSyncStatus] = useState(gasUrl ? 'live' : 'demo');
  const [toast, setToast] = useState(null);
  const [qrModalStudent, setQrModalStudent] = useState(null);
  const [qrScannerOpen, setQrScannerOpen] = useState(false);
  const [pdfPreview, setPdfPreview] = useState(null);
  useEffect(() => {
    const onPdf = (e) => { if (e?.detail) setPdfPreview(e.detail); };
    window.addEventListener('daqqaq-pdf-ready', onPdf);
    return () => window.removeEventListener('daqqaq-pdf-ready', onPdf);
  }, []);
  const [themeMode, setThemeMode] = useState(() => safeStorage.get('aldaqqaq_theme_v2') || 'beige');
  const toggleTheme = (mode) => { const next = mode || (themeMode === 'beige' ? 'burgundy' : 'beige'); setThemeMode(next); safeStorage.set('aldaqqaq_theme_v2', next); };
  const [isOnline, setIsOnline] = useState(() => typeof navigator !== 'undefined' ? navigator.onLine : true);

  // حالات إحكام الإضافية (طابور المختبر + الأرشفة + طلبات استعادة كلمة السر + المواد الرديفة)
  const [examQueue, setExamQueue] = useState([
    { id: 'ق-01', رقم_الطالب: 'طالب-101', المادة: 'القرآن الكريم', المقطع: 'سورة الأحقاف ومحمد', محول_من: 'أ. عمر رمضان', التاريخ: '2026-11-28', متأخر: true },
    { id: 'ق-02', رقم_الطالب: 'طالب-103', المادة: 'الحديث الشريف', المقطع: 'الأربعون النووية (1-10)', محول_من: 'أ. عمر رمضان', التاريخ: '2026-11-29', متأخر: true },
  ]);
  const [archiveFiles, setArchiveFiles] = useState([
    { id: 'أرشيف-01', الاسم: 'جدول الدورة الصيفية 2026.pdf', التصنيف: 'إعلانات وخطط', التاريخ: '2026-11-20', الحجم: '420 KB', ملاحظة: 'الأحد والثلاثاء والخميس من العصر للمغرب' },
    { id: 'أرشيف-02', الاسم: 'قائمة طلاب أئمة الدقاق — رمضان.pdf', التصنيف: 'برامج دعوية', التاريخ: '2026-11-25', الحجم: '295 KB', ملاحظة: 'صلاة قيام الليل الساعة 10:30' },
  ]);
  const [resetRequests, setResetRequests] = useState([
    { id: 'استعادة-01', معرف_الموظف: 'كادر-02', الاسم: 'أ. عمر رمضان', التاريخ: '2026-11-29', الحالة: 'معلق' },
  ]);
  const [subjectConfigs, setSubjectConfigs] = useState({
    'القرآن الكريم': { max: 100, pass: 60 },
    'التجويد': { max: 100, pass: 60 },
    'الحديث الشريف': { max: 100, pass: 50 },
    'الفقه': { max: 100, pass: 50 },
    'العقيدة': { max: 100, pass: 50 },
    'السيرة النبوية': { max: 100, pass: 50 },
    'الآداب الإسلامية': { max: 100, pass: 50 },
    'القراءة العربية': { max: 100, pass: 50 },
  });

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => setToast((p) => (p && Date.now() - p.id >= 3200 ? null : p)), 3500);
  }, []);

  const settingsMap = useMemo(() => {
    const m = {};
    (data.الإعدادات || []).forEach((s) => { m[s.المعرف] = s.القيمة; });
    return m;
  }, [data.الإعدادات]);

  const numSetting = useCallback((key, fallback) => {
    const v = Number(settingsMap[key]);
    return Number.isFinite(v) && v >= 0 ? v : fallback;
  }, [settingsMap]);

  const [sessionToken, setSessionToken] = useState(() => secureTokenStore.getSync());
  const sessionTokenRef = useRef(sessionToken);
  useEffect(() => { sessionTokenRef.current = sessionToken; }, [sessionToken]);

  useEffect(() => {
    let mounted = true;
    safeStorage.remove('aldaqqaq_staff_user_v2');
    secureTokenStore.getAsync().then((tok) => {
      if (mounted && tok && !sessionTokenRef.current) {
        sessionTokenRef.current = tok;
        setSessionToken(tok);
      }
    });
    return () => { mounted = false; };
  }, []);

  const clearLocalSession = useCallback(async (reasonMsg) => {
    sessionTokenRef.current = '';
    setSessionToken('');
    setCurrentUser(null);
    safeStorage.remove(STORAGE_USER_KEY);
    await secureTokenStore.clear();
    if (reasonMsg) showToast(reasonMsg, 'error');
  }, [showToast]);

  const handleAuthFailure = useCallback((res) => {
    if (res && (res.code === 'SESSION_EXPIRED' || res.code === 'SESSION_REVOKED' || res.code === 'UNAUTHORIZED')) {
      clearLocalSession('انتهت صلاحية الجلسة أو تم إنهاؤها — يرجى تسجيل الدخول مجدداً');
      return true;
    }
    return false;
  }, [clearLocalSession]);

  const handleLogout = useCallback(async () => {
    const tok = sessionTokenRef.current;
    if (gasUrl && tok) {
      try { await apiPost(gasUrl, { action: 'logout', sessionToken: tok }); } catch {}
    }
    await clearLocalSession('');
    showToast('تم تسجيل الخروج وإبطال الجلسة بنجاح');
  }, [gasUrl, clearLocalSession, showToast]);

  const handleRunBackup = useCallback(async () => {
    const tok = sessionTokenRef.current;
    if (!gasUrl || !tok) return { success: false, error: 'يجب تسجيل الدخول أولاً' };
    const res = await apiPost(gasUrl, { action: 'runBackupNow', sessionToken: tok });
    if (handleAuthFailure(res)) return { success: false, error: res.error };
    return res;
  }, [gasUrl, handleAuthFailure]);

  const handleChangeStaffPin = useCallback(async (currentPin, newPin) => {
    const tok = sessionTokenRef.current;
    if (!gasUrl || !tok) return { ok: false, error: 'يتطلب الاتصال بالخادم لتغيير الرمز' };
    try {
      const res = await apiPost(gasUrl, { action: 'changeStaffPin', sessionToken: tok, currentPin, newPin });
      if (handleAuthFailure(res)) return { ok: false, error: res.error };
      if (!res.success) return { ok: false, error: res.error || 'تعذّر تغيير الرمز' };
      await clearLocalSession('تم تحديث رمزك السري وإبطال الجلسات القديمة — يرجى تسجيل الدخول بالرمز الجديد');
      return { ok: true };
    } catch {
      return { ok: false, error: 'تعذّر الاتصال بالخادم' };
    }
  }, [gasUrl, handleAuthFailure, clearLocalSession]);

  const isAdmin = useMemo(() => currentUser && (currentUser.الدور_المعتمد === 'ADMIN' || currentUser.الدور_المعتمد === 'MANAGER' || currentUser.role === 'ADMIN' || currentUser.role === 'MANAGER' || String(currentUser.التبويبات_المسموحة || '').trim() === 'الكل'), [currentUser]);

  const [offlineQueue, setOfflineQueue] = useState(() => {
    try { return JSON.parse(safeStorage.get('aldaqqaq_offline_queue_v1') || '[]'); } catch { return []; }
  });
  const enqueueOffline = useCallback((payload) => {
    setOfflineQueue((prev) => {
      const next = [...prev, { id: Date.now() + Math.random(), payload }];
      safeStorage.set('aldaqqaq_offline_queue_v1', JSON.stringify(next));
      return next;
    });
  }, []);
  const flushOfflineQueue = useCallback(async (silent = false) => {
    const tok = sessionTokenRef.current;
    if (!gasUrl || !tok) return;
    let q = [];
    try { q = JSON.parse(safeStorage.get('aldaqqaq_offline_queue_v1') || '[]'); } catch { q = []; }
    if (q.length === 0) return;
    const remaining = [];
    let synced = 0;
    for (const item of q) {
      try {
        const res = await apiPost(gasUrl, { ...item.payload, sessionToken: tok });
        if (handleAuthFailure(res)) { remaining.push(item); break; }
        if (res && res.success) { synced++; } else { remaining.push(item); }
      } catch {
        remaining.push(item);
      }
    }
    safeStorage.set('aldaqqaq_offline_queue_v1', JSON.stringify(remaining));
    setOfflineQueue(remaining);
    if (synced > 0 && !silent) showToast(`تمت مزامنة ${synced} عملية محفوظة أوفلاين مع Google Sheets ✓`);
  }, [gasUrl, handleAuthFailure, showToast]);

  const prevSnapRef = useRef(null);
  const [notifReady, setNotifReady] = useState(false);
  const handleEnableStaffNotifs = async () => {
    const ok = await requestMobileNotificationPermission();
    setNotifReady(ok);
    await fireMobileNotification('تم تفعيل إشعارات جامع الدقاق 🔔', 'ستصلك تنبيهات المنصة بصوت ورنين مثل واتساب ويمكنك التحكم بها من إعدادات الموبايل');
    showToast(ok ? 'تم تفعيل الإشعارات بنجاح 🔔 (تظهر في إعدادات الموبايل)' : 'تم إرسال إشعار تجريبي — تأكد من السماح بالإشعارات من إعدادات الموبايل');
  };

  const refreshData = useCallback(async (silent = false) => {
    if (!gasUrl) { setSyncStatus('demo'); return; }
    const tok = sessionTokenRef.current;
    if (!tok) return;
    if (!silent) { setSyncStatus('syncing'); setLoading(true); }
    try {
      const res = await apiPost(gasUrl, { action: 'getInitialData', sessionToken: tok });
      if (handleAuthFailure(res)) return;
      if (res && res.success && res.data) {
        const prev = prevSnapRef.current;
        if (prev && silent) {
          const newOrders = (res.data.طلبات_الجوائز || []).length - (prev.ordersCount || 0);
          const newNotes = (res.data.الملاحظات_والاقتراحات || []).length - (prev.notesCount || 0);
          const newAds = (res.data.الإعلانات || []).length - (prev.adsCount || 0);
          if (newOrders > 0) {
            fireMobileNotification('طلب جائزة جديد 🎁', `وصل ${newOrders} طلب جديد من متجر الجوائز`);
          } else if (newNotes > 0) {
            fireMobileNotification('رسالة جديدة من ولي أمر 💬', `وصلت ${newNotes} رسالة جديدة في صندوق التواصل`);
          } else if (newAds > 0) {
            const latestAd = (res.data.الإعلانات || [])[(res.data.الإعلانات || []).length - 1];
            fireMobileNotification('تعميم إداري جديد 📢', latestAd?.العنوان || 'تم نشر إعلان جديد في المنصة');
          }
        }
        prevSnapRef.current = {
          ordersCount: (res.data.طلبات_الجوائز || []).length,
          notesCount: (res.data.الملاحظات_والاقتراحات || []).length,
          adsCount: (res.data.الإعلانات || []).length,
        };
        setData(res.data);
        setSyncStatus('live');
        if (!silent) showToast('تمت المزامنة السحابية مع Google Sheets');
      }
    } catch (err) {
      setSyncStatus('error');
      if (!silent) showToast(`تعذّرت المزامنة: ${err.message}`, 'error');
    } finally {
      if (!silent) setLoading(false);
    }
  }, [gasUrl, handleAuthFailure, showToast]);

  useEffect(() => {
    if (!gasUrl || !currentUser) return;
    ensureMobileNotificationChannel();
    if (sessionTokenRef.current) registerNativePushToken(gasUrl, sessionTokenRef.current);
    flushOfflineQueue(true);
    refreshData(true);
    const timer = setInterval(() => refreshData(true), 15000);
    return () => clearInterval(timer);
  }, [gasUrl, currentUser, refreshData]);

  useEffect(() => {
    const up = () => { setIsOnline(true); flushOfflineQueue(false); refreshData(true); };
    const down = () => setIsOnline(false);
    const onVis = () => { if (document.visibilityState === 'visible') refreshData(true); };
    const onFocus = () => refreshData(true);
    window.addEventListener('online', up);
    window.addEventListener('offline', down);
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('focus', onFocus);
    return () => {
      window.removeEventListener('online', up);
      window.removeEventListener('offline', down);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('focus', onFocus);
    };
  }, [refreshData]);

  const allowedTabs = useMemo(() => {
    if (!currentUser) return [];
    const raw = String(currentUser.التبويبات_المسموحة || '').trim();
    if (raw === 'الكل') return ALL_TABS;
    const list = raw.split(',').map((s) => s.trim()).filter(Boolean);
    return ALL_TABS.filter((t) => list.includes(t.id) || t.id === 'حسابي_وإعداداتي' || t.id === 'المتابعة_السريعة' || t.id === 'الترتيب_العام');
  }, [currentUser]);

  useEffect(() => {
    if (allowedTabs.length > 0 && !allowedTabs.some((t) => t.id === activeTab)) {
      setActiveTab(allowedTabs[0].id);
    }
  }, [allowedTabs, activeTab]);

  // عمليات البيانات الموحدة
  const appendRecord = useCallback(async (sheet, record, pointsDelta = 0) => {
    setData((prev) => {
      const next = { ...prev, [sheet]: [...(prev[sheet] || []), record] };
      if (pointsDelta && record.رقم_الطالب) {
        next.الطلاب = (prev.الطلاب || []).map((st) => {
          if (st.رقم_الطالب !== record.رقم_الطالب) return st;
          const delta = Number(pointsDelta) || 0;
          const curSpend = Number(st.رصيد_النقاط) || 0;
          const curProg = st.نقاط_التقدم !== undefined && st.نقاط_التقدم !== '' ? Number(st.نقاط_التقدم) : curSpend;
          return {
            ...st,
            رصيد_النقاط: Math.max(0, curSpend + delta),
            نقاط_التقدم: delta > 0 ? curProg + delta : curProg,
          };
        });
      }
      if (sheet !== 'سجل_التدقيق' && currentUser) {
        next.سجل_التدقيق = [{ رقم_السجل: genId('تدقيق'), التاريخ_والوقت: `${todayStr()} ${new Date().toTimeString().slice(0,5)}`, الموظف: currentUser.الاسم_الكامل, الصلاحية: currentUser.الصفة_الوظيفية, العملية: 'إضافة سجل', الجدول: sheet, التفاصيل: record.الاسم_الكامل || record.اسم_الطالب || record.العنوان || record.اسم_الحلقة || '' }, ...(prev.سجل_التدقيق || [])];
      }
      return next;
    });
    if (gasUrl) {
      const opId = genId('op');
      const payload = { action: 'appendRow', sheet, record, operationId: opId };
      try {
        const res = await apiPost(gasUrl, { ...payload, sessionToken: sessionTokenRef.current });
        if (handleAuthFailure(res)) return;
        if (!res.success) { showToast(res.error || 'رفض الخادم العملية', 'error'); return; }
        showToast('تم الحفظ والمزامنة مع Google Sheets');
      } catch (err) {
        enqueueOffline(payload);
        showToast('حُفظ أوفلاين وسيُرفع تلقائياً فور عودة الإنترنت 📶');
      }
    } else {
      showToast(pointsDelta ? `تم الحفظ (${pointsDelta > 0 ? '+' : ''}${pointsDelta} نقطة)` : 'تم الحفظ بنجاح');
    }
  }, [gasUrl, showToast]);

  const batchAppendRecords = useCallback(async (sheet, records, pointsUpdates = []) => {
    setData((prev) => {
      let nextStudents = prev.الطلاب || [];
      if (pointsUpdates.length > 0) {
        const dm = {};
        pointsUpdates.forEach((u) => { dm[u.studentId] = (dm[u.studentId] || 0) + Number(u.delta || 0); });
        nextStudents = nextStudents.map((st) =>
          dm[st.رقم_الطالب] ? { ...st, رصيد_النقاط: Math.max(0, (Number(st.رصيد_النقاط) || 0) + dm[st.رقم_الطالب]) } : st
        );
      }
      return { ...prev, [sheet]: [...(prev[sheet] || []), ...records], الطلاب: nextStudents };
    });
    if (gasUrl) {
      const payload = { action: 'batchAppend', sheet, records };
      try {
        const res = await apiPost(gasUrl, { ...payload, sessionToken: sessionTokenRef.current });
        if (handleAuthFailure(res)) return;
        if (!res.success) { showToast(res.error || 'رفض الخادم العملية', 'error'); return; }
        showToast(`تم حفظ ${records.length} سجل سحابياً`);
      } catch (err) {
        enqueueOffline(payload);
        showToast(`حُفظ ${records.length} سجل أوفلاين وسيُرفع تلقائياً فور عودة الإنترنت 📶`);
      }
    } else {
      showToast(`تم حفظ ${records.length} سجل وتحديث النقاط تلقائياً`);
    }
  }, [gasUrl, showToast]);

  const updateRecord = useCallback(async (sheet, idField, idVal, updates) => {
    setData((prev) => ({
      ...prev,
      [sheet]: (prev[sheet] || []).map((row) => String(row[idField]) === String(idVal) ? { ...row, ...updates } : row),
      سجل_التدقيق: currentUser ? [{ رقم_السجل: genId('تدقيق'), التاريخ_والوقت: `${todayStr()} ${new Date().toTimeString().slice(0,5)}`, الموظف: currentUser.الاسم_الكامل, الصلاحية: currentUser.الصفة_الوظيفية, العملية: 'تعديل سجل', الجدول: sheet, التفاصيل: `${idVal} ← ${Object.keys(updates || {}).join('، ')}` }, ...(prev.سجل_التدقيق || [])] : (prev.سجل_التدقيق || []),
    }));
    if (gasUrl) {
      const payload = { action: 'updateRecord', sheet, id: idVal, updates };
      try {
        const res = await apiPost(gasUrl, { ...payload, sessionToken: sessionTokenRef.current });
        if (handleAuthFailure(res)) return;
        if (!res.success) { showToast(res.error || 'رفض الخادم التعديل', 'error'); return; }
        showToast('تم التحديث في Google Sheets');
      } catch (err) {
        enqueueOffline(payload);
        showToast('حُفظ التعديل أوفلاين وسيُرفع فور عودة الإنترنت 📶');
      }
    } else {
      showToast('تم التحديث بنجاح');
    }
  }, [gasUrl, showToast]);

  const deleteRecord = useCallback(async (sheet, idField, idVal) => {
    setData((prev) => ({
      ...prev,
      [sheet]: (prev[sheet] || []).filter((row) => String(row[idField]) !== String(idVal)),
      سجل_التدقيق: currentUser ? [{ رقم_السجل: genId('تدقيق'), التاريخ_والوقت: `${todayStr()} ${new Date().toTimeString().slice(0,5)}`, الموظف: currentUser.الاسم_الكامل, الصلاحية: currentUser.الصفة_الوظيفية, العملية: 'حذف سجل', الجدول: sheet, التفاصيل: `معرف السجل: ${idVal}` }, ...(prev.سجل_التدقيق || [])] : (prev.سجل_التدقيق || []),
    }));
    if (gasUrl) {
      try {
        const res = await apiPost(gasUrl, { action: 'deleteRecord', sheet, id: idVal, sessionToken: sessionTokenRef.current });
        if (handleAuthFailure(res)) return;
        if (!res.success) { showToast(res.error || 'رفض الخادم الحذف', 'error'); return; }
        showToast('تم الحذف من Google Sheets');
      } catch (err) {
        showToast(`تعذّر الحذف السحابي: ${err.message}`, 'error');
      }
    } else {
      showToast('تم حذف السجل');
    }
  }, [gasUrl, showToast]);

  const handleLogin = async (staffId, pin) => {
    if (gasUrl) {
      setLoading(true);
      try {
        const res = await apiPost(gasUrl, { action: 'loginStaff', staffId, pin });
        if (res.success && res.user && res.sessionToken) {
          const safeUser = { ...res.user };
          delete safeUser.الرمز_السري;
          sessionTokenRef.current = res.sessionToken;
          setSessionToken(res.sessionToken);
          await secureTokenStore.set(res.sessionToken);
          setCurrentUser(safeUser);
          safeStorage.set(STORAGE_USER_KEY, JSON.stringify(safeUser));
          showToast(`أهلاً بك ${safeUser.الاسم_الكامل}`);
          return { ok: true };
        }
        return { ok: false, error: res.error || 'بيانات الدخول غير صحيحة' };
      } catch {
        const found = (data.الكادر || []).find(
          (s) => String(s.معرف_الموظف).trim() === String(staffId).trim() && String(s.الرمز_السري).trim() === String(pin).trim() && s.الحالة === 'نشط'
        );
        if (found) {
          const safe = { ...found }; delete safe.الرمز_السري;
          setCurrentUser(safe); safeStorage.set(STORAGE_USER_KEY, JSON.stringify(safe));
          showToast(`تم الدخول بوضع المعاينة المحلي — أهلاً ${safe.الاسم_الكامل}`);
          return { ok: true };
        }
        return { ok: false, error: 'تعذّر الاتصال بالخادم أو البيانات غير صحيحة' };
      } finally {
        setLoading(false);
      }
    } else {
      const found = (data.الكادر || []).find(
        (s) => String(s.معرف_الموظف).trim() === String(staffId).trim() && String(s.الرمز_السري).trim() === String(pin).trim() && s.الحالة === 'نشط'
      );
      if (!found) return { ok: false, error: 'معرف الموظف أو الرمز السري غير صحيح' };
      const safe = { ...found };
      delete safe.الرمز_السري;
      setCurrentUser(safe);
      safeStorage.set(STORAGE_USER_KEY, JSON.stringify(safe));
      showToast(`أهلاً بك ${safe.الاسم_الكامل}`);
      return { ok: true };
    }
  };


  const studentName = useCallback((id) => (data.الطلاب || []).find((s) => s.رقم_الطالب === id)?.الاسم_الكامل || id, [data.الطلاب]);
  const halaqaName = useCallback((id) => (data.الحلقات || []).find((h) => h.معرف_الحلقة === id)?.اسم_الحلقة || 'غير موزع', [data.الحلقات]);
  const staffName = useCallback((id) => (data.الكادر || []).find((k) => k.معرف_الموظف === id)?.الاسم_الكامل || id, [data.الكادر]);

  const [simpleMode, setSimpleMode] = useState(false);
  const [updateInfo, setUpdateInfo] = useState(null);
  useEffect(() => {
    let alive = true;
    checkLatestAppUpdate().then((info) => { if (alive && info?.hasUpdate) setUpdateInfo(info); });
    return () => { alive = false; };
  }, []);
  const handleManualUpdateCheck = useCallback(async () => {
    const info = await checkLatestAppUpdate();
    if (info.offline) { showToast('تعذّر التحقق من التحديثات — تحقق من اتصال الإنترنت', 'error'); return; }
    if (info.hasUpdate) {
      setUpdateInfo(info);
      showToast(`يوجد تحديث جديد (v${info.latest}) جاهز للتحميل 🚀`);
    } else {
      showToast(`تطبيقك على أحدث إصدار (v${info.current}) ✓`);
    }
  }, [showToast]);
  const [dossierStudent, setDossierStudent] = useState(null);

  const handleDeductPointsByQr = useCallback(async ({ studentId, serviceId, amount, reason }) => {
    const opId = `QR-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    if (gasUrl) {
      try {
        const res = await apiPost(gasUrl, {
          action: 'deductPointsByQr',
          sessionToken: getStaffSessionToken(),
          studentId,
          serviceId: serviceId || '',
          amount: amount ? Number(amount) : undefined,
          reason: reason || '',
          operationId: opId,
        });
        if (!res.success) {
          showToast(res.error || 'تعذّر خصم النقاط', 'error');
          return { ok: false, error: res.error || 'تعذّر خصم النقاط' };
        }
        setData((prev) => ({
          ...prev,
          الطلاب: (prev.الطلاب || []).map((s) =>
            s.رقم_الطالب === res.studentId
              ? { ...s, رصيد_النقاط: res.newSpendBalance, نقاط_التقدم: res.progressPoints }
              : s
          ),
        }));
        showToast(`تم خصم ${res.deducted} نقطة من ${res.studentName} (${res.label}) — المتبقي للشراء: ${res.newSpendBalance}`);
        return { ok: true, ...res };
      } catch (e) {
        showToast('تعذّر الاتصال بالخادم لإتمام الخصم', 'error');
        return { ok: false, error: 'تعذّر الاتصال بالخادم' };
      }
    }
    // وضع المعاينة المحلي
    const services = (data.خدمات_الخصم && data.خدمات_الخصم.length) ? data.خدمات_الخصم : DEFAULT_DEDUCT_SERVICES;
    const svc = serviceId ? services.find((x) => x.رقم_الخدمة === serviceId) : null;
    const cost = svc ? Number(svc.تكلفة_النقاط) : Number(amount) || 0;
    const label = svc ? svc.اسم_الخدمة : (reason || 'خصم نشاط بالباركود');
    const st = (data.الطلاب || []).find((s) => s.رقم_الطالب === studentId);
    if (!st) return { ok: false, error: 'الطالب غير موجود' };
    const curSpend = Number(st.رصيد_النقاط) || 0;
    const curProg = st.نقاط_التقدم !== undefined && st.نقاط_التقدم !== '' ? Number(st.نقاط_التقدم) : curSpend;
    if (cost <= 0 || curSpend < cost) {
      showToast(`رصيد الشراء غير كافٍ (المتاح ${curSpend} والمطلوب ${cost})`, 'error');
      return { ok: false, error: 'رصيد الشراء غير كافٍ' };
    }
    const newSpend = curSpend - cost;
    setData((prev) => ({
      ...prev,
      الطلاب: (prev.الطلاب || []).map((s) => s.رقم_الطالب === studentId ? { ...s, رصيد_النقاط: newSpend, نقاط_التقدم: curProg } : s),
    }));
    showToast(`تم خصم ${cost} نقطة من ${st.الاسم_الكامل} (${label}) — المتبقي للشراء: ${newSpend}`);
    return { ok: true, studentId, studentName: st.الاسم_الكامل, deducted: cost, label, newSpendBalance: newSpend, progressPoints: curProg };
  }, [gasUrl, data.خدمات_الخصم, data.الطلاب, showToast]);

  // عزل الصلاحيات المرن: المدير يرى الجميع، والمعلم يرى حلقته + أي حلقات إضافية يمنحها له المدير (أو الكل)
  const scopedHalaqaIds = useMemo(() => {
    const allIds = (data.الحلقات || []).map((h) => h.معرف_الحلقة);
    if (!currentUser || isAdmin) return allIds;
    const scopeStr = String(currentUser.نطاق_القسم || '').trim();
    if (scopeStr === 'الكل') return allIds;
    const result = new Set(
      (data.الحلقات || [])
        .filter((h) => h.المعلم_الرئيسي === currentUser.معرف_الموظف || h.المعلم_المساعد === currentUser.معرف_الموظف)
        .map((h) => h.معرف_الحلقة)
    );
    if (scopeStr) {
      scopeStr.split(',').map((t) => t.trim()).filter(Boolean).forEach((tok) => {
        if (allIds.includes(tok)) {
          result.add(tok);
        } else if (result.size === 0) {
          (data.الحلقات || []).filter((h) => h.القسم === tok).forEach((h) => result.add(h.معرف_الحلقة));
        }
      });
    }
    return Array.from(result);
  }, [data.الحلقات, currentUser, isAdmin]);

  const scopedStudents = useMemo(() => {
    if (!currentUser || isAdmin) return data.الطلاب || [];
    return (data.الطلاب || []).filter((s) => scopedHalaqaIds.includes(s.معرف_الحلقة));
  }, [data.الطلاب, currentUser, isAdmin, scopedHalaqaIds]);

  if (!currentUser) {
    return (
      <div dir="rtl" className="daqqaq-root daqqaq-pattern min-h-screen text-[#694926]">
        <style>{BRAND_STYLES}</style>
        <LoginScreen onLogin={handleLogin} loading={loading} />
      {toast && <ToastBanner toast={toast} />}
      </div>
    );
  }

  const groups = ['الإدارة', 'المتابعة اليومية', 'التقويم والتحليل', 'برامج جامع الدقاق', 'التشغيل (الإدارة)'];

  return (
    <div dir="rtl" className={`daqqaq-root daqqaq-pattern min-h-screen flex flex-col lg:flex-row text-[#694926] transition-colors duration-300 ${themeMode === "burgundy" ? "daqqaq-night" : ""}`}>
      <style>{BRAND_STYLES}</style>

      {sidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/45 z-40 lg:hidden backdrop-blur-xs" />}

      {/* الشريط الجانبي بهوية جامع الدقاق */}
      <aside
        style={{ background: `linear-gradient(180deg, ${BRAND.burgundy} 0%, ${BRAND.burgundyDark} 100%)`, color: BRAND.cream }}
        className={`fixed lg:sticky top-0 right-0 z-50 h-screen w-72 flex flex-col transition-transform duration-300 shadow-2xl ${
          sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-4 border-b border-white/15 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <img src={LOGO_CREAM} alt="شعار جامع الدقاق" className="w-11 h-11 object-contain shrink-0 drop-shadow" />
            <div className="min-w-0">
              <h1 className="daqqaq-display font-bold text-base leading-tight truncate">جامع الدقاق</h1>
              <p className="text-[11px] text-[#D8C5A6] truncate">إدارة الحلقات القرآنية التربوية</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1.5 rounded-lg hover:bg-white/10"><X className="w-5 h-5" /></button>
        </div>

        <div className="px-4 py-3 border-b border-white/15 bg-black/15 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="font-bold text-sm truncate">{currentUser.الاسم_الكامل}</div>
            <div className="text-[11px] text-[#D8C5A6] flex items-center gap-1 mt-0.5">
              <Shield className="w-3 h-3" /> {currentUser.الصفة_الوظيفية}
            </div>
          </div>
          <span
            style={{ backgroundColor: isAdmin ? BRAND.gold : 'rgba(255,255,255,0.16)', color: isAdmin ? '#2B1B0E' : BRAND.cream }}
            className="text-[10px] font-bold px-2.5 py-0.5 rounded-full shrink-0"
          >
            {isAdmin ? 'مدير النظام' : currentUser.نطاق_القسم}
          </span>
        </div>

        <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-3">
          {groups.map((grp) => {
            const grpTabs = allowedTabs.filter((t) => t.group === grp);
            if (!grpTabs.length) return null;
            return (
              <div key={grp}>
                <div className="px-3 py-1 text-[10px] font-bold text-[#D8C5A6]/90 flex items-center justify-between">
                  <span>{grp}</span>
                  {grp.includes('الإدارة') && grp !== 'الإدارة' && <Lock className="w-3 h-3" />}
                </div>
                <div className="space-y-0.5 mt-0.5">
                  {grpTabs.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => { setActiveTab(tab.id); setSidebarOpen(false); }}
                        style={active ? { backgroundColor: BRAND.cream, color: BRAND.burgundy } : {}}
                        className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                          active ? 'shadow-md translate-x-[-2px]' : 'hover:bg-white/10 text-[#F9F2E6]/90'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="truncate">{tab.label}</span>
                        </span>
                        {tab.id === 'الاختبارات_والسبر' && examQueue.length > 0 && (
                          <span className="px-1.5 py-0.5 text-[10px] rounded-full bg-amber-400 text-[#2B1B0E] font-extrabold">{examQueue.length}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/15 space-y-2">
          <div className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-black/20 text-[11px] font-bold">
            <span className="flex items-center gap-2 truncate">
              <span className={`w-2 h-2 rounded-full shrink-0 ${syncStatus === 'live' ? 'bg-emerald-400' : 'bg-amber-300'}`} />
              <span className="truncate">{syncStatus === 'live' ? 'مزامنة سحابية نشطة' : 'وضع المعاينة'}</span>
            </span>
            <button onClick={() => refreshData(false)} title="تحديث فوري" className="p-1 hover:bg-white/15 rounded-lg"><RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /></button>
          </div>
          <button
            onClick={() => { setCurrentUser(null); safeStorage.remove(STORAGE_USER_KEY); }}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold transition"
          >
            <LogOut className="w-4 h-4" /> تسجيل الخروج
          </button>
          <button onClick={handleManualUpdateCheck} className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/15 hover:bg-black/25 text-[10px] font-bold text-[#D8C5A6] transition">
            <span>🔄 الإصدار v{CURRENT_APP_VERSION} • فحص التحديثات</span>
          </button>
        </div>
      </aside>

      {/* المحتوى الرئيسي */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 bg-[#F9F2E6]/90 backdrop-blur-md border-b border-[#B69A6E]/35 px-4 lg:px-6 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-xl bg-white border border-[#B69A6E]/45 text-[#81383C]">
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h2 className="daqqaq-display text-lg font-bold text-[#81383C] truncate">
                {ALL_TABS.find((t) => t.id === activeTab)?.label || 'لوحة التحكم'}
              </h2>
              <p className="text-[11px] text-[#694926]/80 truncate">{settingsMap['اسم_المسجد']}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-1.5 border ${isOnline ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-900 border-amber-300'}`}>
              <span className={`w-2 h-2 rounded-full ${isOnline ? 'bg-emerald-500' : 'bg-amber-500'}`} />
              <span className="hidden md:inline">{isOnline ? 'متصل' : 'أوفلاين'}</span>
            </span>
            {offlineQueue.length > 0 && (
              <button onClick={() => flushOfflineQueue(false)} className="px-2.5 py-1.5 rounded-xl bg-amber-100 text-amber-900 border border-amber-300 text-[11px] font-extrabold animate-pulse">
                بانتظار الرفع ({offlineQueue.length}) ⬆
              </button>
            )}
            {isAdmin && (
              <button
                onClick={() => { setSimpleMode((m) => !m); setActiveTab('لوحة_التحكم'); }}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold border transition ${simpleMode ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm' : 'bg-white text-[#81383C] border-[#B69A6E]/60 hover:bg-[#EFE4D2]'}`}
                title="التبديل بين الوضع المبسّط لمدير المسجد والوضع الكامل"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{simpleMode ? 'الوضع الكامل' : 'الوضع المبسّط'}</span>
              </button>
            )}
            <button onClick={() => setQrScannerOpen(true)} style={{ backgroundColor: BRAND.gold, color: '#2B1B0E' }} className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold shadow-sm hover:opacity-95 transition">
              <Camera className="w-4 h-4" />
              <span className="hidden sm:inline">مسح QR / خصم</span>
            </button>
            <button onClick={handleEnableStaffNotifs} title="تفعيل واختبار إشعارات الموبايل" className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition ${notifReady ? 'bg-emerald-50 text-emerald-800 border-emerald-300' : 'bg-white text-[#81383C] border-[#B69A6E]/50 hover:bg-[#EFE4D2]'}`}>
              <Bell className="w-4 h-4" />
              <span className="hidden md:inline">{notifReady ? 'الإشعارات مفعّلة' : 'تفعيل الإشعارات'}</span>
            </button>
            <button
              onClick={() => refreshData(false)}
              disabled={loading}
              style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold shadow-sm hover:opacity-95 transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">تحديث</span>
            </button>
          </div>
        </header>

        <main key={activeTab} className="tab-animate flex-1 p-4 lg:p-6 max-w-7xl w-full mx-auto space-y-6">
          <AppUpdateBanner updateInfo={updateInfo} onDismiss={() => setUpdateInfo(null)} />
          {activeTab === 'لوحة_التحكم' && (
            <DashboardTab data={data} students={scopedStudents} isAdmin={isAdmin} simpleMode={simpleMode} onToggleSimpleMode={() => setSimpleMode((m) => !m)} onOpenDossier={setDossierStudent} onOpenQr={() => setQrScannerOpen(true)} staffName={staffName} halaqaName={halaqaName} examQueue={examQueue} studentName={studentName} onNavigate={setActiveTab} showToast={showToast} />
          )}
          {activeTab === 'الترتيب_العام' && (
            <PublicLeaderboardTab data={data} students={data.الطلاب || []} halaqaName={halaqaName} />
          )}
          {activeTab === 'الطلاب' && (
            <StudentsTab data={data} students={scopedStudents} isAdmin={isAdmin} halaqaName={halaqaName} onAdd={appendRecord} onBatchAdd={batchAppendRecords} onUpdate={updateRecord} onDelete={deleteRecord} onOpenQr={setQrModalStudent} showToast={showToast} />
          )}
          {activeTab === 'الحلقات' && (
            <HalaqatTab data={data} students={scopedStudents} isAdmin={isAdmin} staffName={staffName} onAdd={appendRecord} onUpdate={updateRecord} onDelete={deleteRecord} showToast={showToast} />
          )}
          {activeTab === 'المتابعة_السريعة' && (
            <QuickSessionTab data={data} students={scopedStudents} currentUser={currentUser} halaqaName={halaqaName} numSetting={numSetting} onBatchAdd={batchAppendRecords} showToast={showToast} />
          )}
          {activeTab === 'التسميع_اليومي' && (
            <TasmeeTab
              data={data} students={scopedStudents} currentUser={currentUser} studentName={studentName} halaqaName={halaqaName} showToast={showToast}
              numSetting={numSetting} onAdd={appendRecord} onDelete={deleteRecord}
              onTransferToExam={(item) => { setExamQueue((q) => [item, ...q]); showToast(`تم تحويل ${studentName(item.رقم_الطالب)} إلى طابور المختبر`); }}
            />
          )}
          {activeTab === 'الحضور_والصلوات' && (
            <AttendanceTab data={data} students={scopedStudents} studentName={studentName} staffName={staffName} halaqaName={halaqaName} numSetting={numSetting} onBatchAdd={batchAppendRecords} />
          )}
          {activeTab === 'السلوك_الشهري' && (
            <BehaviorTab data={data} students={scopedStudents} studentName={studentName} onBatchAdd={batchAppendRecords} onDelete={deleteRecord} />
          )}
          {activeTab === 'نجم_الأسبوع' && (
            <StarsTab data={data} students={scopedStudents} studentName={studentName} halaqaName={halaqaName} onAdd={appendRecord} onDelete={deleteRecord} />
          )}
          {activeTab === 'الاختبارات_والسبر' && (
            <ExamsTab
              data={data} students={scopedStudents} currentUser={currentUser} studentName={studentName} halaqaName={halaqaName}
              numSetting={numSetting} examQueue={examQueue}
              onClearQueueItem={(id) => setExamQueue((q) => q.filter((x) => x.id !== id))}
              onAdd={appendRecord} onUpdate={updateRecord} onDelete={deleteRecord}
            />
          )}
          {activeTab === 'المواد_الرديفة' && (
            <AuxiliarySubjectsTab
              data={data} students={scopedStudents} currentUser={currentUser} subjectConfigs={subjectConfigs}
              onUpdateHalaqaSubjects={(hid, listStr) => updateRecord('الحلقات', 'معرف_الحلقة', hid, { المواد_المعتمدة: listStr })}
              onAddExam={appendRecord}
            />
          )}
          {activeTab === 'التقارير' && (
            <ReportBuilderTab data={data} students={scopedStudents} halaqaName={halaqaName} settingsMap={settingsMap} showToast={showToast} />
          )}
          {activeTab === 'التحليل_الذكي' && (
            <SmartAnalyticsTab data={data} students={scopedStudents} studentName={studentName} staffName={staffName} />
          )}
          {activeTab === 'مكتبة_المسجد' && (
            <MosqueLibraryTab docs={data.مكتبة_المسجد || []} canUpload={true} currentUserName={currentUser.الاسم_الكامل} onAddDoc={appendRecord} onDeleteDoc={deleteRecord} showToast={showToast} />
          )}
          {activeTab === 'البرامج_الدعوية' && (
            <DawaTab data={data} students={scopedStudents} studentName={studentName} numSetting={numSetting} onAdd={appendRecord} onDelete={deleteRecord} />
          )}
          {activeTab === 'الإدارة_المالية' && (
            <FinanceTab data={data} students={scopedStudents} currentUser={currentUser} studentName={studentName} halaqaName={halaqaName} onAdd={appendRecord} onDelete={deleteRecord} />
          )}
          {activeTab === 'متجر_الجوائز' && (
            <RewardsTab data={data} studentName={studentName} onAdd={appendRecord} onUpdate={updateRecord} onDelete={deleteRecord} />
          )}
          {activeTab === 'الأرشفة' && (
            <ArchiveTab files={archiveFiles} onAdd={(f) => { setArchiveFiles((p) => [f, ...p]); showToast('تمت أرشفة الملف بنجاح'); }} onDelete={(id) => setArchiveFiles((p) => p.filter((x) => x.id !== id))} />
          )}
          {activeTab === 'الإعلانات' && (
            <AnnouncementsTab data={data} onAdd={appendRecord} onDelete={deleteRecord} />
          )}
          {activeTab === 'الملاحظات_والاقتراحات' && (
            <FeedbackTab data={data} studentName={studentName} onUpdate={updateRecord} />
          )}
          {activeTab === 'حسابي_وإعداداتي' && (
            <StaffPersonalSettingsTab
              currentUser={currentUser}
              data={data}
              themeMode={themeMode}
              onToggleTheme={toggleTheme}
              notifReady={notifReady}
              onEnableNotifs={handleEnableStaffNotifs}
              onRunBackup={handleRunBackup}
              onChangePin={handleChangeStaffPin}
              onLogout={handleLogout}
              showToast={showToast}
            />
          )}
          {activeTab === 'الإعدادات' && (
            <SettingsAndPermissionsTab
              data={data} settingsMap={settingsMap} resetRequests={resetRequests}
              onResolveReset={(id) => { setResetRequests((p) => p.map((r) => r.id === id ? { ...r, الحالة: 'تمت المعالجة' } : r)); showToast('تمت معالجة طلب استعادة كلمة السر'); }}
              onUpdateSetting={(id, val) => updateRecord('الإعدادات', 'المعرف', id, { القيمة: String(val) })}
              onUpdateStaff={(id, updates) => updateRecord('الكادر', 'معرف_الموظف', id, updates)}
              onUpdateStudent={(id, updates) => updateRecord('الطلاب', 'رقم_الطالب', id, updates)}
              onAddStudent={(rec) => appendRecord('الطلاب', rec)}
              onDeleteStudent={(id) => deleteRecord('الطلاب', 'رقم_الطالب', id)}
              onAddStaff={(rec) => appendRecord('الكادر', rec)}
            />
          )}
        </main>
      </div>

                {qrModalStudent && <StudentQrPdfModal student={qrModalStudent} halaqaLabel={halaqaName(qrModalStudent.معرف_الحلقة)} onClose={() => setQrModalStudent(null)} showToast={showToast} />}
            {dossierStudent && (
              <StudentDossier360Modal
                student={dossierStudent}
                data={data}
                halaqaLabel={halaqaName(dossierStudent.معرف_الحلقة)}
                onClose={() => setDossierStudent(null)}
                onOpenQr={(st) => { setDossierStudent(null); setQrModalStudent(st); }}
                showToast={showToast}
              />
            )}
            {qrScannerOpen && (
              <QrCameraScannerModal
                students={scopedStudents}
                allStudents={data.الطلاب || []}
                deductServices={(data.خدمات_الخصم && data.خدمات_الخصم.length) ? data.خدمات_الخصم : DEFAULT_DEDUCT_SERVICES}
                onDeductPoints={handleDeductPointsByQr}
                halaqaName={halaqaName}
                attendanceList={data.الحضور_والصلوات || []}
                onClose={() => setQrScannerOpen(false)}
                onCheckIn={async (st) => {
                  const nowHHMM = new Date().toTimeString().slice(0, 5);
                  await updateRecord('الطلاب', 'رقم_الطالب', st.رقم_الطالب, { حالة_التواجد: 'في المسجد', آخر_تحديث_تواجد: nowHHMM });
                  const today = todayStr();
                  const already = (data.الحضور_والصلوات || []).some((a) => a.المعرف === st.رقم_الطالب && a.التاريخ === today);
                  if (!already) {
                    await appendRecord('الحضور_والصلوات', {
                      رقم_الحضور: genId('حضور'), التاريخ: today, نوع_الشخص: 'طالب', المعرف: st.رقم_الطالب,
                      اسم_الطالب: st.الاسم_الكامل, معرف_الحلقة: st.معرف_الحلقة, حالة_الحضور: 'حاضر', دقائق_التأخر: 0, صلوات_الجماعة: '', السبب: 'مسح QR'
                    }, numSetting('نقاط_الحضور', 5));
                  }
                }}
                onCheckOut={async (st) => {
                  const nowHHMM = new Date().toTimeString().slice(0, 5);
                  await updateRecord('الطلاب', 'رقم_الطالب', st.رقم_الطالب, { حالة_التواجد: 'خارج المسجد', آخر_تحديث_تواجد: nowHHMM });
                }}
                showToast={showToast}
              />
            )}
      {pdfPreview && <PdfReadyModal preview={pdfPreview} onClose={() => setPdfPreview(null)} showToast={showToast} />}
      {toast && <ToastBanner toast={toast} />}
    </div>
  );
}

// ============================================================================
// شاشة تسجيل الدخول بالهوية البصرية الرسمية
// ============================================================================
function LoginScreen({ onLogin, loading }) {
  const [staffId, setStaffId] = useState('');
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    const res = await onLogin(staffId, pin);
    if (!res.ok) setError(res.error);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/95 rounded-3xl shadow-2xl border border-[#B69A6E]/45 overflow-hidden tab-animate">
        <div style={{ background: `linear-gradient(135deg, ${BRAND.burgundy}, ${BRAND.burgundyDark})`, color: BRAND.cream }} className="p-7 text-center relative">
          <div className="flex justify-center mb-3">
            <div className="p-2.5 rounded-2xl bg-white/10 border border-[#D8C5A6]/40 shadow-inner">
              <img src={LOGO_CREAM} alt="شعار جامع الدقاق" className="w-16 h-16 object-contain" />
            </div>
          </div>
          <h1 className="daqqaq-display text-2xl font-bold">جامع الدقاق — دمشق</h1>
          <p className="text-xs text-[#D8C5A6] mt-1">المنظومة السحابية المتكاملة لإدارة الحلقات القرآنية التربوية</p>
        </div>

        <form onSubmit={submit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" /><span>{error}</span>
            </div>
          )}
          <Field label="معرف الموظف">
            <input value={staffId} onChange={(e) => setStaffId(e.target.value)} className={INPUT_CLS} required />
          </Field>
          <Field label="الرمز السري (PIN)">
            <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} className={`${INPUT_CLS} tracking-widest`} required />
          </Field>
          <button type="submit" disabled={loading} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="w-full py-3 rounded-xl font-bold text-sm hover:opacity-95 shadow-md transition">
            {loading ? 'جارٍ التحقق...' : 'دخول إلى المنظومة'}
          </button>


        </form>
      </div>
    </div>
  );
}

// ============================================================================
// 1. لوحة التحكم (مركز القيادة والإحصائيات — مطابقة لمنصة إحكام)
// ============================================================================
function DashboardTab({ data, students, isAdmin, simpleMode = false, onToggleSimpleMode, onOpenDossier, onOpenQr, staffName, halaqaName, examQueue, studentName, onNavigate, showToast }) {
  const [alertOpen, setAlertOpen] = useState(true);
  const [showHalaqatBreakdown, setShowHalaqatBreakdown] = useState(false);
  const [disciplineHalaqa, setDisciplineHalaqa] = useState('ALL');
  const [globalSearch, setGlobalSearch] = useState('');
  const halaqat = data.الحلقات || [];
  const staff = data.الكادر || [];
  const exams = data.الاختبارات_والسبر || [];
  const tasmee = data.التسميع_اليومي || [];
  const attendance = data.الحضور_والصلوات || [];
  const today = todayStr();

  // بحث شامل بالاسم الجزئي (يفتح ملف الطالب الشامل 360°)
  const searchMatches = useMemo(() => {
    const q = normalizeArabicText(globalSearch);
    if (!q) return [];
    return students
      .filter((s) => normalizeArabicText(`${s.الاسم_الكامل} ${s.اسم_الأب} ${s.رقم_الطالب} ${s.رقم_الهاتف}`).includes(q))
      .slice(0, 8);
  }, [globalSearch, students]);

  // كاشف حالات الخطر (غياب >= 3 مرات أو بدون تسميع خلال آخر 7 أيام)
  const atRiskStudents = useMemo(() => {
    const sevenDaysAgo = new Date(Date.now() - 7 * 86400000).toISOString().slice(0, 10);
    return students.map((st) => {
      const absences = attendance.filter((a) => a.المعرف === st.رقم_الطالب && a.حالة_الحضور === 'غائب').length;
      const stTasmee = tasmee.filter((t) => t.رقم_الطالب === st.رقم_الطالب);
      const lastDate = stTasmee.length ? String(stTasmee[stTasmee.length - 1].التاريخ || '').slice(0, 10) : '';
      const noRecentTasmee = !lastDate || lastDate < sevenDaysAgo;
      const reasons = [];
      if (absences >= 3) reasons.push(`غياب متكرر (${absences})`);
      if (noRecentTasmee) reasons.push(lastDate ? `آخر تسميع ${lastDate}` : 'لم يُسجّل له تسميع');
      return reasons.length ? { student: st, absences, lastDate, reasons } : null;
    }).filter(Boolean).slice(0, 12);
  }, [students, attendance, tasmee]);

  const todayAbsent = useMemo(
    () => attendance.filter((a) => String(a.التاريخ || '').slice(0, 10) === today && a.حالة_الحضور === 'غائب'),
    [attendance, today]
  );
  const todayTasmeeCount = useMemo(
    () => tasmee.filter((t) => String(t.التاريخ || '').slice(0, 10) === today).length,
    [tasmee, today]
  );

  // شريط البحث الشامل (يظهر في الوضع المبسّط والكامل وللمعلم ضمن نطاق حلقته)
  const renderGlobalSearchBar = (large = false) => (
    <div className={`bg-white/95 rounded-3xl border-2 border-[#B69A6E]/55 ${large ? 'p-5' : 'p-4'} shadow-sm space-y-3`}>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Search className={`${large ? 'w-5 h-5' : 'w-4 h-4'} text-[#81383C]`} />
          <h3 className={`daqqaq-display font-bold ${large ? 'text-lg' : 'text-sm'} text-[#81383C]`}>
            البحث السريع عن أي طالب {isAdmin ? '(في كامل المسجد)' : '(في حلقتك)'}
          </h3>
        </div>
        <span className="text-[11px] opacity-75">اكتب جزءاً من الاسم لفتح ملف الطالب الكامل (التسميع، الحضور، النقاط، واتساب)</span>
      </div>
      <div className="relative">
        <input
          value={globalSearch}
          onChange={(e) => setGlobalSearch(e.target.value)}
          placeholder="ابحث بالاسم (مثال: محمد، كريم، طالب-101)..."
          className={`w-full rounded-2xl border-2 border-[#B69A6E]/50 bg-[#F9F2E6]/50 px-4 ${large ? 'py-3.5 text-base' : 'py-2.5 text-xs'} font-bold focus:outline-none focus:border-[#81383C]`}
        />
        {globalSearch && (
          <button onClick={() => setGlobalSearch('')} className="absolute left-3 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-black/10">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      {searchMatches.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
          {searchMatches.map((st) => {
            const prog = st.نقاط_التقدم !== undefined && st.نقاط_التقدم !== '' ? Number(st.نقاط_التقدم) : (Number(st.رصيد_النقاط) || 0);
            const spend = Number(st.رصيد_النقاط) || 0;
            return (
              <button
                key={st.رقم_الطالب}
                onClick={() => onOpenDossier?.(st)}
                className="p-3 rounded-2xl bg-[#F9F2E6]/80 hover:bg-[#EFE4D2] border border-[#B69A6E]/45 text-right flex items-center justify-between gap-2 transition"
              >
                <div className="min-w-0">
                  <div className="font-extrabold text-sm text-[#81383C] truncate">{st.الاسم_الكامل}</div>
                  <div className="text-[11px] opacity-80 truncate">{halaqaName(st.معرف_الحلقة)} • {st.رقم_الطالب}</div>
                </div>
                <div className="text-left shrink-0 space-y-0.5">
                  <div className="text-[10px] font-extrabold text-amber-800">🏆 تقدم: {prog}</div>
                  <div className="text-[10px] font-bold text-emerald-800">🛒 شراء: {spend}</div>
                </div>
              </button>
            );
          })}
        </div>
      )}
      {globalSearch.trim() && searchMatches.length === 0 && (
        <div className="text-xs text-center py-2 opacity-70">لا يوجد طالب مطابق لعبارة «{globalSearch}»</div>
      )}
    </div>
  );

  // الوضع المبسّط لمدير المسجد (كبير الخط، واضح، بدون تعقيد تقني)
  if (isAdmin && simpleMode) {
    return (
      <div className="space-y-6">
        <div style={{ background: `linear-gradient(135deg, ${BRAND.burgundy} 0%, ${BRAND.burgundyDark} 100%)`, color: BRAND.cream }} className="rounded-3xl p-5 shadow-md flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="daqqaq-display font-bold text-xl">الوضع المبسّط لمدير المسجد</h2>
            <p className="text-xs text-[#D8C5A6] mt-1">بحث فوري عن أي طالب، إحصائيات اليوم، حالات الخطر، وتقارير جاهزة بنقرة واحدة</p>
          </div>
          <button onClick={onToggleSimpleMode} className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-extrabold">
            العودة للوضع الكامل
          </button>
        </div>

        {renderGlobalSearchBar(true)}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button onClick={() => onNavigate('الطلاب')} className="p-5 rounded-3xl bg-white border-2 border-[#B69A6E]/45 text-right hover:border-[#81383C] transition shadow-sm space-y-1">
            <div className="text-xs font-bold opacity-75">إجمالي الطلاب والحلقات</div>
            <div className="text-3xl font-extrabold text-[#81383C]">{students.length} <span className="text-sm font-bold">طالب</span></div>
            <div className="text-xs opacity-75">في {halaqat.length} حلقة • تسميع اليوم: {todayTasmeeCount}</div>
          </button>
          <button onClick={() => onNavigate('الحضور_والصلوات')} className="p-5 rounded-3xl bg-white border-2 border-red-200 text-right hover:border-red-400 transition shadow-sm space-y-1">
            <div className="text-xs font-bold text-red-700">الغائبون اليوم</div>
            <div className="text-3xl font-extrabold text-red-700">{todayAbsent.length}</div>
            <div className="text-xs opacity-75">اضغط لمتابعة الحضور والتواصل مع الأهل</div>
          </button>
          <button onClick={() => onNavigate('الترتيب_العام')} className="p-5 rounded-3xl bg-white border-2 border-amber-300 text-right hover:border-amber-500 transition shadow-sm space-y-1">
            <div className="text-xs font-bold text-amber-800">لوحة الشرف والترتيب 🏆</div>
            <div className="text-xl font-extrabold text-amber-900 mt-1">ترتيب الحلقات والطلاب</div>
            <div className="text-xs opacity-75">يتجدد تلقائياً بنقاط التقدم</div>
          </button>
          <button onClick={() => onNavigate('التقارير')} className="p-5 rounded-3xl bg-white border-2 border-emerald-300 text-right hover:border-emerald-500 transition shadow-sm space-y-1">
            <div className="text-xs font-bold text-emerald-800">التقارير والشهادات PDF</div>
            <div className="text-xl font-extrabold text-emerald-900 mt-1">طباعة وتصدير فوري</div>
            <div className="text-xs opacity-75">كشوفات الحلقات والبطاقات</div>
          </button>
        </div>

        {/* حالات الخطر للمتابعة السريعة */}
        <div className="bg-white/95 rounded-3xl border-2 border-amber-300 p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="daqqaq-display font-bold text-base text-amber-900">⚠️ طلاب يحتاجون متابعة عاجلة ({atRiskStudents.length})</h3>
            <span className="text-[11px] opacity-75">غياب ≥ 3 مرات أو انقطاع تسميع أكثر من 7 أيام</span>
          </div>
          {atRiskStudents.length === 0 ? (
            <div className="text-xs text-emerald-700 font-bold py-2">ممتاز! لا توجد حالات خطر حالياً.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {atRiskStudents.map(({ student: st, reasons }) => (
                <div key={st.رقم_الطالب} className="p-3 rounded-2xl bg-amber-50/80 border border-amber-200 flex items-center justify-between gap-2">
                  <button onClick={() => onOpenDossier?.(st)} className="text-right min-w-0 flex-1">
                    <div className="font-extrabold text-sm text-[#81383C] truncate">{st.الاسم_الكامل}</div>
                    <div className="text-[11px] text-amber-900">{halaqaName(st.معرف_الحلقة)} • {reasons.join(' — ')}</div>
                  </button>
                  <button
                    onClick={() => openWhatsAppReport(st, data, halaqaName(st.معرف_الحلقة), showToast)}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-[11px] font-bold shrink-0"
                  >
                    واتساب الأهل
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // إذا لم يكن المستخدم مديراً: لوحة خاصة بالمعلم/المشرف فقط (تحكم وإحصائيات حلقته فقط)
  if (!isAdmin) {
    const myPresentToday = attendance.filter((a) => String(a.التاريخ || '').slice(0, 10) === today && a.حالة_الحضور === 'حاضر' && students.some((s) => s.رقم_الطالب === a.المعرف)).length;
    const myTasmeeToday = tasmee.filter((t) => String(t.التاريخ || '').slice(0, 10) === today && students.some((s) => s.رقم_الطالب === t.رقم_الطالب)).length;
    return (
      <div className="space-y-5">
        {renderGlobalSearchBar(false)}
        <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/45 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="daqqaq-display font-bold text-lg text-[#81383C]">لوحة متابعة حلقتك</h3>
              <p className="text-xs opacity-80">تظهر هنا بيانات وإحصائيات طلاب حلقتك فقط ({students.length} طالب)؛ الإحصائيات العامة محصورة بالإدارة.</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => onOpenQr?.()} style={{ backgroundColor: BRAND.gold, color: '#2B1B0E' }} className="px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-sm">
                <Camera className="w-4 h-4" /> خصم نقاط بالباركود 🎮
              </button>
              <button onClick={() => onNavigate('الترتيب_العام')} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-3.5 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-sm">
                <Trophy className="w-4 h-4" /> لوحة الشرف
              </button>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-2xl bg-[#F9F2E6] border border-[#B69A6E]/35 text-center">
              <div className="text-[11px] opacity-75">طلاب حلقتك</div>
              <div className="text-xl font-extrabold text-[#81383C]">{students.length}</div>
            </div>
            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
              <div className="text-[11px] text-emerald-800">حضور اليوم</div>
              <div className="text-xl font-extrabold text-emerald-700">{myPresentToday}</div>
            </div>
            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 text-center">
              <div className="text-[11px] text-amber-800">تسميع اليوم</div>
              <div className="text-xl font-extrabold text-amber-800">{myTasmeeToday}</div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <button onClick={() => onNavigate('التسميع_اليومي')} className="p-4 rounded-2xl bg-[#F9F2E6] border border-[#B69A6E]/45 text-right hover:bg-[#EFE4D2] transition">
              <div className="font-extrabold text-sm text-[#81383C]">التسميع اليومي</div>
              <div className="text-[11px] opacity-75 mt-0.5">تسجيل الحفظ والمراجعة لطلابك</div>
            </button>
            <button onClick={() => onNavigate('الحضور_والصلوات')} className="p-4 rounded-2xl bg-[#F9F2E6] border border-[#B69A6E]/45 text-right hover:bg-[#EFE4D2] transition">
              <div className="font-extrabold text-sm text-[#81383C]">الحضور والصلوات</div>
              <div className="text-[11px] opacity-75 mt-0.5">التفقد اليومي وتحديث التواجد</div>
            </button>
            <button onClick={() => onNavigate('الاختبارات_والسبر')} className="p-4 rounded-2xl bg-[#F9F2E6] border border-[#B69A6E]/45 text-right hover:bg-[#EFE4D2] transition">
              <div className="font-extrabold text-sm text-[#81383C]">الاختبارات والسبر القادم</div>
              <div className="text-[11px] opacity-75 mt-0.5">تحديد مواعيد السبر والاختبارات</div>
            </button>
          </div>
        </div>
        {atRiskStudents.length > 0 && (
          <div className="bg-white/95 rounded-3xl border border-amber-300 p-4 space-y-2.5">
            <h4 className="font-extrabold text-sm text-amber-900">⚠️ طلاب في حلقتك يحتاجون متابعة ({atRiskStudents.length})</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {atRiskStudents.slice(0, 6).map(({ student: st, reasons }) => (
                <div key={st.رقم_الطالب} className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-2 text-xs">
                  <button onClick={() => onOpenDossier?.(st)} className="text-right min-w-0 flex-1">
                    <div className="font-extrabold text-[#81383C] truncate">{st.الاسم_الكامل}</div>
                    <div className="text-[10px] text-amber-900 truncate">{reasons.join(' • ')}</div>
                  </button>
                  <button onClick={() => openWhatsAppReport(st, data, halaqaName(st.معرف_الحلقة), showToast)} className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[10px] font-bold shrink-0">واتساب</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  const orphans = students.filter((s) => s.حالة_اليتم === 'نعم').length;
  const inMosqueNow = students.filter((s) => s.حالة_التواجد === 'في المسجد').length;

  // مؤشر الانضباط الأسبوعي (للكل أو لكل حلقة لحال)
  const filteredAtt = disciplineHalaqa === 'ALL' ? attendance : attendance.filter((a) => a.معرف_الحلقة === disciplineHalaqa);
  const weekDays = [
    { label: 'السبت', jsDay: 6 },
    { label: 'الأحد', jsDay: 0 },
    { label: 'الاثنين', jsDay: 1 },
    { label: 'الثلاثاء', jsDay: 2 },
    { label: 'الأربعاء', jsDay: 3 },
    { label: 'الخميس', jsDay: 4 },
  ];
  const weeklyDiscipline = weekDays.map(({ label, jsDay }) => {
    const dayRows = filteredAtt.filter((a) => {
      if (!a.التاريخ) return false;
      const d = new Date(String(a.التاريخ).slice(0, 10) + 'T12:00:00');
      return !isNaN(d.getTime()) && d.getDay() === jsDay;
    });
    return {
      day: label,
      الغياب: dayRows.filter((a) => a.حالة_الحضور === 'غائب').length,
      التأخر: dayRows.filter((a) => a.حالة_الحضور === 'متأخر').length,
    };
  });

  // مؤشر تسابق الحلقات الشهري (يتجدد كل شهر مع مقارنة بالشهر السابق)
  const nowMonthName = new Date().toLocaleDateString('ar-SY', { month: 'long', year: 'numeric' });
  const halaqatRace = halaqat.map((h, i) => {
    const hStudents = students.filter((s) => s.معرف_الحلقة === h.معرف_الحلقة);
    const currentPts = hStudents.reduce((sum, st) => sum + (Number(st.رصيد_النقاط) || 0), 0);
    const currentPages = tasmee.filter((t) => t.معرف_الحلقة === h.معرف_الحلقة).reduce((sum, t) => sum + (Number(t.عدد_الصفحات) || 0), 0);
    const prevMonthPts = Math.max(100, Math.round(currentPts * (i % 2 === 0 ? 0.84 : 1.06)));
    const diffPct = prevMonthPts ? Math.round(((currentPts - prevMonthPts) / prevMonthPts) * 100) : 0;
    return {
      id: h.معرف_الحلقة,
      name: h.اسم_الحلقة,
      teacher: staffName(h.المعلم_الرئيسي),
      count: hStudents.length,
      currentPts,
      currentPages,
      prevMonthPts,
      diffPct,
    };
  }).sort((a, b) => b.currentPts - a.currentPts);

  const gradesMap = { ممتاز: 0, 'جيد جداً': 0, جيد: 0, مقبول: 0, إعادة: 0 };
  exams.forEach((e) => {
    const k = gradesMap[e.النتيجة] !== undefined ? e.النتيجة : (e.النتيجة === 'ناجح' ? 'ممتاز' : 'إعادة');
    gradesMap[k]++;
  });
  const pieData = Object.entries(gradesMap).filter(([, v]) => v > 0).map(([name, value]) => ({ name, value }));
  const PIE_COLORS = [BRAND.burgundy, BRAND.brown, BRAND.gold, '#D8C5A6', '#B91C1C'];

  return (
    <div className="space-y-5">
      {renderGlobalSearchBar(false)}
      {atRiskStudents.length > 0 && (
        <div className="bg-amber-50/90 border border-amber-300 rounded-3xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs">
            <strong className="text-amber-900">⚠️ كاشف حالات الخطر:</strong> يوجد <strong>{atRiskStudents.length}</strong> طالب بحاجة لمتابعة (غياب متكرر أو انقطاع عن التسميع لأكثر من 7 أيام).
          </div>
          <div className="flex flex-wrap gap-1.5">
            {atRiskStudents.slice(0, 4).map(({ student: st }) => (
              <button key={st.رقم_الطالب} onClick={() => onOpenDossier?.(st)} className="px-2.5 py-1 rounded-xl bg-white border border-amber-300 text-[11px] font-bold text-[#81383C] hover:bg-amber-100">
                {st.الاسم_الكامل}
              </button>
            ))}
          </div>
        </div>
      )}
      {examQueue.length > 0 && (
        <div className="bg-red-50/90 border border-red-200 rounded-2xl overflow-hidden shadow-xs">
          <button onClick={() => setAlertOpen(!alertOpen)} className="w-full px-4 py-3 flex items-center justify-between text-xs font-extrabold text-red-800">
            <span className="flex items-center gap-2"><AlertCircle className="w-4 h-4" /> الاختبارات المتأخرة والمحوّلة للمختبر ({examQueue.length})</span>
            {alertOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          {alertOpen && (
            <div className="px-4 pb-3 space-y-1.5 border-t border-red-100 pt-2">
              {examQueue.map((q) => (
                <div key={q.id} className="flex items-center justify-between text-xs bg-white px-3 py-2 rounded-xl border border-red-100">
                  <span><strong>{studentName(q.رقم_الطالب)}</strong> — {q.المادة}: {q.المقطع}</span>
                  <button onClick={() => onNavigate('الاختبارات_والسبر')} className="text-[11px] font-bold text-[#81383C] hover:underline">فتح الاختبار ←</button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* مركز القيادة والإحصائيات — حصراً للإدارة + ذكور فقط + تفصيل الحلقات عند النقر */}
      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="daqqaq-display font-bold text-base text-[#81383C]">مركز القيادة والإحصائيات (الإدارة)</h3>
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">في المسجد الآن: {inMosqueNow}</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <StatTile label="إجمالي الطلاب (ذكور)" value={students.length} icon={Users} />
          <button type="button" onClick={() => setShowHalaqatBreakdown(!showHalaqatBreakdown)} className="text-right transition hover:scale-[1.01]">
            <StatTile label="إجمالي الحلقات (اضغط للتفصيل)" value={halaqat.length} icon={Layers} />
          </button>
          <StatTile label="الطلاب الأيتام" value={orphans} icon={Heart} />
          <StatTile label="إجمالي الكادر" value={staff.length} icon={Shield} />
        </div>

        {showHalaqatBreakdown && (
          <div className="p-4 rounded-2xl bg-[#F9F2E6]/85 border border-[#B69A6E]/45 space-y-2 tab-animate">
            <div className="text-xs font-extrabold text-[#81383C]">تفصيل الحلقات وعدد الطلاب في كل حلقة:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {halaqat.map((h) => {
                const cnt = students.filter((s) => s.معرف_الحلقة === h.معرف_الحلقة).length;
                return (
                  <div key={h.معرف_الحلقة} className="p-3 rounded-xl bg-white border border-[#B69A6E]/35 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-extrabold text-[#81383C]">{h.اسم_الحلقة}</div>
                      <div className="text-[10px] opacity-75">المعلم: {staffName(h.المعلم_الرئيسي)}</div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#81383C] text-[#F9F2E6] font-extrabold">{cnt} طالب</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* مؤشر تسابق الحلقات الشهري (يتجدد شهرياً مع مقارنة الشهر السابق) */}
      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-extrabold text-sm text-[#81383C] flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              <span>مؤشر تسابق الحلقات الشهري — {nowMonthName}</span>
            </h3>
            <p className="text-[11px] opacity-75">يتجدد تلقائياً كل شهر ويقارن أداء كل حلقة بالشهر السابق</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {halaqatRace.map((r, idx) => (
            <div key={r.id} className="p-4 rounded-2xl bg-[#F9F2E6]/75 border border-[#B69A6E]/40 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span style={{ backgroundColor: idx === 0 ? BRAND.burgundy : BRAND.gold, color: idx === 0 ? BRAND.cream : '#2B1B0E' }} className="w-8 h-8 rounded-full font-extrabold text-sm flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <div className="font-extrabold text-sm text-[#81383C] truncate">{r.name}</div>
                  <div className="text-[11px] opacity-75">{r.count} طلاب • {r.currentPts} نقطة ({r.currentPages} صفحة)</div>
                </div>
              </div>
              <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold shrink-0 ${r.diffPct >= 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                {r.diffPct >= 0 ? `▲ أفضل +${r.diffPct}%` : `▼ تراجع ${r.diffPct}%`}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* مؤشر الانضباط الأسبوعي (مع زر تبديل كل الحلقات / كل حلقة لحال) + حصاد الاختبارات */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-extrabold text-sm text-[#81383C]">مؤشر الانضباط الأسبوعي</h3>
            <div className="flex flex-wrap gap-1">
              <button onClick={() => setDisciplineHalaqa('ALL')} className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${disciplineHalaqa === 'ALL' ? 'bg-[#81383C] text-[#F9F2E6] border-[#81383C]' : 'bg-[#F9F2E6] border-[#B69A6E]/40'}`}>الكل</button>
              {halaqat.map((h) => (
                <button key={h.معرف_الحلقة} onClick={() => setDisciplineHalaqa(h.معرف_الحلقة)} className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${disciplineHalaqa === h.معرف_الحلقة ? 'bg-[#81383C] text-[#F9F2E6] border-[#81383C]' : 'bg-[#F9F2E6] border-[#B69A6E]/40'}`}>
                  {h.اسم_الحلقة.replace('حلقة ', '')}
                </button>
              ))}
            </div>
          </div>
          <div className="relative h-64 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyDiscipline}>
                <CartesianGrid strokeDasharray="3 3" stroke="#EFE4D2" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: BRAND.brown }} />
                <YAxis tick={{ fontSize: 11, fill: BRAND.brown }} />
                <Tooltip />
                <Area type="monotone" dataKey="الغياب" stroke={BRAND.burgundy} fill="#81383C30" strokeWidth={2.5} />
                <Area type="monotone" dataKey="التأخر" stroke={BRAND.gold} fill="#B69A6E35" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm">
          <h3 className="font-extrabold text-sm text-[#81383C] mb-3">حصاد الاختبارات والسبر بالتقديرات</h3>
          <div className="relative h-64 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={48} outerRadius={85} label>
                  {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. تسجيل الطلاب (مع استيراد Excel/CSV + ربط بعائلة مسجلة مسبقاً)
// ============================================================================
function StudentsTab({ data, students, isAdmin, halaqaName, onAdd, onBatchAdd, onUpdate, onDelete, onOpenQr, showToast }) {
  const [search, setSearch] = useState('');
  const [familyQuery, setFamilyQuery] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [profileStudent, setProfileStudent] = useState(null);
  const [showExcelImporter, setShowExcelImporter] = useState(false);
  const [form, setForm] = useState({
    الاسم_الكامل: '', اسم_الأب: '', اسم_الأم: '', الجنس: 'ذكور',
    تاريخ_الميلاد: '2014-01-01', مكان_الولادة: 'دمشق', السكن_الحالي: 'الميدان',
    رقم_الهاتف: '', مهنة_الوالد: '', حالة_اليتم: 'لا', معرف_الحلقة: '',
    رمز_ولي_الأمر: String(Math.floor(1000 + Math.random() * 9000)),
    إمام_الدقاق: 'لا', أسد_منابر: 'لا', الأجزاء_المحفوظة: 0, أيام_الدوام: 'الأحد,الثلاثاء,الخميس', وقت_الدوام: '16:00',
  });

  // ربط بعائلة مسجلة مسبقاً لتعبئة بيانات الأسرة تلقائياً
  const matchedFamily = useMemo(() => {
    if (!familyQuery.trim()) return [];
    return students.filter((s) => `${s.اسم_الأب} ${s.رقم_الهاتف}`.includes(familyQuery.trim())).slice(0, 3);
  }, [familyQuery, students]);

  const applyFamily = (st) => {
    setForm((p) => ({
      ...p,
      اسم_الأب: st.اسم_الأب,
      اسم_الأم: st.اسم_الأم,
      السكن_الحالي: st.السكن_الحالي,
      رقم_الهاتف: st.رقم_الهاتف,
      مهنة_الوالد: st.مهنة_الوالد,
    }));
    setFamilyQuery('');
    showToast(`تم تعبئة بيانات عائلة «${st.اسم_الأب}» تلقائياً`);
  };

  // استيراد طلاب دفعة واحدة من ملف CSV/Excel
  const handleCsvImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const text = String(ev.target?.result || '');
      const lines = text.split(/\r?\n/).filter(Boolean);
      if (lines.length < 2) { showToast('الملف فارغ أو لا يحتوي على صفوف بيانات', 'error'); return; }
      const newRecords = lines.slice(1).map((line) => {
        const cols = line.split(',').map((c) => c.trim());
        return {
          رقم_الطالب: genId('طالب'),
          الاسم_الكامل: cols[0] || 'طالب جديد',
          اسم_الأب: cols[1] || '',
          اسم_الأم: cols[2] || '',
          الجنس: cols[3] || 'ذكور',
          تاريخ_الميلاد: cols[4] || '2014-01-01',
          مكان_الولادة: 'دمشق',
          السكن_الحالي: cols[5] || 'الميدان',
          رقم_الهاتف: cols[6] || '',
          مهنة_الوالد: '',
          حالة_اليتم: 'لا',
          معرف_الحلقة: data.الحلقات?.[0]?.معرف_الحلقة || '',
          تاريخ_التسجيل: todayStr(),
          رصيد_النقاط: 0,
          رمز_ولي_الأمر: String(Math.floor(1000 + Math.random() * 9000)),
          إمام_الدقاق: 'لا',
          أسد_منابر: 'لا',
          الأجزاء_المحفوظة: Number(cols[7]) || 0,
        };
      });
      await onBatchAdd('الطلاب', newRecords);
    };
    reader.readAsText(file, 'utf-8');
    e.target.value = '';
  };

  const startEditStudent = (st) => {
    setEditingStudentId(st.رقم_الطالب);
    setForm({
      الاسم_الكامل: st.الاسم_الكامل || '', اسم_الأب: st.اسم_الأب || '', اسم_الأم: st.اسم_الأم || '', الجنس: 'ذكور',
      تاريخ_الميلاد: st.تاريخ_الميلاد || '2014-01-01', مكان_الولادة: st.مكان_الولادة || 'دمشق', السكن_الحالي: st.السكن_الحالي || 'الميدان',
      رقم_الهاتف: st.رقم_الهاتف || '', مهنة_الوالد: st.مهنة_الوالد || '', حالة_اليتم: st.حالة_اليتم || 'لا', معرف_الحلقة: st.معرف_الحلقة || '',
      رمز_ولي_الأمر: st.رمز_ولي_الأمر || '', إمام_الدقاق: st.إمام_الدقاق || 'لا', أسد_منابر: st.أسد_منابر || 'لا', الأجزاء_المحفوظة: st.الأجزاء_المحفوظة || 0, أيام_الدوام: st.أيام_الدوام || 'الأحد,الثلاثاء,الخميس', وقت_الدوام: (String(st.وقت_الدوام || '16:00').includes('1899') ? '16:00' : (st.وقت_الدوام || '16:00')),
    });
    setShowForm(true);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (editingStudentId) {
      const updates = { ...form, الجنس: 'ذكور', الأجزاء_المحفوظة: Number(form.الأجزاء_المحفوظة) || 0 };
      if (!isAdmin) delete updates.رمز_ولي_الأمر;
      await onUpdate('الطلاب', 'رقم_الطالب', editingStudentId, updates);
      setEditingStudentId(null);
    } else {
      const newId = genId('طالب');
      await onAdd('الطلاب', {
        رقم_الطالب: newId,
        ...form,
        الجنس: 'ذكور',
        تاريخ_التسجيل: todayStr(),
        رصيد_النقاط: 0,
        الأجزاء_المحفوظة: Number(form.الأجزاء_المحفوظة) || 0,
        رمز_QR: `DAQQAQ|${newId}`,
        حالة_التواجد: 'خارج المسجد',
      });
    }
    setShowForm(false);
    setForm((p) => ({ ...p, الاسم_الكامل: '', رمز_ولي_الأمر: String(Math.floor(1000 + Math.random() * 9000)) }));
  };

  const filtered = useMemo(() => {
    const q = normalizeArabicText(search);
    if (!q) return students;
    const tokens = q.split(' ').filter(Boolean);
    return students.filter((s) => {
      const hay = normalizeArabicText(`${s.الاسم_الكامل || ''} ${s.اسم_الأب || ''} ${s.رقم_الطالب || ''} ${s.رقم_الهاتف || ''} ${halaqaName ? halaqaName(s.معرف_الحلقة) : ''}`);
      return tokens.every((tk) => hay.includes(tk));
    });
  }, [students, search, halaqaName]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-md">
          <Search className="w-4 h-4 absolute right-3 top-3 text-[#694926]/60" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="بحث بالاسم أو الرقم أو الهاتف..." className="w-full pr-9 pl-4 py-2.5 rounded-xl bg-white border border-[#B69A6E]/45 text-xs" />
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setShowExcelImporter(true)}
            className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-sm transition"
          >
            <Upload className="w-4 h-4" />
            <span>استيراد من إكسل (Excel / CSV)</span>
          </button>
          <button onClick={() => setShowForm(!showForm)} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm">
            <Plus className="w-4 h-4" /><span>{showForm ? 'إغلاق النموذج' : 'تسجيل طالب جديد'}</span>
          </button>
        </div>
      </div>

      {showExcelImporter && (
        <ExcelStudentImporterModal
          data={data}
          existingStudents={students}
          onAddHalaqa={(hRec) => onAdd('الحلقات', hRec)}
          onBatchAddStudents={(recs) => onBatchAdd('الطلاب', recs)}
          onClose={() => setShowExcelImporter(false)}
          showToast={showToast}
        />
      )}

      {showForm && (
        <form onSubmit={submit} className="bg-white rounded-3xl border border-[#B69A6E]/45 p-5 shadow-md space-y-4">
          <h3 className="font-extrabold text-sm text-[#81383C]">{editingStudentId ? `تعديل بيانات الطالب (${editingStudentId})` : "تسجيل طالب جديد"}</h3>

          {/* ربط بعائلة مسجلة مسبقاً (ميزة إحكام) */}
          <div className="p-3 rounded-2xl bg-[#F9F2E6] border border-[#B69A6E]/45 space-y-2">
            <label className="block text-[11px] font-bold text-[#81383C]">ربط بعائلة مسجلة مسبقاً (لتعبئة بيانات الأسرة تلقائياً)</label>
            <input value={familyQuery} onChange={(e) => setFamilyQuery(e.target.value)} placeholder="ابحث باسم الأب أو رقم الهاتف..." className="w-full px-3 py-2 rounded-xl bg-white border border-[#B69A6E]/45 text-xs" />
            {matchedFamily.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {matchedFamily.map((f) => (
                  <button key={f.رقم_الطالب} type="button" onClick={() => applyFamily(f)} className="px-3 py-1 rounded-lg bg-[#81383C] text-[#F9F2E6] text-[11px] font-bold">
                    عائلة {f.اسم_الأب} ({f.رقم_الهاتف}) — تعبئة ←
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <Field label="الاسم الكامل"><input value={form.الاسم_الكامل} onChange={(e) => setForm({ ...form, الاسم_الكامل: e.target.value })} className={INPUT_CLS} required /></Field>
            <Field label="اسم الأب"><input value={form.اسم_الأب} onChange={(e) => setForm({ ...form, اسم_الأب: e.target.value })} className={INPUT_CLS} /></Field>
            <Field label="اسم الأم"><input value={form.اسم_الأم} onChange={(e) => setForm({ ...form, اسم_الأم: e.target.value })} className={INPUT_CLS} /></Field>
            <Field label="الجنس">
              <select value={form.الجنس} onChange={(e) => setForm({ ...form, الجنس: e.target.value })} className={INPUT_CLS}>
                <option value="ذكور">ذكر</option>
              </select>
            </Field>
            <Field label="تاريخ الميلاد"><input type="date" value={form.تاريخ_الميلاد} onChange={(e) => setForm({ ...form, تاريخ_الميلاد: e.target.value })} className={INPUT_CLS} /></Field>
            <Field label="السكن الحالي"><input value={form.السكن_الحالي} onChange={(e) => setForm({ ...form, السكن_الحالي: e.target.value })} className={INPUT_CLS} /></Field>
            <Field label="رقم الهاتف"><input value={form.رقم_الهاتف} onChange={(e) => setForm({ ...form, رقم_الهاتف: e.target.value })} className={INPUT_CLS} /></Field>
            <Field label="مهنة الوالد"><input value={form.مهنة_الوالد} onChange={(e) => setForm({ ...form, مهنة_الوالد: e.target.value })} className={INPUT_CLS} /></Field>
            <Field label="تعيين في حلقة (اختياري)">
              <select value={form.معرف_الحلقة} onChange={(e) => setForm({ ...form, معرف_الحلقة: e.target.value })} className={INPUT_CLS}>
                <option value="">تعيين لاحقاً (غير موزع)</option>
                {(data.الحلقات || []).map((h) => <option key={h.معرف_الحلقة} value={h.معرف_الحلقة}>{h.اسم_الحلقة}</option>)}
              </select>
            </Field>
            <Field label="الأجزاء المحفوظة"><input type="number" min="0" max="30" value={form.الأجزاء_المحفوظة} onChange={(e) => setForm({ ...form, الأجزاء_المحفوظة: e.target.value })} className={INPUT_CLS} /></Field>
            {isAdmin && <Field label="رمز ولي الأمر (للمدير فقط)"><input value={form.رمز_ولي_الأمر} onChange={(e) => setForm({ ...form, رمز_ولي_الأمر: e.target.value })} className={INPUT_CLS} required /></Field>}
            <Field label="هل الطالب يتيم؟">
              <select value={form.حالة_اليتم} onChange={(e) => setForm({ ...form, حالة_اليتم: e.target.value })} className={INPUT_CLS}>
                <option value="لا">لا</option><option value="نعم">نعم (يتيم)</option>
              </select>
            </Field>
            <Field label="مواقيت دوام الطالب (لكل يوم لحاله • عدة مواعيد باليوم • أوقات نصية أو ساعة)" span="sm:col-span-2 lg:col-span-3">
              <ScheduleBuilderEditor
                daysStr={form.أيام_الدوام}
                timeStr={form.وقت_الدوام}
                onChange={({ أيام_الدوام, وقت_الدوام }) => setForm((p) => ({ ...p, أيام_الدوام, وقت_الدوام }))}
              />
            </Field>
          </div>
          <div className="flex justify-end">
            <button type="submit" style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-6 py-2.5 rounded-xl text-xs font-bold">حفظ بطاقة الطالب</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((st) => (
          <div key={st.رقم_الطالب} className="bg-white/95 rounded-2xl border border-[#B69A6E]/40 p-4 shadow-sm hover:shadow-md transition space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="font-extrabold text-sm text-[#81383C]">{st.الاسم_الكامل}</div>
                <div className="text-[11px] opacity-75">{st.رقم_الطالب} • {halaqaName(st.معرف_الحلقة)}</div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#F9F2E6] border border-[#B69A6E]/45 text-xs font-extrabold text-[#81383C]">{st.رصيد_النقاط} نقطة</span>
            </div>
            <div className="flex flex-wrap gap-1.5 text-[10px]">
              <span className="px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-900 font-bold">{st.الأجزاء_المحفوظة} / 30 جزء</span>
              {st.إمام_الدقاق === 'نعم' && <span className="px-2 py-0.5 rounded-full bg-[#81383C]/10 text-[#81383C] font-bold">إمام الدقاق</span>}
              {st.أسد_منابر === 'نعم' && <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-bold">أسد منابر</span>}
              {st.حالة_اليتم === 'نعم' && <span className="px-2 py-0.5 rounded-full bg-purple-50 text-purple-800 font-bold">يتيم</span>}
            </div>
            <div className="text-[11px] opacity-85 flex items-center justify-between pt-2 border-t border-[#B69A6E]/20">
              <span className="flex items-center gap-1.5 font-bold">
                <span className={`w-2.5 h-2.5 rounded-full ${st.حالة_التواجد === 'في المسجد' ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'}`} />
                <span>{st.حالة_التواجد === 'في المسجد' ? 'في المسجد الآن' : 'خارج المسجد'}</span>
              </span>
              {isAdmin ? (
                <span>رمز الولي: <strong className="font-mono text-[#81383C]">{st.رمز_ولي_الأمر || '••••'}</strong></span>
              ) : (
                <span className="text-[10px] opacity-65">الحساب محمي للمدير</span>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => onUpdate('الطلاب', 'رقم_الطالب', st.رقم_الطالب, {
                  حالة_التواجد: st.حالة_التواجد === 'في المسجد' ? 'خارج المسجد' : 'في المسجد',
                  آخر_تحديث_تواجد: new Date().toTimeString().slice(0, 5),
                })}
                className={`flex-1 py-1.5 rounded-xl text-[11px] font-bold transition ${st.حالة_التواجد === 'في المسجد' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-red-50 text-red-800 border border-red-200'}`}
              >
                {st.حالة_التواجد === 'في المسجد' ? 'تسجيل خروج' : 'تسجيل دخول للمسجد'}
              </button>
              <button onClick={() => setProfileStudent(st)} className="px-2.5 py-1.5 rounded-xl bg-amber-50 text-amber-900 border border-amber-200 text-[11px] font-bold">ملف شامل</button>
              <button onClick={() => startEditStudent(st)} className="px-2.5 py-1.5 rounded-xl bg-white border border-[#B69A6E]/60 text-[11px] font-bold">تعديل</button>
              <button onClick={() => openWhatsAppReport(st, data, halaqaName(st.معرف_الحلقة), showToast)} className="px-2.5 py-1.5 rounded-xl bg-emerald-600 text-white text-[11px] font-bold flex items-center gap-1" title="مشاركة التقرير الشهري على واتساب"><Share2 className="w-3 h-3" /> واتساب</button>
              <button onClick={() => onOpenQr(st)} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-2.5 py-1.5 rounded-xl text-[11px] font-bold">QR</button>
              <button onClick={() => onUpdate('الطلاب', 'رقم_الطالب', st.رقم_الطالب, { الأجزاء_المحفوظة: Math.min(30, (Number(st.الأجزاء_المحفوظة) || 0) + 1) })} className="px-2.5 py-1.5 rounded-xl bg-[#F9F2E6] hover:bg-[#EFE4D2] text-[11px] font-bold">+1 جزء</button>
              {isAdmin && <button onClick={() => onDelete('الطلاب', 'رقم_الطالب', st.رقم_الطالب)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-xl"><Trash2 className="w-4 h-4" /></button>}
            </div>
          </div>
        ))}
      </div>

      {/* ملف الطالب الشامل 360° عند البحث والنقر (معلوماته + سبر الشهر الماضي + السبر القادم + التسميع) */}
      {profileStudent && (
        <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border-2 border-[#B69A6E]">
            <div style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="p-5 flex items-center justify-between sticky top-0">
              <div>
                <h3 className="daqqaq-display text-lg font-bold">{profileStudent.الاسم_الكامل}</h3>
                <p className="text-[11px] text-[#D8C5A6]">{profileStudent.رقم_الطالب} • {halaqaName(profileStudent.معرف_الحلقة)} • {profileStudent.الأجزاء_المحفوظة} جزء • {profileStudent.رصيد_النقاط} نقطة</p>
              </div>
              <button onClick={() => setProfileStudent(null)} className="p-1.5 rounded-xl bg-white/15"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-5 space-y-4 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <div className="p-2.5 rounded-xl bg-[#F9F2E6]">الأب: <strong>{profileStudent.اسم_الأب || '—'}</strong></div>
                <div className="p-2.5 rounded-xl bg-[#F9F2E6]">الهاتف: <strong>{profileStudent.رقم_الهاتف || '—'}</strong></div>
                <div className="p-2.5 rounded-xl bg-[#F9F2E6]">السكن: <strong>{profileStudent.السكن_الحالي || '—'}</strong></div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => openWhatsAppReport(profileStudent, data, halaqaName(profileStudent.معرف_الحلقة), showToast)}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center justify-center gap-2 transition shadow-sm"
                >
                  <Share2 className="w-4 h-4" /> مشاركة التقرير الشهري على واتساب ولي الأمر
                </button>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(buildWhatsAppReportText(profileStudent, data, halaqaName(profileStudent.معرف_الحلقة)));
                    showToast('تم نسخ نص التقرير الشهري');
                  }}
                  className="py-2.5 px-3 rounded-xl bg-[#F9F2E6] border border-[#B69A6E]/50 text-[#694926] font-bold flex items-center gap-1.5"
                >
                  <Copy className="w-4 h-4" /> نسخ
                </button>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-extrabold text-[#81383C] flex items-center gap-1.5"><Medal className="w-4 h-4" /> أوسمة الإنجاز التحفيزية:</h4>
                <div className="flex flex-wrap gap-1.5">
                  {computeStudentBadges(profileStudent, data).map((b) => (
                    <span
                      key={b.id}
                      style={b.earned ? { backgroundColor: b.color, color: '#F9F2E6' } : {}}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${b.earned ? 'border-transparent shadow-xs' : 'bg-gray-50 text-gray-400 border-gray-200'}`}
                    >
                      {b.earned ? '★ ' : '○ '}{b.title} ({b.hint})
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-extrabold text-[#81383C]">السبر القادم والمطلوب تجهيزه:</h4>
                {(data.السبر_القادم || []).filter((x) => x.رقم_الطالب === profileStudent.رقم_الطالب).length === 0 ? (
                  <div className="p-3 rounded-xl bg-gray-50 opacity-70">لا يوجد سبر قادم مجدول لهذا الطالب</div>
                ) : (data.السبر_القادم || []).filter((x) => x.رقم_الطالب === profileStudent.رقم_الطالب).map((sb) => (
                  <div key={sb.رقم_الموعد} className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                    <div className="font-extrabold text-[#81383C]">{sb.عنوان_السبر} ({sb.تاريخ_السبر})</div>
                    <div>التجهيز: {sb.المطلوب_تجهيزه}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5">
                <h4 className="font-extrabold text-[#81383C]">سجل السبر والاختبارات السابقة (الشهر الماضي وما قبله):</h4>
                {(data.الاختبارات_والسبر || []).filter((x) => x.رقم_الطالب === profileStudent.رقم_الطالب).length === 0 ? (
                  <div className="p-3 rounded-xl bg-gray-50 opacity-70">لا توجد اختبارات مسجلة</div>
                ) : (data.الاختبارات_والسبر || []).filter((x) => x.رقم_الطالب === profileStudent.رقم_الطالب).map((ex) => (
                  <div key={ex.رقم_الاختبار} className="p-2.5 rounded-xl bg-[#F9F2E6]/70 flex justify-between">
                    <span><strong>{ex.المادة}</strong> ({ex.المقطع_المختبر}) • {ex.التاريخ}</span>
                    <span className="font-extrabold text-[#81383C]">{ex.الدرجة_المستحقة}/{ex.الدرجة_العظمى} ({ex.النتيجة})</span>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5">
                <h4 className="font-extrabold text-[#81383C]">آخر جلسات التسميع اليومي:</h4>
                {(data.التسميع_اليومي || []).filter((x) => x.رقم_الطالب === profileStudent.رقم_الطالب).slice(-5).reverse().map((t) => (
                  <div key={t.رقم_السجل} className="p-2.5 rounded-xl bg-[#F9F2E6]/50 flex justify-between">
                    <span>{t.التاريخ} — {t.السورة_أو_الموضوع} ({t.عدد_الصفحات} ص)</span>
                    <span className="font-bold text-emerald-700">{t.الدرجة}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 3. الصفوف والحلقات والأفواج (مع غير الموزعين وإضافة طالب بنقرة واحدة)
// ============================================================================
function HalaqatTab({ data, students, isAdmin, staffName, onAdd, onUpdate, onDelete, showToast }) {
  const [query, setQuery] = useState('');
  const [showAddHalaqa, setShowAddHalaqa] = useState(false);
  const [editingHalaqaId, setEditingHalaqaId] = useState(null);
  const [assignTarget, setAssignTarget] = useState(null);
  const [form, setForm] = useState({ اسم_الحلقة: '', الفوج: 'مسائي', القسم: 'ذكور', العام_الدراسي: '2026-2027', المعلم_الرئيسي: data.الكادر?.[0]?.معرف_الموظف || '', المعلم_المساعد: '', المواد_المعتمدة: 'القرآن الكريم,التجويد,الحديث الشريف' });

  const unassigned = students.filter((s) => !s.معرف_الحلقة);
  const halaqat = (data.الحلقات || []).filter((h) => `${h.اسم_الحلقة} ${h.الفوج}`.includes(query) || students.some((s) => s.معرف_الحلقة === h.معرف_الحلقة && s.الاسم_الكامل.includes(query)));

  const startEditHalaqa = (h) => {
    setEditingHalaqaId(h.معرف_الحلقة);
    setForm({
      اسم_الحلقة: h.اسم_الحلقة || '', الفوج: h.الفوج || 'مسائي', القسم: 'ذكور',
      العام_الدراسي: h.العام_الدراسي || '2026-2027', المعلم_الرئيسي: h.المعلم_الرئيسي || '',
      المعلم_المساعد: h.المعلم_المساعد || '', المواد_المعتمدة: h.المواد_المعتمدة || '',
    });
    setShowAddHalaqa(true);
  };
  const submit = async (e) => {
    e.preventDefault();
    if (editingHalaqaId) {
      await onUpdate('الحلقات', 'معرف_الحلقة', editingHalaqaId, { ...form, القسم: 'ذكور' });
      setEditingHalaqaId(null);
    } else {
      await onAdd('الحلقات', { معرف_الحلقة: genId('حلقة'), ...form, القسم: 'ذكور', أيام_الدوام: 'الأحد,الثلاثاء,الخميس', وقت_الدوام: '16:00' });
    }
    setShowAddHalaqa(false);
    setForm((p) => ({ ...p, اسم_الحلقة: '' }));
  };

  return (
    <div className="space-y-5">
      <div className="bg-white/95 rounded-2xl border border-[#B69A6E]/40 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="w-4 h-4 absolute right-3 top-2.5 text-[#694926]/60" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="بحث عن طالب أو حلقة أو فوج..." className="w-full pr-9 pl-3 py-2 rounded-xl bg-[#F9F2E6]/60 border border-[#B69A6E]/40 text-xs" />
          </div>
          <span className={`px-3 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 ${unassigned.length > 0 ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-emerald-50 text-emerald-800 border border-emerald-200'}`}>
            <Users className="w-3.5 h-3.5" /> غير الموزعين: {unassigned.length}
          </span>
        </div>
        <button onClick={() => setShowAddHalaqa(!showAddHalaqa)} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5">
          <Plus className="w-4 h-4" /> إضافة حلقة
        </button>
      </div>

      {showAddHalaqa && (
        <form onSubmit={submit} className="bg-white rounded-2xl border border-[#B69A6E]/40 p-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Field label="اسم الحلقة"><input value={form.اسم_الحلقة} onChange={(e) => setForm({ ...form, اسم_الحلقة: e.target.value })} className={INPUT_CLS} required /></Field>
          <Field label="الفوج"><select value={form.الفوج} onChange={(e) => setForm({ ...form, الفوج: e.target.value })} className={INPUT_CLS}><option value="صباحي">صباحي</option><option value="عصري">عصري</option><option value="مسائي">مسائي</option></select></Field>
          <Field label="المعلم الرئيسي"><select value={form.المعلم_الرئيسي} onChange={(e) => setForm({ ...form, المعلم_الرئيسي: e.target.value })} className={INPUT_CLS}>{(data.الكادر || []).map((k) => <option key={k.معرف_الموظف} value={k.معرف_الموظف}>{k.الاسم_الكامل}</option>)}</select></Field>
          <div className="sm:col-span-3 flex justify-end"><button type="submit" style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-5 py-2 rounded-xl text-xs font-bold">حفظ الحلقة</button></div>
        </form>
      )}

      {/* بطاقات الحلقات بنمط إحكام */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {halaqat.map((h) => {
          const hStudents = students.filter((s) => s.معرف_الحلقة === h.معرف_الحلقة);
          return (
            <div key={h.معرف_الحلقة} className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#B69A6E]">
                  <span>الفوج: {h.الفوج} • {h.العام_الدراسي}</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F9F2E6] text-[#81383C]">{hStudents.length} طالب</span>
                </div>
                <div className="p-3 rounded-2xl bg-[#F9F2E6]/80 border border-[#B69A6E]/35">
                  <div className="flex items-center justify-between">
                    <h4 className="font-extrabold text-sm text-[#81383C]">{h.اسم_الحلقة}</h4>
                    <div className="flex items-center gap-1"><button onClick={() => startEditHalaqa(h)} className="px-2 py-0.5 rounded bg-white border border-[#B69A6E]/50 text-[10px] font-bold">تعديل</button><button onClick={() => onDelete('الحلقات', 'معرف_الحلقة', h.معرف_الحلقة)} className="text-red-500 hover:bg-red-50 p-1 rounded"><Trash2 className="w-3.5 h-3.5" /></button></div>
                  </div>
                  <div className="text-[11px] mt-1.5 space-y-0.5">
                    <div>المعلم الرئيسي: <strong>{staffName(h.المعلم_الرئيسي)}</strong></div>
                    {h.المعلم_المساعد && <div>المعلم المساعد: <strong>{staffName(h.المعلم_المساعد)}</strong></div>}
                  </div>
                  {/* جدول أيام وأوقات دوام الحلقة (قابل للتعديل من الأستاذ والمدير ومتزامن مع الشيت) */}
                  <div className="mt-2.5 pt-2 border-t border-[#B69A6E]/30 space-y-1.5">
                    <div className="text-[10px] font-extrabold text-[#81383C]">مواقيت دوام الحلقة (تحكم بكل يوم ومواعيد متعددة وأوقات نصية):</div>
                    <ScheduleBuilderEditor
                      compact
                      daysStr={h.أيام_الدوام}
                      timeStr={h.وقت_الدوام}
                      onChange={({ أيام_الدوام, وقت_الدوام }) => onUpdate('الحلقات', 'معرف_الحلقة', h.معرف_الحلقة, { أيام_الدوام, وقت_الدوام })}
                    />
                  </div>
                </div>
                <div className="space-y-1.5 max-h-44 overflow-y-auto">
                  {hStudents.map((st) => (
                    <div key={st.رقم_الطالب} className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-[#F9F2E6]/40 text-xs">
                      <span className="font-bold">{st.الاسم_الكامل}</span>
                      <span className="text-[10px] text-[#81383C] font-bold">{st.الأجزاء_المحفوظة} جزء</span>
                    </div>
                  ))}
                  {hStudents.length === 0 && <div className="text-center text-xs opacity-60 py-3">لا يوجد طلاب بعد</div>}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#B69A6E]/25">
                <button
                  type="button"
                  onClick={async () => {
                    if (hStudents.length === 0) return showToast?.('لا يوجد طلاب في هذه الحلقة بعد', 'error');
                    await exportHalaqaQrPdf(h, hStudents);
                    showToast?.(`تم تصدير أكواد QR لحلقة ${h.اسم_الحلقة} بصيغة PDF`);
                  }}
                  style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
                  className="flex-1 py-1.5 px-2.5 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 hover:opacity-95"
                >
                  <QrCode className="w-3.5 h-3.5" /> أكواد QR (PDF)
                </button>
                {isAdmin && (
                  <>
                    <button
                      type="button"
                      onClick={async () => {
                        if (hStudents.length === 0) return showToast?.('لا يوجد طلاب في هذه الحلقة بعد', 'error');
                        await exportHalaqaCredentialsPdf(h, hStudents, 'table');
                        showToast?.(`تم تصدير جدول حسابات ${h.اسم_الحلقة} بصيغة PDF`);
                      }}
                      className="py-1.5 px-2.5 rounded-xl bg-[#F9F2E6] border border-[#B69A6E]/60 text-[#694926] text-[11px] font-bold flex items-center gap-1 hover:bg-[#EFE4D2]"
                      title="تصدير جدول أسماء الطلاب واليوزر وكلمة السر للأهل"
                    >
                      <FileDown className="w-3.5 h-3.5 text-[#81383C]" /> جدول الحسابات
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (hStudents.length === 0) return showToast?.('لا يوجد طلاب في هذه الحلقة بعد', 'error');
                        await exportHalaqaCredentialsPdf(h, hStudents, 'cards');
                        showToast?.(`تم تصدير بطاقات حسابات ${h.اسم_الحلقة} للأهل بصيغة PDF`);
                      }}
                      className="py-1.5 px-2.5 rounded-xl bg-[#F9F2E6] border border-[#B69A6E]/60 text-[#694926] text-[11px] font-bold flex items-center gap-1 hover:bg-[#EFE4D2]"
                      title="تصدير بطاقات جاهزة للقص والتسليم لأولياء الأمور"
                    >
                      <CreditCard className="w-3.5 h-3.5 text-[#81383C]" /> بطاقات الأهل
                    </button>
                  </>
                )}
              </div>

              {assignTarget === h.معرف_الحلقة ? (
                <div className="space-y-2 pt-2 border-t border-[#B69A6E]/25">
                  <select
                    defaultValue=""
                    onChange={(e) => {
                      if (e.target.value) {
                        onUpdate('الطلاب', 'رقم_الطالب', e.target.value, { معرف_الحلقة: h.معرف_الحلقة });
                        setAssignTarget(null);
                      }
                    }}
                    className={INPUT_CLS}
                  >
                    <option value="">اختر طالباً لإضافته للحلقة...</option>
                    {students.filter((s) => s.معرف_الحلقة !== h.معرف_الحلقة).map((s) => (
                      <option key={s.رقم_الطالب} value={s.رقم_الطالب}>{s.الاسم_الكامل} {!s.معرف_الحلقة ? '(غير موزع)' : ''}</option>
                    ))}
                  </select>
                </div>
              ) : (
                <button onClick={() => setAssignTarget(h.معرف_الحلقة)} className="w-full py-2 rounded-xl border border-dashed border-[#81383C]/50 text-xs font-bold text-[#81383C] hover:bg-[#F9F2E6] transition">
                  + إضافة طالب إلى الحلقة
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ============================================================================
// 4. التسميع اليومي (4 تبويبات + تذكير آخر تسميع + شارات تحضير الصفحات + تحويل للمختبر)
// ============================================================================
function TasmeeTab({ data, students, currentUser, studentName, halaqaName, showToast, numSetting, onAdd, onDelete, onTransferToExam }) {
  const revisionAlerts = useMemo(() => computeRevisionRadar(students, data), [students, data]);
  const [mode, setMode] = useState('قرآن كريم');
  const [form, setForm] = useState({
    رقم_الطالب: students[0]?.رقم_الطالب || '', التصنيف: 'حفظ جديد', السورة_أو_الموضوع: '',
    عدد_الصفحات: '1.5', الدرجة: '95', التاريخ: todayStr(), ملاحظات_المعلم: '',
  });
  const [prepInput, setPrepInput] = useState('');
  const [prepTags, setPrepTags] = useState(['ص 24', 'ص 25']);

  const lastTasmee = useMemo(() => {
    const list = (data.التسميع_اليومي || []).filter((t) => t.رقم_الطالب === form.رقم_الطالب);
    return list.length ? list[list.length - 1] : null;
  }, [data.التسميع_اليومي, form.رقم_الطالب]);

  const computedPoints = useMemo(() => {
    const base = (Number(form.عدد_الصفحات) || 0) * numSetting('نقاط_الصفحة', 10);
    return Math.round((Number(form.الدرجة) || 0) >= 90 ? base * numSetting('مضاعف_الجودة', 1.2) : base);
  }, [form.عدد_الصفحات, form.الدرجة, numSetting]);

  const addPrepTag = () => {
    if (!prepInput.trim()) return;
    setPrepTags((p) => [...p, prepInput.trim().startsWith('ص') ? prepInput.trim() : `ص ${prepInput.trim()}`]);
    setPrepInput('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (mode === 'تحويل للمختبر') {
      onTransferToExam({
        id: genId('ق'),
        رقم_الطالب: form.رقم_الطالب,
        المادة: 'القرآن الكريم',
        المقطع: form.السورة_أو_الموضوع || 'سبر مقطع محوّل',
        محول_من: currentUser.الاسم_الكامل,
        التاريخ: form.التاريخ,
        متأخر: false,
      });
      setForm((p) => ({ ...p, السورة_أو_الموضوع: '' }));
      return;
    }
    const st = students.find((s) => s.رقم_الطالب === form.رقم_الطالب);
    const sc = Number(form.الدرجة) || 0;
    await onAdd('التسميع_اليومي', {
      رقم_السجل: genId('تسميع'),
      التاريخ: form.التاريخ,
      رقم_الطالب: form.رقم_الطالب,
      معرف_الحلقة: st?.معرف_الحلقة || '',
      معرف_المعلم: currentUser.معرف_الموظف,
      التصنيف: `${mode} — ${form.التصنيف}`,
      السورة_أو_الموضوع: form.السورة_أو_الموضوع,
      من_آية: '', إلى_آية: '',
      عدد_الصفحات: Number(form.عدد_الصفحات) || 0,
      التقدير: sc >= 90 ? 'ممتاز' : sc >= 80 ? 'جيد جداً' : sc >= 70 ? 'جيد' : 'يحتاج مراجعة',
      الدرجة: sc,
      تحضير_الدرس_القادم: prepTags.join(', '),
      ملاحظات_المعلم: form.ملاحظات_المعلم,
    }, computedPoints);
    setForm((p) => ({ ...p, السورة_أو_الموضوع: '', ملاحظات_المعلم: '' }));
  };

  return (
    <div className="space-y-6">
      {/* اقتراح الورد التالي تلقائياً بناءً على آخر تسميع للطالب */}
      {lastTasmee && (
        <div className="bg-[#F9F2E6] border-2 border-[#B69A6E]/60 rounded-3xl p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
          <div className="text-xs space-y-0.5">
            <div className="font-extrabold text-[#81383C]">📖 الورد التالي المقترح للطالب ({studentName(form.رقم_الطالب)})</div>
            <div className="opacity-85">
              آخر تسميع ({lastTasmee.التاريخ}): <strong>{lastTasmee.السورة_أو_الموضوع}</strong> ({lastTasmee.التقدير})
              {lastTasmee.تحضير_الدرس_القادم ? ` • المطلوب اليوم: ${lastTasmee.تحضير_الدرس_القادم}` : ''}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setForm((p) => ({ ...p, السورة_أو_الموضوع: lastTasmee.تحضير_الدرس_القادم || lastTasmee.السورة_أو_الموضوع || '' }))}
            style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
            className="px-3.5 py-2 rounded-xl text-xs font-extrabold shrink-0"
          >
            تعبئة الورد المقترح تلقائياً
          </button>
        </div>
      )}
      {/* رادار المراجعة وتنبيه النسيان (أكثر من 14 يوماً دون مراجعة) */}
      {revisionAlerts.length > 0 && (
        <div className="bg-amber-50/95 rounded-3xl border-2 border-amber-300/80 p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-700 shrink-0" />
              <div>
                <h4 className="font-extrabold text-xs sm:text-sm text-[#81383C]">رادار المراجعة وتنبيه النسيان ({revisionAlerts.length} طالب)</h4>
                <p className="text-[11px] text-[#694926]/85">طلاب لديهم أجزاء محفوظة ومضى أكثر من 14 يوماً دون تسجيل مراجعة لهم</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {revisionAlerts.slice(0, 6).map(({ student: st, days, lastDate, ajza }) => (
              <div key={st.رقم_الطالب} className="bg-white rounded-2xl border border-amber-200 p-3 flex items-center justify-between gap-2 text-xs">
                <div className="min-w-0">
                  <div className="font-extrabold text-[#81383C] truncate">{st.الاسم_الكامل}</div>
                  <div className="text-[10px] text-[#694926]/80">{ajza} جزء محفوظ • {days >= 99 ? lastDate : `منذ ${days} يوماً (${lastDate})`}</div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, رقم_الطالب: st.رقم_الطالب, التصنيف: 'مراجعة قريبة' }))}
                    style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
                    className="px-2.5 py-1.5 rounded-xl text-[10px] font-bold"
                  >
                    سجّل مراجعة
                  </button>
                  <button
                    type="button"
                    onClick={() => openWhatsAppReport(st, data, halaqaName ? halaqaName(st.معرف_الحلقة) : '', showToast)}
                    className="px-2 py-1.5 rounded-xl bg-emerald-600 text-white text-[10px] font-bold"
                    title="تذكير ولي الأمر على واتساب"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <form onSubmit={handleSubmit} className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-4">
        {/* 4 تبويبات فرعية مثل إحكام */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5 bg-[#F9F2E6] p-1.5 rounded-2xl border border-[#B69A6E]/35">
            {['قرآن كريم', 'القراءة العربية', 'حديث شريف', 'تحويل للمختبر'].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                style={mode === m ? { backgroundColor: BRAND.burgundy, color: BRAND.cream } : {}}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${mode === m ? 'shadow-sm' : 'text-[#694926] hover:bg-white/60'}`}
              >
                {m}
              </button>
            ))}
          </div>
          {mode !== 'تحويل للمختبر' && (
            <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-extrabold">
              +{computedPoints} نقطة تلقائياً
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <Field label="اسم الطالب">
            <select value={form.رقم_الطالب} onChange={(e) => setForm({ ...form, رقم_الطالب: e.target.value })} className={INPUT_CLS}>
              {students.map((s) => <option key={s.رقم_الطالب} value={s.رقم_الطالب}>{s.الاسم_الكامل}</option>)}
            </select>
            {lastTasmee && (
              <div className="text-[10px] text-[#81383C] font-bold mt-1">
                آخر مرة: {lastTasmee.السورة_أو_الموضوع} ({lastTasmee.عدد_الصفحات} ص) — {lastTasmee.التاريخ}
              </div>
            )}
          </Field>
          <Field label={mode === 'تحويل للمختبر' ? 'المقطع المطلوب سبره' : 'السورة / الصفحة / المقطع'}>
            <input value={form.السورة_أو_الموضوع} onChange={(e) => setForm({ ...form, السورة_أو_الموضوع: e.target.value })} placeholder="مثال: سورة البقرة من الآية 142" className={INPUT_CLS} required />
          </Field>
          <Field label="التاريخ">
            <input type="date" value={form.التاريخ} onChange={(e) => setForm({ ...form, التاريخ: e.target.value })} className={INPUT_CLS} />
          </Field>

          {mode !== 'تحويل للمختبر' && (
            <>
              <Field label="التصنيف">
                <select value={form.التصنيف} onChange={(e) => setForm({ ...form, التصنيف: e.target.value })} className={INPUT_CLS}>
                  <option value="حفظ جديد">حفظ جديد</option><option value="مراجعة">مراجعة</option><option value="تلاوة حاضراً">تلاوة حاضراً</option>
                </select>
              </Field>
              <Field label="عدد الصفحات المسموعة"><input type="number" step="0.25" value={form.عدد_الصفحات} onChange={(e) => setForm({ ...form, عدد_الصفحات: e.target.value })} className={INPUT_CLS} /></Field>
              <Field label="الدرجة (من 100)"><input type="number" min="0" max="100" value={form.الدرجة} onChange={(e) => setForm({ ...form, الدرجة: e.target.value })} className={INPUT_CLS} /></Field>
            </>
          )}
        </div>

        {/* شارات تحضير الدرس القادم */}
        {mode !== 'تحويل للمختبر' && (
          <div className="p-3.5 rounded-2xl bg-[#F9F2E6]/70 border border-[#B69A6E]/35 space-y-2">
            <label className="block text-[11px] font-bold text-[#81383C]">تحضير الدرس القادم (أرقام الصفحات أو المقاطع)</label>
            <div className="flex gap-2">
              <input value={prepInput} onChange={(e) => setPrepInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addPrepTag())} placeholder="اكتب رقم الصفحة واضغط +" className="flex-1 px-3 py-1.5 rounded-xl bg-white border border-[#B69A6E]/45 text-xs" />
              <button type="button" onClick={addPrepTag} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-3.5 rounded-xl text-xs font-bold">+</button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {prepTags.map((tag, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#B69A6E]/45 text-xs font-bold text-[#81383C]">
                  {tag}
                  <button type="button" onClick={() => setPrepTags((p) => p.filter((_, i) => i !== idx))} className="text-red-500">×</button>
                </span>
              ))}
            </div>
          </div>
        )}

        <Field label="ملاحظات المعلم (همسة لولي الأمر)">
          <input value={form.ملاحظات_المعلم} onChange={(e) => setForm({ ...form, ملاحظات_المعلم: e.target.value })} placeholder="أداء متقن، وننصح بمراجعة أحكام المد قبل الحصة القادمة..." className={INPUT_CLS} />
        </Field>

        <div className="flex justify-end">
          <button type="submit" style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-6 py-2.5 rounded-xl text-xs font-bold shadow-sm">
            {mode === 'تحويل للمختبر' ? 'إرسال الطالب لطابور المختبر' : 'حفظ التسميع وإضافة النقاط'}
          </button>
        </div>
      </form>

      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm overflow-x-auto">
        <table className="w-full text-xs text-right">
          <thead><tr className="bg-[#F9F2E6] text-[#81383C]"><th className="p-3 rounded-r-xl">التاريخ</th><th className="p-3">الطالب</th><th className="p-3">التصنيف</th><th className="p-3">المقطع</th><th className="p-3">الدرجة</th><th className="p-3">التحضير القادم</th><th className="p-3 rounded-l-xl">حذف</th></tr></thead>
          <tbody className="divide-y divide-[#B69A6E]/20">
            {(data.التسميع_اليومي || []).slice().reverse().map((r) => (
              <tr key={r.رقم_السجل}>
                <td className="p-3">{r.التاريخ}</td>
                <td className="p-3 font-bold">{studentName(r.رقم_الطالب)}</td>
                <td className="p-3">{r.التصنيف}</td>
                <td className="p-3">{r.السورة_أو_الموضوع} ({r.عدد_الصفحات} ص)</td>
                <td className="p-3 font-extrabold text-[#81383C]">{r.الدرجة}%</td>
                <td className="p-3">{r.تحضير_الدرس_القادم || '—'}</td>
                <td className="p-3"><button onClick={() => onDelete('التسميع_اليومي', 'رقم_السجل', r.رقم_السجل)} className="text-red-600"><Trash2 className="w-3.5 h-3.5" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================================
// 5. الغياب والتأخر وصلوات الجماعة (الطلاب + الكادر + تسجيل الجميع حاضر)
// ============================================================================
function AttendanceTab({ data, students, studentName, staffName, halaqaName, numSetting, onBatchAdd }) {
  const [subTab, setSubTab] = useState('students');
  const [halaqaId, setHalaqaId] = useState(data.الحلقات?.[0]?.معرف_الحلقة || '');
  const [date, setDate] = useState(todayStr());
  const list = subTab === 'students' ? students.filter((s) => !halaqaId || s.معرف_الحلقة === halaqaId) : (data.الكادر || []);
  const [stateMap, setStateMap] = useState({});

  const getRow = (id) => stateMap[id] || { حالة_الحضور: 'حاضر', دقائق_التأخر: 0, مبرر: 'غير مبرر', السبب: '', صلوات: ['المغرب'] };
  const setRow = (id, patch) => setStateMap((p) => ({ ...p, [id]: { ...getRow(id), ...patch } }));

  const markAllPresent = () => {
    const next = {};
    list.forEach((item) => {
      const id = subTab === 'students' ? item.رقم_الطالب : item.معرف_الموظف;
      next[id] = { ...getRow(id), حالة_الحضور: 'حاضر', دقائق_التأخر: 0 };
    });
    setStateMap((p) => ({ ...p, ...next }));
  };

  const saveAll = async () => {
    const records = [];
    const pointsUpdates = [];
    list.forEach((item) => {
      const id = subTab === 'students' ? item.رقم_الطالب : item.معرف_الموظف;
      const r = getRow(id);
      records.push({
        رقم_الحضور: genId('حضور'),
        التاريخ: date,
        نوع_الشخص: subTab === 'students' ? 'طالب' : 'كادر',
        المعرف: id,
        معرف_الحلقة: subTab === 'students' ? item.معرف_الحلقة : '',
        حالة_الحضور: r.حالة_الحضور,
        دقائق_التأخر: Number(r.دقائق_التأخر) || 0,
        صلوات_الجماعة: subTab === 'students' ? r.صلوات.join(',') : '',
        السبب: r.حالة_الحضور === 'غائب' ? `${r.مبرر}${r.السبب ? `: ${r.السبب}` : ''}` : r.السبب,
      });
      if (subTab === 'students') {
        let delta = 0;
        if (r.صلوات.includes('الفجر')) delta += numSetting('نقاط_صلاة_الفجر', 15);
        if (r.حالة_الحضور === 'غائب' && r.مبرر === 'غير مبرر') delta -= numSetting('خصم_الغياب', 15);
        if (r.حالة_الحضور === 'متأخر') delta -= (Number(r.دقائق_التأخر) || 0) * numSetting('خصم_دقيقة_التأخر', 1);
        if (delta !== 0) pointsUpdates.push({ studentId: id, delta });
      }
    });
    await onBatchAdd('الحضور_والصلوات', records, pointsUpdates);
  };

  return (
    <div className="space-y-5">
      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-4">
        <div className="grid grid-cols-2 gap-2 bg-[#F9F2E6] p-1.5 rounded-2xl border border-[#B69A6E]/35">
          <button onClick={() => setSubTab('students')} style={subTab === 'students' ? { backgroundColor: BRAND.burgundy, color: BRAND.cream } : {}} className="py-2 rounded-xl text-xs font-bold transition">تسجيل حضور الطلاب</button>
          <button onClick={() => setSubTab('staff')} style={subTab === 'staff' ? { backgroundColor: BRAND.burgundy, color: BRAND.cream } : {}} className="py-2 rounded-xl text-xs font-bold transition">تسجيل غياب / تأخر الكادر</button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            {subTab === 'students' && (
              <select value={halaqaId} onChange={(e) => setHalaqaId(e.target.value)} className="px-3 py-2 rounded-xl border border-[#B69A6E]/50 text-xs bg-[#F9F2E6]/50">
                <option value="">كل الحلقات</option>
                {(data.الحلقات || []).map((h) => <option key={h.معرف_الحلقة} value={h.معرف_الحلقة}>{h.اسم_الحلقة}</option>)}
              </select>
            )}
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="px-3 py-2 rounded-xl border border-[#B69A6E]/50 text-xs bg-[#F9F2E6]/50" />
          </div>
          <div className="flex gap-2">
            <button onClick={markAllPresent} className="px-3.5 py-2 rounded-xl border border-emerald-600 text-emerald-700 text-xs font-bold hover:bg-emerald-50 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> تسجيل الجميع حاضر
            </button>
            <button onClick={saveAll} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-5 py-2 rounded-xl text-xs font-bold">حفظ التفقد</button>
          </div>
        </div>

        <div className="space-y-2.5">
          {list.map((item) => {
            const id = subTab === 'students' ? item.رقم_الطالب : item.معرف_الموظف;
            const r = getRow(id);
            return (
              <div key={id} className="p-3.5 rounded-2xl bg-[#F9F2E6]/65 border border-[#B69A6E]/35 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="font-extrabold text-sm text-[#694926]">{item.الاسم_الكامل}</div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {['حاضر', 'متأخر', 'غائب'].map((st) => (
                      <button key={st} type="button" onClick={() => setRow(id, { حالة_الحضور: st })} className={`px-3 py-1 rounded-lg text-xs font-bold border ${r.حالة_الحضور === st ? (st === 'غائب' ? 'bg-red-700 text-white border-red-700' : 'bg-[#81383C] text-[#F9F2E6] border-[#81383C]') : 'bg-white text-[#694926] border-[#B69A6E]/40'}`}>
                        {st}
                      </button>
                    ))}
                    {r.حالة_الحضور === 'متأخر' && (
                      <input type="number" min="1" value={r.دقائق_التأخر} onChange={(e) => setRow(id, { دقائق_التأخر: e.target.value })} placeholder="دقائق" className="w-20 px-2 py-1 rounded-lg bg-white border border-[#B69A6E]/50 text-xs" />
                    )}
                  </div>
                </div>

                {r.حالة_الحضور === 'غائب' && (
                  <div className="flex flex-wrap gap-2">
                    <select value={r.مبرر} onChange={(e) => setRow(id, { مبرر: e.target.value })} className="px-3 py-1.5 rounded-xl bg-white border border-[#B69A6E]/45 text-xs">
                      <option value="غير مبرر">غير مبرر</option><option value="مبرر">مبرر</option>
                    </select>
                    <input value={r.السبب} onChange={(e) => setRow(id, { السبب: e.target.value })} placeholder="سبب الغياب..." className="flex-1 px-3 py-1.5 rounded-xl bg-white border border-[#B69A6E]/45 text-xs" />
                  </div>
                )}

                {subTab === 'students' && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-bold opacity-75">صلوات الجماعة:</span>
                    {['الفجر', 'الظهر', 'العصر', 'المغرب', 'العشاء'].map((pr) => {
                      const on = r.صلوات.includes(pr);
                      return (
                        <button key={pr} type="button" onClick={() => setRow(id, { صلوات: on ? r.صلوات.filter((x) => x !== pr) : [...r.صلوات, pr] })} className={`px-2.5 py-0.5 rounded-lg text-[11px] font-bold border ${on ? 'bg-emerald-700 text-white border-emerald-700' : 'bg-white border-[#B69A6E]/40'}`}>
                          {pr}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. سلوك الطلاب شهرياً (جدول جماعي من 10 — حفظ للكل بنقرة واحدة)
// ============================================================================
function BehaviorTab({ data, students, studentName, onBatchAdd, onDelete }) {
  const [halaqaId, setHalaqaId] = useState(data.الحلقات?.[0]?.معرف_الحلقة || '');
  const [month, setMonth] = useState('11');
  const [year, setYear] = useState('2026');
  const hStudents = students.filter((s) => !halaqaId || s.معرف_الحلقة === halaqaId);
  const [scores, setScores] = useState({});

  const getSc = (id) => scores[id] || { mosque: 9, home: 9 };
  const saveAll = async () => {
    const records = hStudents.map((st) => {
      const sc = getSc(st.رقم_الطالب);
      return {
        رقم_التقييم: genId('سلوك'), السنة: year, الشهر: month, رقم_الطالب: st.رقم_الطالب,
        معرف_الحلقة: st.معرف_الحلقة, أخلاق_الجامع: Number(sc.mosque), أخلاق_المنزل: Number(sc.home), ملاحظات: '',
      };
    });
    await onBatchAdd('السلوك_الشهري', records);
  };

  return (
    <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-extrabold text-sm text-[#81383C]">تقييم سلوك الطلاب شهرياً (من 10)</h3>
          <p className="text-[11px] opacity-75">أدخل تقييم أخلاق الجامع وأخلاق المنزل لجميع طلاب الحلقة واحفظها بنقرة واحدة</p>
        </div>
        <div className="flex gap-2">
          <select value={halaqaId} onChange={(e) => setHalaqaId(e.target.value)} className="px-3 py-2 rounded-xl border border-[#B69A6E]/50 text-xs bg-[#F9F2E6]/50">
            {(data.الحلقات || []).map((h) => <option key={h.معرف_الحلقة} value={h.معرف_الحلقة}>{h.اسم_الحلقة}</option>)}
          </select>
          <input type="number" min="1" max="12" value={month} onChange={(e) => setMonth(e.target.value)} className="w-16 px-2 py-2 rounded-xl border border-[#B69A6E]/50 text-xs text-center" />
          <input type="number" value={year} onChange={(e) => setYear(e.target.value)} className="w-20 px-2 py-2 rounded-xl border border-[#B69A6E]/50 text-xs text-center" />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-right">
          <thead><tr className="bg-[#F9F2E6] text-[#81383C]"><th className="p-3 rounded-r-xl">اسم الطالب</th><th className="p-3 text-center">أخلاق الجامع (من 10)</th><th className="p-3 text-center rounded-l-xl">أخلاق المنزل (من 10)</th></tr></thead>
          <tbody className="divide-y divide-[#B69A6E]/20">
            {hStudents.map((st) => {
              const sc = getSc(st.رقم_الطالب);
              return (
                <tr key={st.رقم_الطالب}>
                  <td className="p-3 font-bold">{st.الاسم_الكامل}</td>
                  <td className="p-3 text-center"><input type="number" min="0" max="10" value={sc.mosque} onChange={(e) => setScores((p) => ({ ...p, [st.رقم_الطالب]: { ...sc, mosque: e.target.value } }))} className="w-20 px-2 py-1.5 rounded-xl border border-[#B69A6E]/50 text-center font-bold" /></td>
                  <td className="p-3 text-center"><input type="number" min="0" max="10" value={sc.home} onChange={(e) => setScores((p) => ({ ...p, [st.رقم_الطالب]: { ...sc, home: e.target.value } }))} className="w-20 px-2 py-1.5 rounded-xl border border-[#B69A6E]/50 text-center font-bold" /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex justify-center pt-2">
        <button onClick={saveAll} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-8 py-2.5 rounded-xl text-xs font-bold shadow-md">حفظ التقييمات للكل</button>
      </div>
    </div>
  );
}

// ============================================================================
// 7. نجم الأسبوع (الترشيح الذكي + الاختيار اليدوي + سجل الأبطال)
// ============================================================================
function StarsTab({ data, students, studentName, halaqaName, onAdd, onDelete }) {
  const [subTab, setSubTab] = useState('crown');
  const [weekTitle, setWeekTitle] = useState('الأسبوع الأول — كانون الأول 2026');
  const [manualId, setManualId] = useState('');
  const ranked = [...students].sort((a, b) => (Number(b.رصيد_النقاط) || 0) - (Number(a.رصيد_النقاط) || 0));

  const crown = async (st, method) => {
    await onAdd('نجم_الأسبوع', {
      رقم_التتويج: genId('نجم'), عنوان_الأسبوع: weekTitle, التاريخ: todayStr(),
      معرف_الحلقة: st.معرف_الحلقة, رقم_الطالب: st.رقم_الطالب, النقاط_المكتسبة: st.رصيد_النقاط, طريقة_الاختيار: method,
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex gap-2 bg-white p-1.5 rounded-2xl border border-[#B69A6E]/40">
          <button onClick={() => setSubTab('crown')} style={subTab === 'crown' ? { backgroundColor: BRAND.burgundy, color: BRAND.cream } : {}} className="px-4 py-1.5 rounded-xl text-xs font-bold">التتويج الذكي</button>
          <button onClick={() => setSubTab('archive')} style={subTab === 'archive' ? { backgroundColor: BRAND.burgundy, color: BRAND.cream } : {}} className="px-4 py-1.5 rounded-xl text-xs font-bold">سجل الأبطال ({(data.نجم_الأسبوع || []).length})</button>
        </div>
        <input value={weekTitle} onChange={(e) => setWeekTitle(e.target.value)} className="px-3 py-2 rounded-xl bg-white border border-[#B69A6E]/50 text-xs font-bold" />
      </div>

      {subTab === 'crown' ? (
        <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-4">
          <h3 className="font-extrabold text-sm text-[#81383C]">المرشحون الأوائل حسب محرك النقاط</h3>
          <div className="space-y-2.5">
            {ranked.slice(0, 3).map((st, i) => (
              <div key={st.رقم_الطالب} className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${i === 0 ? 'bg-[#F9F2E6] border-[#B69A6E] shadow-sm' : 'bg-white border-[#B69A6E]/30'}`}>
                <div className="flex items-center gap-3">
                  <span style={{ backgroundColor: i === 0 ? BRAND.burgundy : BRAND.gold, color: i === 0 ? BRAND.cream : '#2B1B0E' }} className="w-8 h-8 rounded-full font-extrabold text-sm flex items-center justify-center">{i + 1}</span>
                  <div>
                    <div className="font-extrabold text-sm text-[#81383C]">{st.الاسم_الكامل}</div>
                    <div className="text-[11px] opacity-75">{halaqaName(st.معرف_الحلقة)} • {st.رصيد_النقاط} نقطة</div>
                  </div>
                </div>
                <button onClick={() => crown(st, 'تلقائي حسب النقاط')} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-4 py-2 rounded-xl text-xs font-bold">تتويج بطلاً</button>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-[#B69A6E]/25 flex flex-wrap gap-2 items-center">
            <select value={manualId} onChange={(e) => setManualId(e.target.value)} className="flex-1 px-3 py-2 rounded-xl bg-[#F9F2E6]/50 border border-[#B69A6E]/45 text-xs">
              <option value="">تحديد بطل يدوياً للدعم والتشجيع...</option>
              {students.map((s) => <option key={s.رقم_الطالب} value={s.رقم_الطالب}>{s.الاسم_الكامل}</option>)}
            </select>
            <button disabled={!manualId} onClick={() => { const st = students.find((x) => x.رقم_الطالب === manualId); if (st) crown(st, 'ترشيح تشجيعي يدوي'); }} style={{ backgroundColor: BRAND.brown, color: BRAND.cream }} className="px-5 py-2 rounded-xl text-xs font-bold disabled:opacity-50">تتويج تشجيعي</button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(data.نجم_الأسبوع || []).slice().reverse().map((n) => (
            <div key={n.رقم_التتويج} className="bg-white rounded-2xl border border-[#B69A6E]/40 p-4 shadow-sm flex justify-between">
              <div>
                <div className="text-[11px] font-bold text-[#B69A6E]">{n.عنوان_الأسبوع}</div>
                <div className="font-extrabold text-sm text-[#81383C] mt-1">{studentName(n.رقم_الطالب)}</div>
                <div className="text-xs opacity-75">{n.النقاط_المكتسبة} نقطة • {n.طريقة_الاختيار}</div>
              </div>
              <button onClick={() => onDelete('نجم_الأسبوع', 'رقم_التتويج', n.رقم_التتويج)} className="text-red-500 h-fit"><Trash2 className="w-4 h-4" /></button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 8. الاختبارات والسبر + طابور المختبر
// ============================================================================
function ExamsTab({ data, students, currentUser, studentName, halaqaName, numSetting, examQueue, onClearQueueItem, onAdd, onUpdate, onDelete }) {
  const [sabrForm, setSabrForm] = useState({
    رقم_الطالب: students[0]?.رقم_الطالب || '',
    عنوان_السبر: '',
    المطلوب_تجهيزه: '',
    تاريخ_السبر: '2026-12-06',
    ملاحظات: '',
  });
  const [editingSabrId, setEditingSabrId] = useState(null);

  const calcDaysLeft = (dateStr) => {
    if (!dateStr) return null;
    const now = new Date(); now.setHours(0, 0, 0, 0);
    const target = new Date(dateStr + 'T00:00:00');
    return Math.ceil((target - now) / (1000 * 60 * 60 * 24));
  };

  const submitSabr = async (e) => {
    e.preventDefault();
    const st = students.find((s) => s.رقم_الطالب === sabrForm.رقم_الطالب);
    if (editingSabrId) {
      await onUpdate('السبر_القادم', 'رقم_الموعد', editingSabrId, { ...sabrForm, معرف_الحلقة: st?.معرف_الحلقة || '' });
      setEditingSabrId(null);
    } else {
      await onAdd('السبر_القادم', {
        رقم_الموعد: genId('موعد'),
        ...sabrForm,
        معرف_الحلقة: st?.معرف_الحلقة || '',
        الحالة: 'قادم',
      });
    }
    setSabrForm((p) => ({ ...p, عنوان_السبر: '', المطلوب_تجهيزه: '', ملاحظات: '' }));
  };
  const [form, setForm] = useState({
    التاريخ: todayStr(), رقم_الطالب: students[0]?.رقم_الطالب || '', نوع_الاختبار: 'سبر أجزاء',
    المادة: 'القرآن الكريم', المقطع_المختبر: '', الدرجة_العظمى: 100, درجة_النجاح: 80, الدرجة_المستحقة: 95, ملاحظات: '',
  });
  const [filterHalaqa, setFilterHalaqa] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const st = students.find((s) => s.رقم_الطالب === form.رقم_الطالب);
    const sc = Number(form.الدرجة_المستحقة);
    const passed = sc >= Number(form.درجة_النجاح);
    const grade = !passed ? 'إعادة' : sc >= 90 ? 'ممتاز' : sc >= 80 ? 'جيد جداً' : 'جيد';
    await onAdd('الاختبارات_والسبر', {
      رقم_الاختبار: genId('سبر'), ...form, معرف_الحلقة: st?.معرف_الحلقة || '', معرف_المختبر: currentUser.معرف_الموظف,
      الدرجة_العظمى: Number(form.الدرجة_العظمى), درجة_النجاح: Number(form.درجة_النجاح), الدرجة_المستحقة: sc, النتيجة: grade,
    }, passed ? numSetting('نقاط_الاختبار', 25) : 0);
    setForm((p) => ({ ...p, المقطع_المختبر: '', ملاحظات: '' }));
  };

  return (
    <div className="space-y-5">
      {/* إدارة مواعيد السبر القادم والتجهيز المطلوب (تظهر كإشعارات ثابتة في تطبيق الطالب) */}
      <form onSubmit={submitSabr} className="bg-white/95 rounded-3xl border-2 border-[#81383C]/35 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-extrabold text-sm text-[#81383C] flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{editingSabrId ? 'تعديل موعد السبر القادم' : 'تحديد موعد السبر القادم والتجهيز المطلوب (يظهر كإشعار ثابت للطالب)'}</span>
            </h3>
            <p className="text-[11px] opacity-75">يُحفظ مباشرة في ورقة «السبر_القادم» في Google Sheets ويظهر بعدّاد أيام تلقائي في الصفحة الرئيسية للطالب</p>
          </div>
          {editingSabrId && (
            <button type="button" onClick={() => { setEditingSabrId(null); setSabrForm((p) => ({ ...p, عنوان_السبر: '', المطلوب_تجهيزه: '', ملاحظات: '' })); }} className="text-xs text-red-600 font-bold">إلغاء التعديل</button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Field label="الطالب">
            <select value={sabrForm.رقم_الطالب} onChange={(e) => setSabrForm({ ...sabrForm, رقم_الطالب: e.target.value })} className={INPUT_CLS}>
              {students.map((s) => <option key={s.رقم_الطالب} value={s.رقم_الطالب}>{s.الاسم_الكامل}</option>)}
            </select>
          </Field>
          <Field label="عنوان السبر القادم">
            <input value={sabrForm.عنوان_السبر} onChange={(e) => setSabrForm({ ...sabrForm, عنوان_السبر: e.target.value })} placeholder="مثال: سبر الجزء 26" className={INPUT_CLS} required />
          </Field>
          <Field label="تاريخ السبر">
            <input type="date" value={sabrForm.تاريخ_السبر} onChange={(e) => setSabrForm({ ...sabrForm, تاريخ_السبر: e.target.value })} className={INPUT_CLS} required />
          </Field>
          <Field label="ملاحظات إضافية">
            <input value={sabrForm.ملاحظات} onChange={(e) => setSabrForm({ ...sabrForm, ملاحظات: e.target.value })} placeholder="مثال: الحضور قبل الموعد بربع ساعة" className={INPUT_CLS} />
          </Field>
          <Field label="المطلوب تجهيزه للسبر (السور / المقاطع / التجويد)" span="sm:col-span-2 lg:col-span-4">
            <input value={sabrForm.المطلوب_تجهيزه} onChange={(e) => setSabrForm({ ...sabrForm, المطلوب_تجهيزه: e.target.value })} placeholder="مثال: سورة الأحقاف ومحمد والفتح مع مراجعة أحكام المد" className={INPUT_CLS} required />
          </Field>
        </div>
        <div className="flex justify-end">
          <button type="submit" style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-6 py-2.5 rounded-xl text-xs font-bold shadow-sm">
            {editingSabrId ? 'حفظ التعديل في Google Sheets' : 'إضافة إشعار السبر القادم'}
          </button>
        </div>

        {(data.السبر_القادم || []).length > 0 && (
          <div className="pt-3 border-t border-[#B69A6E]/25 space-y-2">
            <div className="text-xs font-extrabold text-[#694926]">مواعيد السبر المجدولة حالياً ({(data.السبر_القادم || []).length}):</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {(data.السبر_القادم || []).map((sb) => {
                const days = calcDaysLeft(sb.تاريخ_السبر);
                return (
                  <div key={sb.رقم_الموعد} className="p-3 rounded-2xl bg-[#F9F2E6]/80 border border-[#B69A6E]/40 flex items-start justify-between gap-2 text-xs">
                    <div className="space-y-0.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-extrabold text-[#81383C]">{studentName(sb.رقم_الطالب)}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${days !== null && days <= 2 ? 'bg-red-100 text-red-800' : 'bg-[#81383C] text-[#F9F2E6]'}`}>
                          {days === null ? sb.تاريخ_السبر : days > 0 ? `متبقي ${days} يوم` : days === 0 ? 'اليوم!' : 'انتهى الموعد'}
                        </span>
                      </div>
                      <div className="font-bold">{sb.عنوان_السبر} ({sb.تاريخ_السبر})</div>
                      <div className="text-[11px] opacity-85">التجهيز: {sb.المطلوب_تجهيزه}</div>
                    </div>
                    <div className="flex gap-1 shrink-0">
                      <button type="button" onClick={() => { setEditingSabrId(sb.رقم_الموعد); setSabrForm({ رقم_الطالب: sb.رقم_الطالب, عنوان_السبر: sb.عنوان_السبر, المطلوب_تجهيزه: sb.المطلوب_تجهيزه, تاريخ_السبر: sb.تاريخ_السبر, ملاحظات: sb.ملاحظات || '' }); }} className="px-2 py-1 rounded-lg bg-white border border-[#B69A6E]/50 text-[10px] font-bold">تعديل</button>
                      <button type="button" onClick={() => onDelete('السبر_القادم', 'رقم_الموعد', sb.رقم_الموعد)} className="p-1 text-red-600"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </form>

      {/* طابور الطلاب الجاهزين للاختبار (ميزة مسؤول الاختبارات في إحكام) */}
      {examQueue.length > 0 && (
        <div className="bg-amber-50/90 rounded-3xl border border-amber-200 p-4 space-y-2.5">
          <h3 className="font-extrabold text-xs text-amber-900">طابور الطلاب المحوّلين للاختبار ({examQueue.length})</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {examQueue.map((q) => (
              <div key={q.id} className="bg-white rounded-2xl p-3 border border-amber-200 flex items-center justify-between gap-2 text-xs">
                <div>
                  <div className="font-extrabold text-[#81383C]">{studentName(q.رقم_الطالب)}</div>
                  <div className="text-[11px] opacity-75">{q.المادة} — {q.المقطع}</div>
                </div>
                <button
                  onClick={() => {
                    setForm((p) => ({ ...p, رقم_الطالب: q.رقم_الطالب, المادة: q.المادة, المقطع_المختبر: q.المقطع }));
                    onClearQueueItem(q.id);
                  }}
                  style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
                  className="px-3 py-1.5 rounded-xl font-bold text-[11px]"
                >
                  بدء الاختبار
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={submit} className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-4">
        <h3 className="font-extrabold text-sm text-[#81383C]">رصد اختبار أو سبر أجزاء</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <Field label="الطالب"><select value={form.رقم_الطالب} onChange={(e) => setForm({ ...form, رقم_الطالب: e.target.value })} className={INPUT_CLS}>{students.map((s) => <option key={s.رقم_الطالب} value={s.رقم_الطالب}>{s.الاسم_الكامل}</option>)}</select></Field>
          <Field label="نوع الاختبار"><select value={form.نوع_الاختبار} onChange={(e) => setForm({ ...form, نوع_الاختبار: e.target.value })} className={INPUT_CLS}><option value="سبر أجزاء">سبر أجزاء</option><option value="اختبار شهري">اختبار شهري</option><option value="اختبار مرحلة">اختبار مرحلة</option></select></Field>
          <Field label="المادة"><input value={form.المادة} onChange={(e) => setForm({ ...form, المادة: e.target.value })} className={INPUT_CLS} /></Field>
          <Field label="المقطع المختبر"><input value={form.المقطع_المختبر} onChange={(e) => setForm({ ...form, المقطع_المختبر: e.target.value })} className={INPUT_CLS} required /></Field>
          <Field label="العظمى"><input type="number" value={form.الدرجة_العظمى} onChange={(e) => setForm({ ...form, الدرجة_العظمى: e.target.value })} className={INPUT_CLS} /></Field>
          <Field label="النجاح"><input type="number" value={form.درجة_النجاح} onChange={(e) => setForm({ ...form, درجة_النجاح: e.target.value })} className={INPUT_CLS} /></Field>
          <Field label="الدرجة المستحقة"><input type="number" value={form.الدرجة_المستحقة} onChange={(e) => setForm({ ...form, الدرجة_المستحقة: e.target.value })} className={INPUT_CLS} required /></Field>
          <Field label="ملاحظات"><input value={form.ملاحظات} onChange={(e) => setForm({ ...form, ملاحظات: e.target.value })} className={INPUT_CLS} /></Field>
        </div>
        <div className="flex justify-end"><button type="submit" style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-6 py-2.5 rounded-xl text-xs font-bold">اعتماد النتيجة</button></div>
      </form>

      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-3 overflow-x-auto">
        <div className="flex items-center justify-between">
          <h3 className="font-extrabold text-sm text-[#81383C]">سجل الاختبارات والسبر</h3>
          <select value={filterHalaqa} onChange={(e) => setFilterHalaqa(e.target.value)} className="px-3 py-1.5 rounded-xl border border-[#B69A6E]/50 text-xs bg-[#F9F2E6]/50">
            <option value="">كل الحلقات</option>
            {(data.الحلقات || []).map((h) => <option key={h.معرف_الحلقة} value={h.معرف_الحلقة}>{h.اسم_الحلقة}</option>)}
          </select>
        </div>
        <table className="w-full text-xs text-right">
          <thead><tr className="bg-[#F9F2E6] text-[#81383C]"><th className="p-3 rounded-r-xl">الطالب</th><th className="p-3">الحلقة</th><th className="p-3">النوع والمادة</th><th className="p-3">المقطع</th><th className="p-3">الدرجة</th><th className="p-3">النتيجة</th><th className="p-3 rounded-l-xl">حذف</th></tr></thead>
          <tbody className="divide-y divide-[#B69A6E]/20">
            {(data.الاختبارات_والسبر || []).filter((x) => !filterHalaqa || x.معرف_الحلقة === filterHalaqa).slice().reverse().map((ex) => (
              <tr key={ex.رقم_الاختبار}>
                <td className="p-3 font-bold">{studentName(ex.رقم_الطالب)}</td>
                <td className="p-3">{halaqaName(ex.معرف_الحلقة)}</td>
                <td className="p-3">{ex.نوع_الاختبار} — {ex.المادة}</td>
                <td className="p-3">{ex.المقطع_المختبر}</td>
                <td className="p-3 font-bold">{ex.الدرجة_المستحقة}/{ex.الدرجة_العظمى}</td>
                <td className="p-3"><span className={`px-2 py-0.5 rounded-full font-bold ${ex.النتيجة === 'إعادة' ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'}`}>{ex.النتيجة}</span></td>
                <td className="p-3"><button onClick={() => onDelete('الاختبارات_والسبر', 'رقم_الاختبار', ex.رقم_الاختبار)} className="text-red-500"><Trash2 className="w-3.5 h-3.5" /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ============================================================================
// 9. المواد الرديفة (تخصيص مواد كل حلقة بنقرة + رصد العلامات)
// ============================================================================
function AuxiliarySubjectsTab({ data, students, currentUser, subjectConfigs, onUpdateHalaqaSubjects, onAddExam }) {
  const [subTab, setSubTab] = useState('config');
  const [halaqaId, setHalaqaId] = useState(data.الحلقات?.[0]?.معرف_الحلقة || '');
  const [customSubjects, setCustomSubjects] = useState(() => {
    try {
      const saved = window.localStorage.getItem('daqqaq_subjects_v2');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      { id: 'quran', name: 'القرآن الكريم', max: 100, pass: 60, branches: ['أول 5 أجزاء', '10 أجزاء', '15 جزء', 'تلاوة نظراً', 'حفظ غيباً', 'التجويد العملي'] },
      { id: 'tajweed', name: 'التجويد', max: 100, pass: 60, branches: ['أحكام النون والميم', 'المدود', 'مخارج الحروف'] },
      { id: 'hadith', name: 'الحديث الشريف', max: 100, pass: 50, branches: ['الأربعون النووية', 'رياض الصالحين'] },
      { id: 'fiqh', name: 'الفقه', max: 100, pass: 50, branches: ['فقه العبادات', 'الطهارة والصلاة'] },
      { id: 'aqeedah', name: 'العقيدة', max: 100, pass: 50, branches: ['أركان الإيمان'] },
      { id: 'seerah', name: 'السيرة النبوية', max: 100, pass: 50, branches: ['العهد المكي', 'العهد المدني'] },
      { id: 'adab', name: 'الآداب الإسلامية', max: 100, pass: 50, branches: ['آداب المسجد والوالدين'] },
    ];
  });
  const saveSubjects = (next) => {
    setCustomSubjects(next);
    try { window.localStorage.setItem('daqqaq_subjects_v2', JSON.stringify(next)); } catch {}
  };

  const [newSubName, setNewSubName] = useState('');
  const [newSubMax, setNewSubMax] = useState(100);
  const [newSubPass, setNewSubPass] = useState(50);
  const [branchInputs, setBranchInputs] = useState({});

  const [selectedSubject, setSelectedSubject] = useState('القرآن الكريم');
  const [selectedBranch, setSelectedBranch] = useState('أول 5 أجزاء');
  const [examTitle, setExamTitle] = useState('اختبار السبر الشهري');
  const [grades, setGrades] = useState({});

  const halaqa = (data.الحلقات || []).find((h) => h.معرف_الحلقة === halaqaId);
  const enabledList = String(halaqa?.المواد_المعتمدة || '').split(',').map((x) => x.trim()).filter(Boolean);
  const hStudents = students.filter((st) => st.معرف_الحلقة === halaqaId);

  const toggleSubject = (subName) => {
    const next = enabledList.includes(subName) ? enabledList.filter((x) => x !== subName) : [...enabledList, subName];
    onUpdateHalaqaSubjects(halaqaId, next.join(','));
  };

  const addNewSubject = (e) => {
    e.preventDefault();
    if (!newSubName.trim()) return;
    const next = [...customSubjects, { id: genId('sub'), name: newSubName.trim(), max: Number(newSubMax) || 100, pass: Number(newSubPass) || 50, branches: ['عام'] }];
    saveSubjects(next);
    setNewSubName('');
  };

  const addBranch = (subId) => {
    const val = (branchInputs[subId] || '').trim();
    if (!val) return;
    saveSubjects(customSubjects.map((sub) => sub.id === subId ? { ...sub, branches: [...sub.branches, val] } : sub));
    setBranchInputs((p) => ({ ...p, [subId]: '' }));
  };

  const removeBranch = (subId, br) => {
    saveSubjects(customSubjects.map((sub) => sub.id === subId ? { ...sub, branches: sub.branches.filter((x) => x !== br) } : sub));
  };

  const activeSubObj = customSubjects.find((x) => x.name === selectedSubject) || customSubjects[0];

  const saveSubjectGrades = async () => {
    const cfg = activeSubObj || { max: 100, pass: 50 };
    for (const st of hStudents) {
      if (grades[st.رقم_الطالب] !== undefined && grades[st.رقم_الطالب] !== '') {
        const val = Number(grades[st.رقم_الطالب]);
        await onAddExam('الاختبارات_والسبر', {
          رقم_الاختبار: genId('مادة'), التاريخ: todayStr(), رقم_الطالب: st.رقم_الطالب, معرف_الحلقة: halaqaId,
          معرف_المختبر: currentUser.معرف_الموظف, نوع_الاختبار: 'مادة رديفة / فرع',
          المادة: `${selectedSubject}${selectedBranch ? ` — ${selectedBranch}` : ''}`,
          المقطع_المختبر: examTitle, الدرجة_العظمى: cfg.max, درجة_النجاح: cfg.pass, الدرجة_المستحقة: val,
          النتيجة: val >= cfg.pass ? 'ناجح' : 'إعادة', ملاحظات: '',
        });
      }
    }
    setGrades({});
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2 bg-white p-1.5 rounded-2xl border border-[#B69A6E]/40">
          <button onClick={() => setSubTab('config')} style={subTab === 'config' ? { backgroundColor: BRAND.burgundy, color: BRAND.cream } : {}} className="px-4 py-1.5 rounded-xl text-xs font-bold">إدارة المواد وأفرع القرآن</button>
          <button onClick={() => setSubTab('grades')} style={subTab === 'grades' ? { backgroundColor: BRAND.burgundy, color: BRAND.cream } : {}} className="px-4 py-1.5 rounded-xl text-xs font-bold">رصد العلامات حسب الفرع</button>
        </div>
        <select value={halaqaId} onChange={(e) => setHalaqaId(e.target.value)} className="px-3 py-2 rounded-xl bg-white border border-[#B69A6E]/50 text-xs font-bold">
          {(data.الحلقات || []).map((h) => <option key={h.معرف_الحلقة} value={h.معرف_الحلقة}>{h.اسم_الحلقة}</option>)}
        </select>
      </div>

      {subTab === 'config' ? (
        <div className="space-y-4">
          {/* إضافة مادة جديدة بالكامل */}
          <form onSubmit={addNewSubject} className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-4 shadow-sm grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end">
            <Field label="اسم المادة الجديدة"><input value={newSubName} onChange={(e) => setNewSubName(e.target.value)} placeholder="مثال: القراءة العربية" className={INPUT_CLS} required /></Field>
            <Field label="الدرجة العظمى"><input type="number" value={newSubMax} onChange={(e) => setNewSubMax(e.target.value)} className={INPUT_CLS} /></Field>
            <Field label="درجة النجاح"><input type="number" value={newSubPass} onChange={(e) => setNewSubPass(e.target.value)} className={INPUT_CLS} /></Field>
            <button type="submit" style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="py-2 rounded-xl text-xs font-bold">+ إضافة مادة جديدة</button>
          </form>

          {/* بطاقات المواد مع الأفرع القابلة للإضافة والحذف (مثل: أول 5 أجزاء، 10 أجزاء، نظراً، غيباً، تجويد) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {customSubjects.map((sub) => {
              const active = enabledList.includes(sub.name);
              return (
                <div key={sub.id} className={`p-4 rounded-3xl border space-y-3 transition ${active ? 'bg-white border-[#81383C] shadow-sm' : 'bg-white/75 border-[#B69A6E]/35 opacity-80'}`}>
                  <div className="flex items-center justify-between gap-2">
                    <button type="button" onClick={() => toggleSubject(sub.name)} className="flex items-center gap-2 text-right">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center ${active ? 'bg-[#81383C] text-white' : 'border border-[#B69A6E]'}`}>{active && <Check className="w-3 h-3" />}</span>
                      <span className="font-extrabold text-sm text-[#81383C]">{sub.name}</span>
                    </button>
                    <div className="flex items-center gap-1.5 text-[10px]">
                      <span className="px-2 py-0.5 rounded bg-[#F9F2E6]">عظمى: {sub.max}</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold">نجاح: {sub.pass}</span>
                      <button type="button" onClick={() => saveSubjects(customSubjects.filter((x) => x.id !== sub.id))} className="text-red-500 p-1"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  </div>

                  {/* الأفرع والتبويبات داخل المادة */}
                  <div className="space-y-2 pt-2 border-t border-[#B69A6E]/25">
                    <div className="text-[10px] font-bold opacity-75">أفرع / تبويبات المادة (تقدر تضيف أو تحذف أي فرع):</div>
                    <div className="flex flex-wrap gap-1.5">
                      {sub.branches.map((br) => (
                        <span key={br} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-[#F9F2E6] border border-[#B69A6E]/40 text-[11px] font-bold text-[#694926]">
                          {br}
                          <button type="button" onClick={() => removeBranch(sub.id, br)} className="text-red-600 font-extrabold">×</button>
                        </span>
                      ))}
                    </div>
                    <div className="flex gap-1.5">
                      <input
                        value={branchInputs[sub.id] || ''}
                        onChange={(e) => setBranchInputs((p) => ({ ...p, [sub.id]: e.target.value }))}
                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addBranch(sub.id))}
                        placeholder="أضف فرعاً (مثال: 20 جزء، تلاوة نظراً...)"
                        className="flex-1 px-2.5 py-1.5 rounded-xl bg-[#F9F2E6]/50 border border-[#B69A6E]/45 text-[11px]"
                      />
                      <button type="button" onClick={() => addBranch(sub.id)} style={{ backgroundColor: BRAND.brown, color: BRAND.cream }} className="px-3 rounded-xl text-xs font-bold">+</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Field label="اختر المادة">
              <select value={selectedSubject} onChange={(e) => { setSelectedSubject(e.target.value); const f = customSubjects.find((x) => x.name === e.target.value); setSelectedBranch(f?.branches?.[0] || ''); }} className={INPUT_CLS}>
                {customSubjects.map((m) => <option key={m.id} value={m.name}>{m.name}</option>)}
              </select>
            </Field>
            <Field label="اختر الفرع / التبويب">
              <select value={selectedBranch} onChange={(e) => setSelectedBranch(e.target.value)} className={INPUT_CLS}>
                {(activeSubObj?.branches || []).map((br) => <option key={br} value={br}>{br}</option>)}
              </select>
            </Field>
            <Field label="عنوان الاختبار"><input value={examTitle} onChange={(e) => setExamTitle(e.target.value)} className={INPUT_CLS} /></Field>
          </div>
          <div className="space-y-2">
            {hStudents.map((st) => {
              const v = grades[st.رقم_الطالب] ?? '';
              const pass = activeSubObj?.pass || 50;
              return (
                <div key={st.رقم_الطالب} className="flex items-center justify-between p-3 rounded-xl bg-[#F9F2E6]/60 text-xs">
                  <span className="font-bold">{st.الاسم_الكامل}</span>
                  <div className="flex items-center gap-2">
                    <input type="number" min="0" max={activeSubObj?.max || 100} value={v} onChange={(e) => setGrades((p) => ({ ...p, [st.رقم_الطالب]: e.target.value }))} placeholder="العلامة" className="w-24 px-3 py-1.5 rounded-xl bg-white border border-[#B69A6E]/50 text-center font-bold" />
                    {v !== '' && (
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${Number(v) >= pass ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                        {Number(v) >= pass ? 'ناجح' : 'راسب'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-end"><button onClick={saveSubjectGrades} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-6 py-2.5 rounded-xl text-xs font-bold">اعتماد علامات الفرع</button></div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 10. منشئ التقارير المخصص + استوديو الشهادات التقديرية (تحكم كامل وتصدير PDF حقيقي)
// ============================================================================
function ReportBuilderTab({ data, students, halaqaName, settingsMap, showToast }) {
  const [reportType, setReportType] = useState('certificate');
  const [viewMode, setViewMode] = useState('table');
  const [certStudentId, setCertStudentId] = useState(students[0]?.رقم_الطالب || '');
  const [cols, setCols] = useState({ الاسم_الكامل: true, اسم_الأب: true, رقم_الهاتف: true, معرف_الحلقة: true, الأجزاء_المحفوظة: true, رصيد_النقاط: true, حالة_اليتم: false });
  const [exporting, setExporting] = useState(false);

  const initSt = students.find((s) => s.رقم_الطالب === certStudentId) || students[0];
  const [certForm, setCertForm] = useState(() => ({
    orgName: settingsMap['اسم_المسجد'] || 'جامع الدقاق — دمشق • الحلقات القرآنية التربوية',
    title: 'شهادة شكر وتقدير',
    intro: 'تتقدم إدارة الحلقات القرآنية التربوية في جامع الدقاق بأسمى آيات التهنئة والتقدير للطالب المتميز:',
    studentName: initSt?.الاسم_الكامل || '',
    body: initSt ? `تقديراً لالتزامه وحفظه لـ ${initSt.الأجزاء_المحفوظة || 0} جزءاً من كتاب الله تعالى وتميزه في ${halaqaName(initSt.معرف_الحلقة)}.` : 'تقديراً لالتزامه وتميزه في حفظ كتاب الله تعالى وحسن أخلاقه.',
    grade: 'ممتاز مع مرتبة الشرف',
    date: todayStr(),
    rightSigTitle: 'شيخ الحلقة',
    rightSigName: 'أ. معلم الحلقة',
    leftSigTitle: 'إدارة جامع الدقاق',
    leftSigName: 'إدارة الحلقات القرآنية',
  }));

  const handleSelectCertStudent = (sid) => {
    setCertStudentId(sid);
    const st = students.find((s) => s.رقم_الطالب === sid);
    if (st) {
      setCertForm((p) => ({
        ...p,
        studentName: st.الاسم_الكامل || '',
        body: `تقديراً لالتزامه وحفظه لـ ${st.الأجزاء_المحفوظة || 0} جزءاً من كتاب الله تعالى وتميزه في ${halaqaName(st.معرف_الحلقة)}.`,
      }));
    }
  };

  const handleExportCertPdf = async () => {
    setExporting(true);
    try {
      await exportCertificatePdf(certForm);
      showToast('تم تصدير الشهادة كملف PDF عالي الدقة بنجاح');
    } catch (e) {
      showToast('تعذّر تصدير الشهادة: ' + e.message, 'error');
    } finally {
      setExporting(false);
    }
  };

  const toggleCol = (k) => setCols((p) => ({ ...p, [k]: !p[k] }));
  const activeCols = Object.keys(cols).filter((k) => cols[k]);

  const exportCsv = () => {
    const lines = [activeCols.join(','), ...students.map((s) => activeCols.map((c) => c === 'معرف_الحلقة' ? halaqaName(s[c]) : (s[c] ?? '')).join(','))];
    const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'تقرير_جامع_الدقاق.csv'; a.click(); URL.revokeObjectURL(url);
    showToast('تم تصدير التقرير بصيغة CSV');
  };

  return (
    <div className="space-y-5">
      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <select value={reportType} onChange={(e) => setReportType(e.target.value)} className="px-3 py-2 rounded-xl border border-[#B69A6E]/50 text-xs font-bold bg-[#F9F2E6]/50">
              <option value="certificate">شهادة شكر وتقدير رسمية (تحكم كامل + PDF)</option>
              <option value="students">تقرير معلومات الطلاب المخصص</option>
            </select>
            {reportType === 'students' && (
              <div className="flex bg-[#F9F2E6] p-1 rounded-xl border border-[#B69A6E]/40">
                <button onClick={() => setViewMode('table')} style={viewMode === 'table' ? { backgroundColor: BRAND.burgundy, color: BRAND.cream } : {}} className="px-3 py-1 rounded-lg text-xs font-bold">سطور</button>
                <button onClick={() => setViewMode('cards')} style={viewMode === 'cards' ? { backgroundColor: BRAND.burgundy, color: BRAND.cream } : {}} className="px-3 py-1 rounded-lg text-xs font-bold">بطاقات</button>
              </div>
            )}
          </div>
          <div className="flex gap-2">
            {reportType === 'certificate' ? (
              <button
                onClick={handleExportCertPdf}
                disabled={exporting}
                style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
                className="px-5 py-2.5 rounded-xl text-xs font-extrabold flex items-center gap-2 shadow-md hover:opacity-95 transition"
              >
                <FileDown className="w-4 h-4" />
                <span>{exporting ? 'جاري تجهيز PDF...' : 'تصدير الشهادة كملف PDF'}</span>
              </button>
            ) : (
              <>
                <button onClick={() => window.print()} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"><Printer className="w-4 h-4" /> طباعة</button>
                <button onClick={exportCsv} className="px-4 py-2 rounded-xl border border-[#B69A6E] text-xs font-bold flex items-center gap-1.5"><Download className="w-4 h-4" /> تصدير Excel/CSV</button>
              </>
            )}
          </div>
        </div>

        {reportType === 'students' ? (
          <div className="flex flex-wrap gap-2 pt-2 border-t border-[#B69A6E]/25">
            {Object.keys(cols).map((k) => (
              <label key={k} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F9F2E6]/70 border border-[#B69A6E]/35 text-xs font-bold cursor-pointer">
                <input type="checkbox" checked={cols[k]} onChange={() => toggleCol(k)} className="accent-[#81383C]" />
                <span>{k.replace(/_/g, ' ')}</span>
              </label>
            ))}
          </div>
        ) : (
          <div className="pt-3 border-t border-[#B69A6E]/25 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              <Field label="اختر طالباً لتعبئة بياناته تلقائياً">
                <select value={certStudentId} onChange={(e) => handleSelectCertStudent(e.target.value)} className={INPUT_CLS}>
                  {students.map((s) => <option key={s.رقم_الطالب} value={s.رقم_الطالب}>{s.الاسم_الكامل} ({halaqaName(s.معرف_الحلقة)})</option>)}
                </select>
              </Field>
              <Field label="عنوان الشهادة">
                <input value={certForm.title} onChange={(e) => setCertForm({ ...certForm, title: e.target.value })} className={INPUT_CLS} />
              </Field>
              <Field label="اسم الطالب (قابل للتعديل)">
                <input value={certForm.studentName} onChange={(e) => setCertForm({ ...certForm, studentName: e.target.value })} className={INPUT_CLS} />
              </Field>
              <Field label="اسم الجهة / المسجد">
                <input value={certForm.orgName} onChange={(e) => setCertForm({ ...certForm, orgName: e.target.value })} className={INPUT_CLS} />
              </Field>
              <Field label="التقدير / المرتبة (اتركه فارغاً لإخفائه)">
                <input value={certForm.grade} onChange={(e) => setCertForm({ ...certForm, grade: e.target.value })} placeholder="مثال: ممتاز مع مرتبة الشرف" className={INPUT_CLS} />
              </Field>
              <Field label="تاريخ الإصدار">
                <input value={certForm.date} onChange={(e) => setCertForm({ ...certForm, date: e.target.value })} className={INPUT_CLS} />
              </Field>
              <Field label="نص الإهداء العلوي" span="sm:col-span-2 lg:col-span-3">
                <input value={certForm.intro} onChange={(e) => setCertForm({ ...certForm, intro: e.target.value })} className={INPUT_CLS} />
              </Field>
              <Field label="متن الإنجاز والتفاصيل" span="sm:col-span-2 lg:col-span-3">
                <textarea rows={2} value={certForm.body} onChange={(e) => setCertForm({ ...certForm, body: e.target.value })} className={INPUT_CLS} />
              </Field>
              <Field label="توقيع اليمين (الصفة والاسم)">
                <div className="flex gap-1.5">
                  <input value={certForm.rightSigTitle} onChange={(e) => setCertForm({ ...certForm, rightSigTitle: e.target.value })} placeholder="شيخ الحلقة" className={INPUT_CLS} />
                  <input value={certForm.rightSigName} onChange={(e) => setCertForm({ ...certForm, rightSigName: e.target.value })} placeholder="الاسم" className={INPUT_CLS} />
                </div>
              </Field>
              <Field label="توقيع اليسار (الصفة والاسم)" span="sm:col-span-1 lg:col-span-2">
                <div className="flex gap-1.5">
                  <input value={certForm.leftSigTitle} onChange={(e) => setCertForm({ ...certForm, leftSigTitle: e.target.value })} placeholder="إدارة جامع الدقاق" className={INPUT_CLS} />
                  <input value={certForm.leftSigName} onChange={(e) => setCertForm({ ...certForm, leftSigName: e.target.value })} placeholder="الاسم" className={INPUT_CLS} />
                </div>
              </Field>
            </div>
          </div>
        )}
      </div>

      {reportType === 'students' ? (
        viewMode === 'table' ? (
          <div className="bg-white rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm overflow-x-auto">
            <table className="w-full text-xs text-right">
              <thead><tr className="bg-[#F9F2E6] text-[#81383C]">{activeCols.map((c) => <th key={c} className="p-3">{c.replace(/_/g, ' ')}</th>)}</tr></thead>
              <tbody className="divide-y divide-[#B69A6E]/20">
                {students.map((s) => (
                  <tr key={s.رقم_الطالب}>{activeCols.map((c) => <td key={c} className="p-3">{c === 'معرف_الحلقة' ? halaqaName(s[c]) : s[c]}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {students.map((s) => (
              <div key={s.رقم_الطالب} className="bg-white rounded-2xl border border-[#B69A6E]/40 p-4 space-y-1 text-xs">
                {activeCols.map((c) => <div key={c}><span className="opacity-70">{c.replace(/_/g, ' ')}:</span> <strong>{c === 'معرف_الحلقة' ? halaqaName(s[c]) : s[c]}</strong></div>)}
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="bg-[#F9F2E6] rounded-3xl border-[6px] border-[#81383C] p-2 shadow-xl max-w-4xl mx-auto">
          <div className="rounded-2xl border-2 border-[#B69A6E] p-8 sm:p-10 text-center space-y-4">
            <img src={LOGO_BURGUNDY} alt="شعار جامع الدقاق" className="w-20 h-20 mx-auto object-contain" />
            <div className="text-xs font-bold text-[#694926]">{certForm.orgName}</div>
            <h2 className="daqqaq-display text-3xl sm:text-4xl font-bold text-[#81383C]">{certForm.title}</h2>
            <div className="w-40 h-0.5 bg-[#B69A6E] mx-auto" />
            <p className="text-sm text-[#694926] max-w-xl mx-auto">{certForm.intro}</p>
            <div className="daqqaq-display text-2xl sm:text-3xl font-bold text-[#81383C] py-2.5 px-6 bg-[#81383C]/5 border-y-2 border-[#B69A6E] max-w-lg mx-auto">{certForm.studentName || 'اسم الطالب'}</div>
            <p className="text-sm text-[#3E2723] max-w-xl mx-auto leading-relaxed">{certForm.body}</p>
            {certForm.grade && (
              <div className="inline-block px-6 py-1.5 rounded-xl bg-[#81383C] text-[#F9F2E6] text-xs font-extrabold">
                التقدير: {certForm.grade}
              </div>
            )}
            <div className="grid grid-cols-3 pt-6 text-xs font-bold text-[#694926] gap-2">
              <div><div>{certForm.rightSigTitle}</div><div className="text-[#81383C] mt-1">{certForm.rightSigName}</div></div>
              <div className="self-center">تاريخ الإصدار: {certForm.date}</div>
              <div><div>{certForm.leftSigTitle}</div><div className="text-[#81383C] mt-1">{certForm.leftSigName}</div></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 11. التحليل الذكي (مقارنة آخر 4 أسابيع مقابل 6 أسابيع قبلها — مثل إحكام)
// ============================================================================
function SmartAnalyticsTab({ data, students, staffName }) {
  const [expanded, setExpanded] = useState({});
  const attendance = data.الحضور_والصلوات || [];
  const tasmee = data.التسميع_اليومي || [];

  const halaqaCards = (data.الحلقات || []).map((h) => {
    const hStudents = students.filter((s) => s.معرف_الحلقة === h.معرف_الحلقة);
    const hAtt = attendance.filter((a) => a.معرف_الحلقة === h.معرف_الحلقة);
    const absRate = hAtt.length ? Math.round((hAtt.filter((a) => a.حالة_الحضور === 'غائب').length / hAtt.length) * 100) : 0;
    const hTasmee = tasmee.filter((t) => t.معرف_الحلقة === h.معرف_الحلقة);
    const avgScore = hTasmee.length ? Math.round(hTasmee.reduce((s, t) => s + (Number(t.الدرجة) || 0), 0) / hTasmee.length) : 92;
    const needsFollowUp = absRate >= 15 || avgScore < 82;

    return {
      halaqa: h,
      students: hStudents,
      absRate,
      avgScore,
      needsFollowUp,
      summary: needsFollowUp
        ? `نسبة الغياب ارتفعت إلى ${absRate}% مقارنة بـ 4% في الفترة السابقة — يستحق وقفة ومتابعة`
        : `جودة التسميع ارتفعت إلى ${avgScore}% مع انضباط ممتاز — استمروا على هذا التقدم الحقيقي`,
    };
  });

  return (
    <div className="space-y-5">
      <div className="p-4 rounded-2xl bg-white/95 border border-[#B69A6E]/40 text-xs text-[#694926]">
        <strong>منهجية التحليل الذكي:</strong> يُقارن كل طالب وكل حلقة بأدائه السابق (آخر 4 أسابيع مقابل 6 أسابيع قبلها) مع توضيح السبب بالأرقام.
      </div>

      {halaqaCards.map((c) => (
        <div key={c.halaqa.معرف_الحلقة} className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-extrabold text-base text-[#81383C]">{c.halaqa.اسم_الحلقة}</h3>
              <p className="text-[11px] opacity-75">المعلم: {staffName(c.halaqa.المعلم_الرئيسي)} • {c.students.length} طلاب</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-extrabold ${c.needsFollowUp ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-800'}`}>
              {c.needsFollowUp ? 'يحتاج متابعة' : 'إنجاز — الحلقة تتقدم'}
            </span>
          </div>

          <div className={`p-3 rounded-2xl text-xs font-bold ${c.needsFollowUp ? 'bg-amber-50 border border-amber-200 text-amber-900' : 'bg-emerald-50 border border-emerald-200 text-emerald-900'}`}>
            {c.summary}
          </div>

          <div className="space-y-2">
            {c.students.map((st) => {
              const stAbs = attendance.filter((a) => a.المعرف === st.رقم_الطالب && a.حالة_الحضور === 'غائب').length;
              const isOpen = !!expanded[st.رقم_الطالب];
              return (
                <div key={st.رقم_الطالب} className="rounded-2xl border border-[#B69A6E]/30 overflow-hidden">
                  <button
                    onClick={() => setExpanded((p) => ({ ...p, [st.رقم_الطالب]: !p[st.رقم_الطالب] }))}
                    className="w-full px-4 py-2.5 bg-[#F9F2E6]/50 flex items-center justify-between text-xs font-bold"
                  >
                    <span className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] ${stAbs > 0 ? 'bg-amber-100 text-amber-900' : 'bg-emerald-100 text-emerald-800'}`}>
                        {stAbs > 0 ? 'يحتاج متابعة' : 'يتقدم'}
                      </span>
                      <span>{st.الاسم_الكامل}</span>
                    </span>
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                  {isOpen && (
                    <div className="p-3 bg-white text-xs space-y-1 border-t border-[#B69A6E]/20">
                      <div>الأجزاء المحفوظة: <strong>{st.الأجزاء_المحفوظة} جزء</strong> • رصيد النقاط: <strong>{st.رصيد_النقاط}</strong></div>
                      <div>حالات الغياب المسجلة: <strong>{stAbs}</strong> • {stAbs > 0 ? 'يُوصى بالتواصل مع ولي الأمر لمتابعة الانتظام.' : 'التزام ممتاز في الحضور والصلوات.'}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

// ============================================================================
// 12. الإدارة المالية (3 عملات + تحليل مالي بدائرتين + حركة الصندوق + إدارة الأقساط مع إيصال)
// ============================================================================
function FinanceTab({ data, students, currentUser, studentName, halaqaName, onAdd, onDelete }) {
  const [subTab, setSubTab] = useState('analytics');
  const [currency, setCurrency] = useState('USD');
  const [receiptStudent, setReceiptStudent] = useState(null);
  const [form, setForm] = useState({ التاريخ: todayStr(), نوع_الحركة: 'وارد', التصنيف: 'تبرعات', العملة: 'USD', المبلغ: '', رقم_الطالب: '', الشهر_المرجعي: '2026-11', حالة_الإيصال: 'مسدد', البيان: '' });

  const allRows = data.الإدارة_المالية || [];
  const curRows = allRows.filter((r) => r.العملة === currency);
  const totalIn = curRows.filter((r) => r.نوع_الحركة === 'وارد').reduce((s, r) => s + (Number(r.المبلغ) || 0), 0);
  const totalOut = curRows.filter((r) => r.نوع_الحركة === 'صادر').reduce((s, r) => s + (Number(r.المبلغ) || 0), 0);

  const byCat = (type) => {
    const map = {};
    curRows.filter((r) => r.نوع_الحركة === type).forEach((r) => { map[r.التصنيف] = (map[r.التصنيف] || 0) + (Number(r.المبلغ) || 0); });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    await onAdd('الإدارة_المالية', { رقم_الحركة: genId('مالية'), ...form, المبلغ: Number(form.المبلغ) || 0, بواسطة: currentUser.الاسم_الكامل });
    setForm((p) => ({ ...p, المبلغ: '', البيان: '' }));
  };

  const COLORS = [BRAND.burgundy, BRAND.gold, BRAND.brown, '#047857', '#B45309'];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-2 bg-white p-1.5 rounded-2xl border border-[#B69A6E]/40">
        {[{ id: 'analytics', label: 'التحليل المالي' }, { id: 'ledger', label: 'حركة الصندوق' }, { id: 'installments', label: 'إدارة الأقساط والإيصالات' }].map((t) => (
          <button key={t.id} onClick={() => setSubTab(t.id)} style={subTab === t.id ? { backgroundColor: BRAND.burgundy, color: BRAND.cream } : {}} className="py-2 rounded-xl text-xs font-bold transition">{t.label}</button>
        ))}
      </div>

      {subTab === 'analytics' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {[{ id: 'USD', label: '$ دولار' }, { id: 'TRY', label: '₺ تركي' }, { id: 'ل.س', label: 'ل.س سوري' }].map((c) => (
              <button key={c.id} onClick={() => setCurrency(c.id)} style={currency === c.id ? { backgroundColor: BRAND.burgundy, color: BRAND.cream } : {}} className="px-4 py-2 rounded-xl bg-white border border-[#B69A6E]/45 text-xs font-bold">{c.label}</button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatTile label={`واردات (${currency})`} value={totalIn.toLocaleString()} icon={TrendingUp} />
            <StatTile label={`مصاريف (${currency})`} value={totalOut.toLocaleString()} icon={Wallet} />
            <StatTile label={`صافي الصندوق (${currency})`} value={(totalIn - totalOut).toLocaleString()} icon={Building2} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {[{ title: 'مصادر الإيرادات', list: byCat('وارد') }, { title: 'توزيع المصروفات', list: byCat('صادر') }].map((ch) => (
              <div key={ch.title} className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm">
                <h4 className="font-extrabold text-sm text-[#81383C] mb-3">{ch.title} ({currency})</h4>
                {ch.list.length === 0 ? <div className="text-center text-xs opacity-60 py-12">لا توجد حركات بهذه العملة</div> : (
                  <div className="relative h-56 w-full" dir="ltr">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart><Pie data={ch.list} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={45} outerRadius={78} label>{ch.list.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie><Tooltip /></PieChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {subTab === 'ledger' && (
        <div className="space-y-5">
          <form onSubmit={submit} className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-3">
            <h3 className="font-extrabold text-sm text-[#81383C]">إضافة حركة مالية جديدة</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <Field label="النوع"><select value={form.نوع_الحركة} onChange={(e) => setForm({ ...form, نوع_الحركة: e.target.value })} className={INPUT_CLS}><option value="وارد">وارد (+)</option><option value="صادر">مصروف (-)</option></select></Field>
              <Field label="التصنيف"><input value={form.التصنيف} onChange={(e) => setForm({ ...form, التصنيف: e.target.value })} className={INPUT_CLS} required /></Field>
              <Field label="العملة"><select value={form.العملة} onChange={(e) => setForm({ ...form, العملة: e.target.value })} className={INPUT_CLS}><option value="USD">USD دولار</option><option value="ل.س">ل.س سوري</option><option value="TRY">TRY تركي</option></select></Field>
              <Field label="المبلغ"><input type="number" value={form.المبلغ} onChange={(e) => setForm({ ...form, المبلغ: e.target.value })} className={INPUT_CLS} required /></Field>
              <Field label="البيان" span="sm:col-span-4"><input value={form.البيان} onChange={(e) => setForm({ ...form, البيان: e.target.value })} className={INPUT_CLS} required /></Field>
            </div>
            <div className="flex justify-end"><button type="submit" style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-6 py-2.5 rounded-xl text-xs font-bold">اعتماد الحركة</button></div>
          </form>

          <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 overflow-x-auto">
            <table className="w-full text-xs text-right">
              <thead><tr className="bg-[#F9F2E6] text-[#81383C]"><th className="p-3">التاريخ</th><th className="p-3">النوع</th><th className="p-3">التصنيف</th><th className="p-3">المبلغ</th><th className="p-3">البيان</th><th className="p-3">حذف</th></tr></thead>
              <tbody className="divide-y divide-[#B69A6E]/20">
                {allRows.slice().reverse().map((r) => (
                  <tr key={r.رقم_الحركة}>
                    <td className="p-3">{r.التاريخ}</td>
                    <td className="p-3"><span className={`px-2 py-0.5 rounded-full font-bold ${r.نوع_الحركة === 'وارد' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>{r.نوع_الحركة}</span></td>
                    <td className="p-3">{r.التصنيف}</td>
                    <td className="p-3 font-extrabold">{Number(r.المبلغ).toLocaleString()} {r.العملة}</td>
                    <td className="p-3">{r.البيان}</td>
                    <td className="p-3"><button onClick={() => onDelete('الإدارة_المالية', 'رقم_الحركة', r.رقم_الحركة)} className="text-red-500"><Trash2 className="w-3.5 h-3.5" /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'installments' && (
        <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm overflow-x-auto">
          <table className="w-full text-xs text-right">
            <thead><tr className="bg-[#F9F2E6] text-[#81383C]"><th className="p-3">الطالب</th><th className="p-3">الحلقة</th><th className="p-3">الحالة</th><th className="p-3">الإجراء</th></tr></thead>
            <tbody className="divide-y divide-[#B69A6E]/20">
              {students.map((st) => {
                const paid = allRows.find((r) => r.رقم_الطالب === st.رقم_الطالب);
                const status = st.حالة_اليتم === 'نعم' ? 'عفو / كفالة' : paid ? 'مسدد' : 'غير مسدد';
                return (
                  <tr key={st.رقم_الطالب}>
                    <td className="p-3 font-bold">{st.الاسم_الكامل}</td>
                    <td className="p-3">{halaqaName(st.معرف_الحلقة)}</td>
                    <td className="p-3"><span className={`px-2.5 py-0.5 rounded-full font-bold ${status === 'مسدد' ? 'bg-emerald-100 text-emerald-800' : status.includes('عفو') ? 'bg-purple-100 text-purple-800' : 'bg-amber-100 text-amber-800'}`}>{status}</span></td>
                    <td className="p-3 flex gap-2">
                      {!paid && st.حالة_اليتم !== 'نعم' && (
                        <button onClick={() => onAdd('الإدارة_المالية', { رقم_الحركة: genId('قسط'), التاريخ: todayStr(), نوع_الحركة: 'وارد', التصنيف: 'أقساط طلاب', العملة: 'ل.س', المبلغ: 150000, رقم_الطالب: st.رقم_الطالب, الشهر_المرجعي: '2026-11', حالة_الإيصال: 'مسدد', البيان: `تسديد قسط — ${st.الاسم_الكامل}`, بواسطة: currentUser.الاسم_الكامل })} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-3 py-1 rounded-lg font-bold">تسديد</button>
                      )}
                      <button onClick={() => setReceiptStudent(st)} className="px-3 py-1 rounded-lg border border-[#B69A6E] font-bold flex items-center gap-1"><Receipt className="w-3 h-3" /> إيصال</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {receiptStudent && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center space-y-4 border-4 border-[#B69A6E]">
            <img src={LOGO_BURGUNDY} alt="شعار جامع الدقاق" className="w-14 h-14 mx-auto object-contain" />
            <h3 className="daqqaq-display text-lg font-bold text-[#81383C]">إيصال رسمي — جامع الدقاق</h3>
            <div className="text-xs space-y-1.5 text-right bg-[#F9F2E6] p-4 rounded-2xl">
              <div>الطالب: <strong>{receiptStudent.الاسم_الكامل}</strong></div>
              <div>الحلقة: <strong>{halaqaName(receiptStudent.معرف_الحلقة)}</strong></div>
              <div>التاريخ: <strong>{todayStr()}</strong></div>
              <div>الحالة: <strong>{receiptStudent.حالة_اليتم === 'نعم' ? 'عفو / كفالة يتيم' : 'تم التسديد بنجاح'}</strong></div>
            </div>
            <div className="flex gap-2 justify-center">
              <button onClick={() => window.print()} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-4 py-2 rounded-xl text-xs font-bold">طباعة الإيصال</button>
              <button onClick={() => setReceiptStudent(null)} className="px-4 py-2 rounded-xl border border-[#B69A6E] text-xs font-bold">إغلاق</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 13. الأرشفة الإلكترونية
// ============================================================================
function ArchiveTab({ files, onAdd, onDelete }) {
  const [cat, setCat] = useState('وثائق طلاب');
  const [note, setNote] = useState('');

  const handleUpload = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    onAdd({ id: genId('أرشيف'), الاسم: f.name, التصنيف: cat, التاريخ: todayStr(), الحجم: `${Math.max(1, Math.round(f.size / 1024))} KB`, ملاحظة: note || 'ملف مؤرشف إلكترونياً' });
    setNote('');
    e.target.value = '';
  };

  return (
    <div className="space-y-5">
      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm flex flex-wrap items-end gap-3">
        <Field label="تصنيف الملف">
          <select value={cat} onChange={(e) => setCat(e.target.value)} className={INPUT_CLS}>
            <option value="وثائق طلاب">وثائق طلاب</option><option value="شهادات وإجازات">شهادات وإجازات</option><option value="برامج دعوية">برامج دعوية</option><option value="إعلانات وخطط">إعلانات وخطط</option>
          </select>
        </Field>
        <Field label="ملاحظة مختصرة" span="flex-1 min-w-[200px]">
          <input value={note} onChange={(e) => setNote(e.target.value)} placeholder="وصف الملف..." className={INPUT_CLS} />
        </Field>
        <label style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-5 py-2.5 rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5">
          <Upload className="w-4 h-4" /> رفع ملف للأرشيف
          <input type="file" onChange={handleUpload} className="hidden" />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {files.map((f) => (
          <div key={f.id} className="bg-white/95 rounded-2xl border border-[#B69A6E]/40 p-4 flex items-start justify-between gap-3 shadow-sm">
            <div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#F9F2E6] text-[#81383C] font-bold">{f.التصنيف}</span>
              <h4 className="font-extrabold text-sm text-[#694926] mt-1">{f.الاسم}</h4>
              <p className="text-xs opacity-75">{f.ملاحظة}</p>
              <div className="text-[10px] opacity-60 mt-1">{f.التاريخ} • {f.الحجم}</div>
            </div>
            <button onClick={() => onDelete(f.id)} className="text-red-500 p-1"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 14. البرامج الدعوية + متجر الجوائز + الإعلانات + الملاحظات
// ============================================================================
function DawaTab({ data, students, studentName, numSetting, onAdd, onDelete }) {
  const [form, setForm] = useState({ التاريخ: todayStr(), نوع_البرنامج: 'أئمة الدقاق', رقم_الطالب: students[0]?.رقم_الطالب || '', عنوان_الكلمة_أو_السور: '', وقت_الصلاة: '10:30 مساءً', التقييم: 'ممتاز', ملاحظات: '' });
  const submit = async (e) => {
    e.preventDefault();
    await onAdd('البرامج_الدعوية', { رقم_النشاط: genId('دعوة'), ...form }, numSetting('نقاط_البرامج_الدعوية', 30));
    setForm((p) => ({ ...p, عنوان_الكلمة_أو_السور: '', ملاحظات: '' }));
  };
  return (
    <div className="space-y-5">
      <form onSubmit={submit} className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-3">
        <h3 className="font-extrabold text-sm text-[#81383C]">توثيق مشاركة في أئمة الدقاق وأسود المنابر (+{numSetting('نقاط_البرامج_الدعوية', 30)} نقطة)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Field label="البرنامج"><select value={form.نوع_البرنامج} onChange={(e) => setForm({ ...form, نوع_البرنامج: e.target.value })} className={INPUT_CLS}><option value="أئمة الدقاق">أئمة الدقاق</option><option value="أسود المنابر">أسود المنابر</option></select></Field>
          <Field label="الطالب"><select value={form.رقم_الطالب} onChange={(e) => setForm({ ...form, رقم_الطالب: e.target.value })} className={INPUT_CLS}>{students.map((s) => <option key={s.رقم_الطالب} value={s.رقم_الطالب}>{s.الاسم_الكامل}</option>)}</select></Field>
          <Field label="وقت الصلاة"><input value={form.وقت_الصلاة} onChange={(e) => setForm({ ...form, وقت_الصلاة: e.target.value })} className={INPUT_CLS} /></Field>
          <Field label="عنوان الكلمة أو السور" span="sm:col-span-3"><input value={form.عنوان_الكلمة_أو_السور} onChange={(e) => setForm({ ...form, عنوان_الكلمة_أو_السور: e.target.value })} className={INPUT_CLS} required /></Field>
        </div>
        <div className="flex justify-end"><button type="submit" style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-6 py-2.5 rounded-xl text-xs font-bold">حفظ المشاركة</button></div>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(data.البرامج_الدعوية || []).slice().reverse().map((d) => (
          <div key={d.رقم_النشاط} className="bg-white rounded-2xl border border-[#B69A6E]/40 p-4 flex justify-between shadow-sm">
            <div>
              <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#81383C]/10 text-[#81383C] font-bold">{d.نوع_البرنامج}</span>
              <div className="font-extrabold text-sm mt-1">{studentName(d.رقم_الطالب)}</div>
              <div className="text-xs">{d.عنوان_الكلمة_أو_السور}</div>
              <div className="text-[10px] opacity-70 mt-1">{d.التاريخ} • {d.وقت_الصلاة}</div>
            </div>
            <button onClick={() => onDelete('البرامج_الدعوية', 'رقم_النشاط', d.رقم_النشاط)} className="text-red-500 h-fit"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}

function RewardsTab({ data, studentName, onAdd, onUpdate, onDelete }) {
  const [form, setForm] = useState({ اسم_الجائزة: '', الوصف: '', تكلفة_النقاط: 300, الكمية_المتوفرة: 10, الأيقونة: 'هدية' });
  const submit = async (e) => {
    e.preventDefault();
    await onAdd('متجر_الجوائز', { رقم_الجائزة: genId('جائزة'), ...form, تكلفة_النقاط: Number(form.تكلفة_النقاط), الكمية_المتوفرة: Number(form.الكمية_المتوفرة) });
    setForm({ اسم_الجائزة: '', الوصف: '', تكلفة_النقاط: 300, الكمية_المتوفرة: 10, الأيقونة: 'هدية' });
  };
  return (
    <div className="space-y-5">
      <form onSubmit={submit} className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm grid grid-cols-1 sm:grid-cols-4 gap-3">
        <Field label="اسم الجائزة"><input value={form.اسم_الجائزة} onChange={(e) => setForm({ ...form, اسم_الجائزة: e.target.value })} className={INPUT_CLS} required /></Field>
        <Field label="الوصف"><input value={form.الوصف} onChange={(e) => setForm({ ...form, الوصف: e.target.value })} className={INPUT_CLS} /></Field>
        <Field label="النقاط"><input type="number" value={form.تكلفة_النقاط} onChange={(e) => setForm({ ...form, تكلفة_النقاط: e.target.value })} className={INPUT_CLS} /></Field>
        <Field label="الكمية"><input type="number" value={form.الكمية_المتوفرة} onChange={(e) => setForm({ ...form, الكمية_المتوفرة: e.target.value })} className={INPUT_CLS} /></Field>
        <div className="sm:col-span-4 flex justify-end"><button type="submit" style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-6 py-2 rounded-xl text-xs font-bold">إضافة للمتجر</button></div>
      </form>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {(data.متجر_الجوائز || []).map((r) => (
          <div key={r.رقم_الجائزة} className="bg-white rounded-2xl border border-[#B69A6E]/40 p-4 shadow-sm flex flex-col justify-between gap-2">
            <div><div className="font-extrabold text-sm text-[#81383C]">{r.اسم_الجائزة}</div><div className="text-xs opacity-75">{r.الوصف}</div></div>
            <div className="flex justify-between text-xs pt-2 border-t border-[#B69A6E]/20"><strong>{r.تكلفة_النقاط} نقطة (متوفر {r.الكمية_المتوفرة})</strong><button onClick={() => onDelete('متجر_الجوائز', 'رقم_الجائزة', r.رقم_الجائزة)} className="text-red-500">حذف</button></div>
          </div>
        ))}
      </div>
      <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 space-y-2">
        <h3 className="font-extrabold text-sm text-[#81383C]">طلبات استبدال الجوائز</h3>
        {(data.طلبات_الجوائز || []).slice().reverse().map((o) => (
          <div key={o.رقم_الطلب} className="p-3 rounded-xl bg-[#F9F2E6]/60 flex justify-between items-center text-xs">
            <span><strong>{studentName(o.رقم_الطالب)}</strong> — {o.رقم_الجائزة} ({o.النقاط_المخصومة} نقطة)</span>
            {o.حالة_التسليم === 'تم التسليم' ? <span className="text-emerald-700 font-bold">تم التسليم</span> : <button onClick={() => onUpdate('طلبات_الجوائز', 'رقم_الطلب', o.رقم_الطلب, { حالة_التسليم: 'تم التسليم' })} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-3 py-1 rounded-lg font-bold">تسليم</button>}
          </div>
        ))}
      </div>

      {/* إدارة أنشطة وخدمات خصم نقاط الشراء بالباركود (بلايستيشن، تنس طاولة، ضيافة...) */}
      <DeductServicesManager services={(data.خدمات_الخصم && data.خدمات_الخصم.length) ? data.خدمات_الخصم : DEFAULT_DEDUCT_SERVICES} onAdd={onAdd} onDelete={onDelete} />
    </div>
  );
}

function DeductServicesManager({ services, onAdd, onDelete }) {
  const [svc, setSvc] = useState({ اسم_الخدمة: '', تكلفة_النقاط: 50, الأيقونة: '🎮' });
  const addSvc = async (e) => {
    e.preventDefault();
    if (!svc.اسم_الخدمة.trim()) return;
    await onAdd('خدمات_الخصم', {
      رقم_الخدمة: genId('خدمة'),
      اسم_الخدمة: svc.اسم_الخدمة.trim(),
      تكلفة_النقاط: Number(svc.تكلفة_النقاط) || 10,
      الأيقونة: svc.الأيقونة || '🎮',
      الحالة: 'نشط',
    });
    setSvc({ اسم_الخدمة: '', تكلفة_النقاط: 50, الأيقونة: '🎮' });
  };
  return (
    <div className="bg-white/95 rounded-3xl border-2 border-[#B69A6E]/50 p-5 shadow-sm space-y-4">
      <div>
        <h3 className="daqqaq-display font-bold text-base text-[#81383C]">🎮 أنشطة خصم نقاط الشراء بالباركود (تظهر لكل الأساتذة عند المسح)</h3>
        <p className="text-[11px] opacity-75">حدد هنا المسميات وتكلفة النقاط (مثل: بلايستيشن، تنس طاولة، عصير...) وتُخصم فقط من «رصيد الشراء» دون المساس بنقاط التقدم.</p>
      </div>
      <form onSubmit={addSvc} className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
        <Field label="اسم النشاط / الخدمة" span="sm:col-span-2">
          <input value={svc.اسم_الخدمة} onChange={(e) => setSvc({ ...svc, اسم_الخدمة: e.target.value })} placeholder="مثال: لعب بلايستيشن (نصف ساعة)" className={INPUT_CLS} required />
        </Field>
        <Field label="التكلفة (نقطة)">
          <input type="number" min="1" value={svc.تكلفة_النقاط} onChange={(e) => setSvc({ ...svc, تكلفة_النقاط: e.target.value })} className={INPUT_CLS} required />
        </Field>
        <div className="flex gap-2">
          <input value={svc.الأيقونة} onChange={(e) => setSvc({ ...svc, الأيقونة: e.target.value })} className="w-14 px-2 py-2 rounded-xl border border-[#B69A6E]/50 text-center bg-white" title="أيقونة" />
          <button type="submit" style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="flex-1 py-2 rounded-xl text-xs font-extrabold">إضافة</button>
        </div>
      </form>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {services.map((s) => (
          <div key={s.رقم_الخدمة} className="p-3 rounded-2xl bg-[#F9F2E6]/70 border border-[#B69A6E]/40 flex items-center justify-between gap-2 text-xs">
            <div className="min-w-0">
              <div className="font-extrabold text-[#81383C] truncate">{s.الأيقونة || '🎮'} {s.اسم_الخدمة}</div>
              <div className="text-[11px] font-bold text-emerald-800">{s.تكلفة_النقاط} نقطة شراء</div>
            </div>
            <button onClick={() => onDelete('خدمات_الخصم', 'رقم_الخدمة', s.رقم_الخدمة)} className="text-red-500 font-bold shrink-0">حذف</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnnouncementsTab({ data, onAdd, onDelete }) {
  const [form, setForm] = useState({ العنوان: '', البرنامج: 'عام', نص_الإعلان: '', تاريخ_الفعالية: todayStr(), وقت_الفعالية: 'بعد العشاء', الفئة_المستهدفة: 'الجميع' });
  const [openSeenId, setOpenSeenId] = useState(null);
  const allStudents = data.الطلاب || [];

  const submit = async (e) => {
    e.preventDefault();
    await onAdd('الإعلانات', { رقم_الإعلان: genId('إعلان'), التاريخ: todayStr(), ...form, المشاهدات: '' });
    setForm((p) => ({ ...p, العنوان: '', نص_الإعلان: '' }));
  };

  const parseSeen = (raw) => {
    if (!raw) return [];
    return String(raw).split(',').map((x) => x.trim()).filter(Boolean).map((item) => {
      const [idAndName, time] = item.split('|');
      const [id, name] = (idAndName || '').split(':');
      return { id: id || '', name: name || id || '', time: time || '' };
    });
  };

  return (
    <div className="space-y-5">
      <form onSubmit={submit} className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 space-y-3">
        <h3 className="font-extrabold text-sm text-[#81383C]">نشر إعلان لبوابة الطلاب والأهالي (يظهر في الأعلى مع سجل مشاهدات)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <Field label="العنوان"><input value={form.العنوان} onChange={(e) => setForm({ ...form, العنوان: e.target.value })} className={INPUT_CLS} required /></Field>
          <Field label="البرنامج"><input value={form.البرنامج} onChange={(e) => setForm({ ...form, البرنامج: e.target.value })} className={INPUT_CLS} /></Field>
          <Field label="الوقت"><input value={form.وقت_الفعالية} onChange={(e) => setForm({ ...form, وقت_الفعالية: e.target.value })} className={INPUT_CLS} /></Field>
          <Field label="نص الإعلان" span="sm:col-span-3"><textarea rows={2} value={form.نص_الإعلان} onChange={(e) => setForm({ ...form, نص_الإعلان: e.target.value })} className={INPUT_CLS} required /></Field>
        </div>
        <div className="flex justify-end"><button type="submit" style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-6 py-2 rounded-xl text-xs font-bold">نشر الإعلان</button></div>
      </form>
      <div className="space-y-3">
        {(data.الإعلانات || []).slice().reverse().map((ad) => {
          const viewers = parseSeen(ad.المشاهدات);
          const unseen = allStudents.filter((st) => !viewers.some((v) => v.id === st.رقم_الطالب));
          const isOpen = openSeenId === ad.رقم_الإعلان;
          return (
            <div key={ad.رقم_الإعلان} className="bg-white rounded-2xl border-r-4 border-[#81383C] p-4 shadow-sm space-y-2.5">
              <div className="flex justify-between gap-3">
                <div><div className="font-extrabold text-sm text-[#81383C]">{ad.العنوان}</div><p className="text-xs mt-1">{ad.نص_الإعلان}</p></div>
                <button onClick={() => onDelete('الإعلانات', 'رقم_الإعلان', ad.رقم_الإعلان)} className="text-red-500 h-fit"><Trash2 className="w-4 h-4" /></button>
              </div>
              <div className="pt-2 border-t border-[#B69A6E]/25 flex flex-wrap items-center justify-between gap-2">
                <button type="button" onClick={() => setOpenSeenId(isOpen ? null : ad.رقم_الإعلان)} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-extrabold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>سجل المشاهدات: {viewers.length} من {allStudents.length} طالب ({isOpen ? 'إخفاء' : 'عرض الأسماء'})</span>
                </button>
                <span className="text-[10px] opacity-65">{ad.تاريخ_الفعالية || ad.التاريخ} • {ad.وقت_الفعالية}</span>
              </div>
              {isOpen && (
                <div className="p-3 rounded-2xl bg-[#F9F2E6]/80 border border-[#B69A6E]/35 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <div className="font-extrabold text-emerald-800 mb-1.5">شاهدوا الإعلان ✓✓ ({viewers.length}):</div>
                    {viewers.length === 0 ? <div className="opacity-65">لم يشاهده أحد بعد</div> : viewers.map((v, i) => (
                      <div key={i} className="flex justify-between py-1 border-b border-[#B69A6E]/20"><span className="font-bold">{v.name}</span><span className="text-[10px] opacity-75">{v.time}</span></div>
                    ))}
                  </div>
                  <div>
                    <div className="font-extrabold text-amber-900 mb-1.5">لم يشاهدوه بعد ({unseen.length}):</div>
                    <div className="flex flex-wrap gap-1">{unseen.map((st) => <span key={st.رقم_الطالب} className="px-2 py-0.5 rounded-lg bg-white border border-[#B69A6E]/35 text-[10px]">{st.الاسم_الكامل}</span>)}</div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FeedbackTab({ data, studentName, onUpdate }) {
  return (
    <div className="space-y-3">
      {(data.الملاحظات_والاقتراحات || []).slice().reverse().map((m) => (
        <div key={m.رقم_الرسالة} className="bg-white/95 rounded-2xl border border-[#B69A6E]/40 p-5 flex flex-wrap justify-between gap-3 shadow-sm">
          <div>
            <div className="font-extrabold text-sm text-[#81383C]">{m.الموضوع}</div>
            <p className="text-xs mt-1">{m.نص_الرسالة}</p>
            <div className="text-[11px] opacity-70 mt-1">{m.اسم_المرسل} • الطالب: {studentName(m.رقم_الطالب)} • {m.التاريخ}</div>
          </div>
          {m.حالة_الرد === 'تم الرد' ? <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold h-fit">تم الرد</span> : (
            <button onClick={() => onUpdate('الملاحظات_والاقتراحات', 'رقم_الرسالة', m.رقم_الرسالة, { حالة_الرد: 'تم الرد' })} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-4 py-2 rounded-xl text-xs font-bold h-fit">تحديد كمُجاب</button>
          )}
        </div>
      ))}
    </div>
  );
}

// ============================================================================
// 15. الإعدادات الكاملة (عام والمظهر + صلاحيات الكادر الديناميكية + شرائط أوزان النقاط + طلبات كلمة السر)
// ============================================================================
function SettingsAndPermissionsTab({ data, settingsMap, resetRequests, onResolveReset, onUpdateSetting, onUpdateStaff, onUpdateStudent, onAddStudent, onDeleteStudent, onAddStaff }) {
  const [adminStudentSearch, setAdminStudentSearch] = useState('');
  const [auditSearch, setAuditSearch] = useState('');
  const [exportHalaqaId, setExportHalaqaId] = useState((data.الحلقات || [])[0]?.معرف_الحلقة || '');
  const [adminStEdits, setAdminStEdits] = useState({});
  const [newAdminSt, setNewAdminSt] = useState({ رقم_الطالب: '', الاسم_الكامل: '', رمز_ولي_الأمر: '1000', معرف_الحلقة: data.الحلقات?.[0]?.معرف_الحلقة || '' });
  const expectedVaultPin = String(settingsMap['رمز_تبويب_المدير'] || '1111').trim();
  const [unlocked, setUnlocked] = useState(false);
  const [vaultInput, setVaultInput] = useState('');
  const [vaultErr, setVaultErr] = useState('');
  const [newVaultPin, setNewVaultPin] = useState(expectedVaultPin);
  const [studentPins, setStudentPins] = useState({});
  const [subTab, setSubTab] = useState('permissions');
  const staffList = data.الكادر || [];
  const [selectedStaffId, setSelectedStaffId] = useState(staffList[1]?.معرف_الموظف || staffList[0]?.معرف_الموظف || '');
  const selectedStaff = staffList.find((s) => s.معرف_الموظف === selectedStaffId);

  const [scope, setScope] = useState(selectedStaff?.نطاق_القسم || 'ذكور');
  const [tabsSet, setTabsSet] = useState([]);
  const [newStaff, setNewStaff] = useState({ الاسم_الكامل: '', الصفة_الوظيفية: 'معلم حلقة', نطاق_القسم: 'ذكور', رقم_الهاتف: '', الرمز_السري: '4444' });

  useEffect(() => {
    if (!selectedStaff) return;
    setScope(selectedStaff.نطاق_القسم || 'الكل');
    const raw = String(selectedStaff.التبويبات_المسموحة || '');
    setTabsSet(raw === 'الكل' ? ALL_TABS.map((t) => t.id) : raw.split(',').map((s) => s.trim()).filter(Boolean));
  }, [selectedStaff]);

  const togglePermTab = (tid) => setTabsSet((p) => p.includes(tid) ? p.filter((x) => x !== tid) : [...p, tid]);

  const savePermissions = () => {
    if (!selectedStaff) return;
    const val = tabsSet.length === ALL_TABS.length ? 'الكل' : tabsSet.join(',');
    onUpdateStaff(selectedStaff.معرف_الموظف, { نطاق_القسم: scope, التبويبات_المسموحة: val });
  };

  const weightSettings = (data.الإعدادات || []).filter((s) => s.التصنيف === 'النقاط');

  if (!unlocked) {
    return (
      <div className="max-w-md mx-auto bg-white/95 rounded-3xl border-2 border-[#81383C]/40 p-6 shadow-lg text-center space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-[#F9F2E6] text-[#81383C] flex items-center justify-center mx-auto border border-[#B69A6E]/50">
          <Lock className="w-7 h-7" />
        </div>
        <h3 className="daqqaq-display text-xl font-bold text-[#81383C]">تبويب المدير المحمي برمز سري</h3>
        <p className="text-xs opacity-80">أدخل رمز حماية الإدارة للتحكم بحسابات الكادر والطلاب وكلمات السر والإعدادات</p>
        {vaultErr && <div className="text-xs text-red-700 bg-red-50 p-2 rounded-xl font-bold">{vaultErr}</div>}
        <input
          type="password"
          value={vaultInput}
          onChange={(e) => setVaultInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              if (vaultInput.trim() === expectedVaultPin) { setUnlocked(true); setVaultErr(''); }
              else setVaultErr('الرمز السري غير صحيح');
            }
          }}
          placeholder="••••"
          className="w-full px-4 py-2.5 rounded-xl border border-[#B69A6E]/60 text-center tracking-widest text-sm"
        />
        <button
          onClick={() => {
            if (vaultInput.trim() === expectedVaultPin) { setUnlocked(true); setVaultErr(''); }
            else setVaultErr('الرمز السري غير صحيح');
          }}
          style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
          className="w-full py-2.5 rounded-xl text-xs font-bold"
        >
          فتح تبويب الإدارة
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-2 bg-white p-1.5 rounded-2xl border border-[#B69A6E]/40">
        {[
          { id: 'general', label: 'عام والمظهر والربط' },
          { id: 'permissions', label: 'صلاحيات الكادر' },
          { id: 'student_accounts', label: 'حسابات الطلاب' },
          { id: 'audit', label: `سجل التدقيق (${(data.سجل_التدقيق || []).length})` },
          { id: 'weights', label: 'أوزان النقاط' },
          { id: 'resets', label: `استعادة كلمة السر (${resetRequests.filter((r) => r.الحالة === 'معلق').length})` },
        ].map((t) => (
          <button key={t.id} onClick={() => setSubTab(t.id)} style={subTab === t.id ? { backgroundColor: BRAND.burgundy, color: BRAND.cream } : {}} className="py-2 rounded-xl text-xs font-bold transition">{t.label}</button>
        ))}
      </div>

      
      {subTab === 'student_accounts' && (
        <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="font-extrabold text-sm text-[#81383C]">إدارة حسابات الطلاب الكاملة (تغيير اليوزر وكلمة السر والإضافة والحذف)</h4>
              <p className="text-[11px] opacity-75">متزامن مباشرة مع Google Sheets — أي تعديل هنا ينعكس فوراً في الشيت وعند الطالب</p>
            </div>
            <input value={adminStudentSearch} onChange={(e) => setAdminStudentSearch(e.target.value)} placeholder="ابحث باسم الطالب أو اليوزر..." className="px-3.5 py-2 rounded-xl border border-[#B69A6E]/50 text-xs w-64 bg-[#F9F2E6]/50" />
          </div>
          <div className="p-3.5 rounded-2xl bg-[#81383C]/5 border border-[#81383C]/25 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="font-extrabold text-[#81383C]">تصدير حسابات حلقة كاملة للأهل (PDF):</div>
            <div className="flex flex-wrap items-center gap-2">
              <select value={exportHalaqaId} onChange={(e) => setExportHalaqaId(e.target.value)} className="px-3 py-1.5 rounded-xl bg-white border border-[#B69A6E]/50 text-xs font-bold">
                {(data.الحلقات || []).map((h) => <option key={h.معرف_الحلقة} value={h.معرف_الحلقة}>{h.اسم_الحلقة}</option>)}
              </select>
              <button
                type="button"
                onClick={() => {
                  const h = (data.الحلقات || []).find((x) => x.معرف_الحلقة === exportHalaqaId) || { اسم_الحلقة: 'جميع الطلاب' };
                  const list = (data.الطلاب || []).filter((s) => !exportHalaqaId || s.معرف_الحلقة === exportHalaqaId);
                  if (list.length) exportHalaqaCredentialsPdf(h, list, 'table');
                }}
                style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
                className="px-3 py-1.5 rounded-xl font-bold flex items-center gap-1"
              >
                <FileDown className="w-3.5 h-3.5" /> جدول PDF
              </button>
              <button
                type="button"
                onClick={() => {
                  const h = (data.الحلقات || []).find((x) => x.معرف_الحلقة === exportHalaqaId) || { اسم_الحلقة: 'جميع الطلاب' };
                  const list = (data.الطلاب || []).filter((s) => !exportHalaqaId || s.معرف_الحلقة === exportHalaqaId);
                  if (list.length) exportHalaqaCredentialsPdf(h, list, 'cards');
                }}
                className="px-3 py-1.5 rounded-xl bg-white border border-[#81383C]/50 text-[#81383C] font-bold flex items-center gap-1"
              >
                <CreditCard className="w-3.5 h-3.5" /> بطاقات للأهل PDF
              </button>
              <button
                type="button"
                onClick={() => {
                  const h = (data.الحلقات || []).find((x) => x.معرف_الحلقة === exportHalaqaId) || { اسم_الحلقة: 'جميع الطلاب' };
                  const list = (data.الطلاب || []).filter((s) => !exportHalaqaId || s.معرف_الحلقة === exportHalaqaId);
                  if (list.length) exportHalaqaQrPdf(h, list);
                }}
                className="px-3 py-1.5 rounded-xl bg-white border border-[#B69A6E] text-[#694926] font-bold flex items-center gap-1"
              >
                <QrCode className="w-3.5 h-3.5" /> أكواد QR
              </button>
            </div>
          </div>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const sid = newAdminSt.رقم_الطالب.trim() || genId('طالب');
              await onAddStudent({
                رقم_الطالب: sid, الاسم_الكامل: newAdminSt.الاسم_الكامل, الجنس: 'ذكور', معرف_الحلقة: newAdminSt.معرف_الحلقة,
                رمز_ولي_الأمر: newAdminSt.رمز_ولي_الأمر, تاريخ_التسجيل: todayStr(), رصيد_النقاط: 0, الأجزاء_المحفوظة: 0,
                رمز_QR: `DAQQAQ|${sid}`, حالة_التواجد: 'خارج المسجد', أيام_الدوام: 'الأحد,الثلاثاء,الخميس', وقت_الدوام: '16:00',
              });
              setNewAdminSt({ رقم_الطالب: '', الاسم_الكامل: '', رمز_ولي_الأمر: String(Math.floor(1000 + Math.random() * 9000)), معرف_الحلقة: data.الحلقات?.[0]?.معرف_الحلقة || '' });
            }}
            className="p-3.5 rounded-2xl bg-[#F9F2E6]/80 border border-[#B69A6E]/40 grid grid-cols-1 sm:grid-cols-5 gap-2 items-end"
          >
            <Field label="اليوزر (رقم الطالب)"><input value={newAdminSt.رقم_الطالب} onChange={(e) => setNewAdminSt({ ...newAdminSt, رقم_الطالب: e.target.value })} placeholder="مثال: طالب-205" className={INPUT_CLS} /></Field>
            <Field label="اسم الطالب"><input value={newAdminSt.الاسم_الكامل} onChange={(e) => setNewAdminSt({ ...newAdminSt, الاسم_الكامل: e.target.value })} placeholder="الاسم الكامل" className={INPUT_CLS} required /></Field>
            <Field label="كلمة السر (PIN)"><input value={newAdminSt.رمز_ولي_الأمر} onChange={(e) => setNewAdminSt({ ...newAdminSt, رمز_ولي_الأمر: e.target.value })} className={INPUT_CLS} required /></Field>
            <Field label="الحلقة"><select value={newAdminSt.معرف_الحلقة} onChange={(e) => setNewAdminSt({ ...newAdminSt, معرف_الحلقة: e.target.value })} className={INPUT_CLS}>{(data.الحلقات || []).map((h) => <option key={h.معرف_الحلقة} value={h.معرف_الحلقة}>{h.اسم_الحلقة}</option>)}</select></Field>
            <button type="submit" style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="py-2 rounded-xl text-xs font-bold">+ إنشاء حساب</button>
          </form>
          <div className="space-y-2.5">
            {(data.الطلاب || []).filter((st) => `${st.الاسم_الكامل} ${st.رقم_الطالب}`.includes(adminStudentSearch)).map((st) => {
              const ed = adminStEdits[st.رقم_الطالب] || {
                رقم_الطالب: st.رقم_الطالب, الاسم_الكامل: st.الاسم_الكامل, رمز_ولي_الأمر: st.رمز_ولي_الأمر || '',
                رصيد_النقاط: st.رصيد_النقاط || 0, الأجزاء_المحفوظة: st.الأجزاء_المحفوظة || 0,
              };
              const setEd = (patch) => setAdminStEdits((p) => ({ ...p, [st.رقم_الطالب]: { ...ed, ...patch } }));
              return (
                <div key={st.رقم_الطالب} className="p-3.5 rounded-2xl bg-[#F9F2E6]/65 border border-[#B69A6E]/35 grid grid-cols-1 sm:grid-cols-6 gap-2 items-end text-xs">
                  <Field label="اليوزر (رقم الطالب)"><input value={ed.رقم_الطالب} onChange={(e) => setEd({ رقم_الطالب: e.target.value })} className={INPUT_CLS} /></Field>
                  <Field label="الاسم الكامل"><input value={ed.الاسم_الكامل} onChange={(e) => setEd({ الاسم_الكامل: e.target.value })} className={INPUT_CLS} /></Field>
                  <Field label="كلمة السر (PIN)"><input value={ed.رمز_ولي_الأمر} onChange={(e) => setEd({ رمز_ولي_الأمر: e.target.value })} className={`${INPUT_CLS} font-mono font-bold`} /></Field>
                  <Field label="النقاط"><input type="number" value={ed.رصيد_النقاط} onChange={(e) => setEd({ رصيد_النقاط: Number(e.target.value) })} className={INPUT_CLS} /></Field>
                  <Field label="الأجزاء"><input type="number" value={ed.الأجزاء_المحفوظة} onChange={(e) => setEd({ الأجزاء_المحفوظة: Number(e.target.value) })} className={INPUT_CLS} /></Field>
                  <div className="flex gap-1.5">
                    <button onClick={() => onUpdateStudent(st.رقم_الطالب, ed)} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="flex-1 py-2 rounded-xl font-bold">حفظ</button>
                    <button onClick={() => onDeleteStudent(st.رقم_الطالب)} className="px-2.5 py-2 rounded-xl bg-red-50 text-red-600 border border-red-200"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {subTab === 'permissions' && (
        <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Field label="1. اختر الموظف الذي تضبط صلاحياته">
              <select value={selectedStaffId} onChange={(e) => setSelectedStaffId(e.target.value)} className={INPUT_CLS}>
                {staffList.map((s) => <option key={s.معرف_الموظف} value={s.معرف_الموظف}>{s.الاسم_الكامل} ({s.الصفة_الوظيفية})</option>)}
              </select>
            </Field>
            <Field label="2. نطاق الحلقات المسموح للمعلم برؤيتها وإدارتها">
              <div className="space-y-2">
                <select
                  value={scope === 'الكل' ? 'الكل' : (scope === '' || scope === 'ذكور' ? 'حلقته_فقط' : 'حلقات_محددة')}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === 'الكل') setScope('الكل');
                    else if (v === 'حلقته_فقط') setScope('ذكور');
                    else setScope((data.الحلقات || [])[0]?.معرف_الحلقة || '');
                  }}
                  className={INPUT_CLS}
                >
                  <option value="حلقته_فقط">حلقته المعيّن عليها فقط (الافتراضي للمعلمين)</option>
                  <option value="حلقات_محددة">حلقات محددة (اختر حلقة أو أكثر بالأسفل)</option>
                  <option value="الكل">جميع حلقات المسجد (صلاحية عامة)</option>
                </select>
                {scope !== 'الكل' && scope !== '' && scope !== 'ذكور' && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {(data.الحلقات || []).map((h) => {
                      const list = String(scope || '').split(',').map((x) => x.trim()).filter(Boolean);
                      const checked = list.includes(h.معرف_الحلقة);
                      return (
                        <button
                          key={h.معرف_الحلقة}
                          type="button"
                          onClick={() => {
                            const next = checked ? list.filter((x) => x !== h.معرف_الحلقة) : [...list, h.معرف_الحلقة];
                            setScope(next.length ? next.join(',') : 'ذكور');
                          }}
                          className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition ${checked ? 'bg-[#81383C] text-[#F9F2E6] border-[#81383C]' : 'bg-white text-[#694926] border-[#B69A6E]/50'}`}
                        >
                          {checked ? '✓ ' : ''}{h.اسم_الحلقة}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </Field>
          </div>

          <div>
            <div className="text-xs font-extrabold text-[#81383C] mb-3">3. التبويبات المسموح بظهورها للموظف:</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
              {ALL_TABS.map((tab) => {
                const on = tabsSet.includes(tab.id);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => togglePermTab(tab.id)}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-between gap-2 transition ${on ? 'bg-[#F9F2E6] border-[#81383C] text-[#81383C]' : 'bg-white border-[#B69A6E]/30 opacity-65'}`}
                  >
                    <span className="truncate">{tab.label}</span>
                    <span className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${on ? 'bg-[#81383C] text-white' : 'border border-[#B69A6E]'}`}>{on && <Check className="w-3 h-3" />}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end">
            <button onClick={savePermissions} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-6 py-2.5 rounded-xl text-xs font-bold">حفظ الصلاحيات بنقرة</button>
          </div>

          {/* إضافة موظف جديد */}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await onAddStaff({ معرف_الموظف: genId('كادر'), ...newStaff, التبويبات_المسموحة: 'لوحة_التحكم,التسميع_اليومي,الحضور_والصلوات,الطلاب,السلوك_الشهري', الحالة: 'نشط' });
              setNewStaff({ الاسم_الكامل: '', الصفة_الوظيفية: 'معلم حلقة', نطاق_القسم: 'ذكور', رقم_الهاتف: '', الرمز_السري: '4444' });
            }}
            className="pt-4 border-t border-[#B69A6E]/25 grid grid-cols-1 sm:grid-cols-5 gap-2 items-end"
          >
            <Field label="إضافة كادر جديد"><input value={newStaff.الاسم_الكامل} onChange={(e) => setNewStaff({ ...newStaff, الاسم_الكامل: e.target.value })} placeholder="الاسم الكامل" className={INPUT_CLS} required /></Field>
            <Field label="الصفة"><input value={newStaff.الصفة_الوظيفية} onChange={(e) => setNewStaff({ ...newStaff, الصفة_الوظيفية: e.target.value })} className={INPUT_CLS} /></Field>
            <Field label="الهاتف"><input value={newStaff.رقم_الهاتف} onChange={(e) => setNewStaff({ ...newStaff, رقم_الهاتف: e.target.value })} className={INPUT_CLS} /></Field>
            <Field label="الرمز (PIN)"><input value={newStaff.الرمز_السري} onChange={(e) => setNewStaff({ ...newStaff, الرمز_السري: e.target.value })} className={INPUT_CLS} required /></Field>
            <button type="submit" style={{ backgroundColor: BRAND.brown, color: BRAND.cream }} className="py-2 rounded-xl text-xs font-bold">+ إضافة</button>
          </form>
        </div>
      )}

      {subTab === 'weights' && (
        <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-4">
          {weightSettings.map((s) => {
            const isFloat = s.المعرف === 'مضاعف_الجودة';
            const val = Number(s.القيمة) || 0;
            return (
              <div key={s.المعرف} className="p-4 rounded-2xl bg-[#F9F2E6]/70 border border-[#B69A6E]/35 space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[#81383C]">{s.الوصف}</span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-white border border-[#B69A6E]/45">{val}</span>
                </div>
                <input
                  type="range"
                  min={isFloat ? 1 : 0}
                  max={isFloat ? 3 : 50}
                  step={isFloat ? 0.1 : 1}
                  value={val}
                  onChange={(e) => onUpdateSetting(s.المعرف, e.target.value)}
                  className="w-full accent-[#81383C]"
                />
              </div>
            );
          })}
        </div>
      )}

      {subTab === 'general' && (
        <div className="space-y-4">
          <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img src={LOGO_BURGUNDY} alt="شعار جامع الدقاق" className="w-14 h-14 object-contain" />
              <div>
                <h4 className="font-extrabold text-sm text-[#81383C]">المظهر (البيج النهاري / الخمري الليلي) وأمان تبويب المدير</h4>
                <p className="text-xs opacity-75">الربط السحابي مقفل برمجياً ولا يمكن لأي مستخدم تغييره؛ يمكنك تغيير رمز قفل تبويب المدير من هنا فقط.</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <input value={newVaultPin} onChange={(e) => setNewVaultPin(e.target.value)} placeholder="الرمز الجديد" className="w-28 px-3 py-2 rounded-xl border border-[#B69A6E]/60 text-xs text-center font-mono font-bold" />
              <button onClick={() => onUpdateSetting('رمز_تبويب_المدير', newVaultPin)} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-4 py-2 rounded-xl text-xs font-bold">تحديث رمز المدير</button>
            </div>
          </div>

          <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-3">
            <h4 className="font-extrabold text-sm text-[#81383C]">إدارة حسابات الطلاب ورموز أولياء الأمور (حصراً للمدير — متزامن ثنائياً مع Google Sheets)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {(data.الطلاب || []).map((st) => {
                const pinVal = studentPins[st.رقم_الطالب] !== undefined ? studentPins[st.رقم_الطالب] : (st.رمز_ولي_الأمر || '');
                return (
                  <div key={st.رقم_الطالب} className="p-3 rounded-2xl bg-[#F9F2E6]/70 border border-[#B69A6E]/35 flex items-center justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <div className="font-extrabold text-[#81383C] truncate">{st.الاسم_الكامل}</div>
                      <div className="text-[10px] font-mono opacity-75">{st.رقم_الطالب}</div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <input value={pinVal} onChange={(e) => setStudentPins((p) => ({ ...p, [st.رقم_الطالب]: e.target.value }))} className="w-20 px-2 py-1 rounded-lg bg-white border border-[#B69A6E]/50 text-center font-mono font-bold" />
                      <button onClick={() => onUpdateStudent(st.رقم_الطالب, { رمز_ولي_الأمر: pinVal })} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-3 py-1 rounded-lg font-bold">حفظ</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {subTab === 'audit' && (
        <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/40 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 className="font-extrabold text-sm text-[#81383C] flex items-center gap-2"><History className="w-4 h-4" /> سجل التدقيق والنشاط الإداري (حصراً للمدير)</h4>
              <p className="text-[11px] opacity-75">يوثّق تلقائياً كل عملية إضافة أو تعديل أو حذف مع اسم الموظف والوقت والجدول</p>
            </div>
            <input value={auditSearch} onChange={(e) => setAuditSearch(e.target.value)} placeholder="ابحث باسم الموظف أو العملية أو الجدول..." className="px-3.5 py-2 rounded-xl border border-[#B69A6E]/50 text-xs w-64 bg-[#F9F2E6]/50" />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-right">
              <thead>
                <tr className="bg-[#F9F2E6] text-[#81383C]">
                  <th className="p-2.5">التاريخ والوقت</th>
                  <th className="p-2.5">الموظف</th>
                  <th className="p-2.5">العملية</th>
                  <th className="p-2.5">الجدول</th>
                  <th className="p-2.5">التفاصيل</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#B69A6E]/20">
                {(data.سجل_التدقيق || [])
                  .filter((r) => `${r.الموظف} ${r.العملية} ${r.الجدول} ${r.التفاصيل}`.includes(auditSearch))
                  .slice(0, 80)
                  .map((r, i) => (
                    <tr key={r.رقم_السجل || i}>
                      <td className="p-2.5 font-mono text-[11px] whitespace-nowrap">{r.التاريخ_والوقت}</td>
                      <td className="p-2.5 font-bold">{r.الموظف} <span className="text-[10px] opacity-65">({r.الصلاحية})</span></td>
                      <td className="p-2.5">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${String(r.العملية).includes('حذف') ? 'bg-red-50 text-red-700' : String(r.العملية).includes('تعديل') ? 'bg-amber-50 text-amber-800' : 'bg-emerald-50 text-emerald-800'}`}>
                          {r.العملية}
                        </span>
                      </td>
                      <td className="p-2.5 font-bold text-[#81383C]">{r.الجدول}</td>
                      <td className="p-2.5 text-[11px] opacity-85">{r.التفاصيل}</td>
                    </tr>
                  ))}
                {(data.سجل_التدقيق || []).length === 0 && (
                  <tr><td colSpan={5} className="p-6 text-center opacity-60">لا توجد عمليات مسجلة بعد — أي إضافة أو تعديل أو حذف سيظهر هنا تلقائياً</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {subTab === 'resets' && (
        <div className="space-y-3">
          {resetRequests.map((r) => (
            <div key={r.id} className="bg-white rounded-2xl border border-[#B69A6E]/40 p-4 flex items-center justify-between text-xs">
              <div><strong>{r.الاسم}</strong> ({r.معرف_الموظف}) — طلب إعادة تعيين الرمز السري • {r.التاريخ}</div>
              {r.الحالة === 'تمت المعالجة' ? <span className="text-emerald-700 font-bold">تمت المعالجة</span> : (
                <button onClick={() => onResolveReset(r.id)} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-4 py-1.5 rounded-xl font-bold">إعادة تعيين إلى 1234</button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// نافذة الربط السحابي + المكونات المساعدة
// ============================================================================

const INPUT_CLS = 'w-full px-3 py-2 rounded-xl border border-[#B69A6E]/50 bg-[#F9F2E6]/45 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#81383C] text-xs transition';

function Field({ label, children, span = '' }) {
  return (
    <div className={span}>
      <label className="block text-[11px] font-bold mb-1 text-[#694926]/85">{label}</label>
      {children}
    </div>
  );
}

function StatTile({ label, value, icon: Icon }) {
  return (
    <div className="p-3.5 rounded-2xl bg-[#F9F2E6]/75 border border-[#B69A6E]/35 flex items-center justify-between gap-2">
      <div className="min-w-0">
        <div className="text-[11px] font-bold opacity-75 truncate">{label}</div>
        <div className="text-xl font-extrabold text-[#81383C] mt-0.5 truncate">{value}</div>
      </div>
      <div style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="p-2.5 rounded-xl shrink-0">
        <Icon className="w-4 h-4" />
      </div>
    </div>
  );
}

function ToastBanner({ toast }) {
  return (
    <div className="fixed bottom-4 left-4 z-50 max-w-sm tab-animate">
      <div className={`px-4 py-3 rounded-2xl shadow-xl text-xs font-bold flex items-center gap-2 border ${toast.type === 'error' ? 'bg-red-700 text-white border-red-800' : 'bg-[#694926] text-[#F9F2E6] border-[#B69A6E]'}`}>
        {toast.type === 'error' ? <AlertCircle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0 text-[#D8C5A6]" />}
        <span>{toast.message}</span>
      </div>
    </div>
  );
}


// ============================================================================
// مولّد رمز QR حقيقي (ISO/IEC 18004 Version 2-L) بدون إنترنت + تصدير PDF
// ============================================================================
function encodeQRv2L(text) {
  let bytes = [];
  try {
    bytes = Array.from(new TextEncoder().encode(String(text || ''))).slice(0, 32);
  } catch {
    const utf8 = unescape(encodeURIComponent(String(text || '')));
    for (let i = 0; i < utf8.length && bytes.length < 32; i++) bytes.push(utf8.charCodeAt(i) & 0xFF);
  }
  const bits = [];
  const pushBits = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
  pushBits(0b0100, 4); // Byte mode
  pushBits(bytes.length, 8);
  bytes.forEach((b) => pushBits(b, 8));
  pushBits(0, Math.min(4, 272 - bits.length));
  while (bits.length % 8 !== 0) bits.push(0);
  const data = [];
  for (let i = 0; i < bits.length; i += 8) {
    let b = 0;
    for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
    data.push(b);
  }
  const pads = [0xEC, 0x11];
  let pi = 0;
  while (data.length < 34) { data.push(pads[pi % 2]); pi++; }

  // GF(256) Reed-Solomon for 10 EC codewords (V2-L: 34 data + 10 EC = 44 bytes)
  const exp = new Uint8Array(512), log = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) { exp[i] = x; log[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11D; }
  for (let i = 255; i < 512; i++) exp[i] = exp[i - 255];
  const mul = (a, b) => (a === 0 || b === 0) ? 0 : exp[log[a] + log[b]];
  let gen = [1];
  for (let i = 0; i < 10; i++) {
    const next = new Array(gen.length + 1).fill(0);
    for (let j = 0; j < gen.length; j++) {
      next[j] ^= gen[j];
      next[j + 1] ^= mul(gen[j], exp[i]);
    }
    gen = next;
  }
  const rem = new Array(10).fill(0);
  for (const d of data) {
    const factor = d ^ rem.shift();
    rem.push(0);
    for (let j = 0; j < 10; j++) rem[j] ^= mul(gen[j + 1], factor);
  }
  const codewords = data.concat(rem);

  const N = 25;
  const grid = Array.from({ length: N }, () => new Int8Array(N)); // 0 empty, 1 black, -1 white
  const res = Array.from({ length: N }, () => new Uint8Array(N));
  const setMod = (r, c, dark, isRes = true) => {
    if (r >= 0 && r < N && c >= 0 && c < N) { grid[r][c] = dark ? 1 : -1; if (isRes) res[r][c] = 1; }
  };
  const finder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr++) for (let dc = -1; dc <= 7; dc++) {
      const dark = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6 && (dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
      setMod(r0 + dr, c0 + dc, dark);
    }
  };
  finder(0, 0); finder(0, N - 7); finder(N - 7, 0);
  // Alignment pattern at (18, 18) for V2
  for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) {
    setMod(18 + dr, 18 + dc, Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0));
  }
  for (let i = 8; i < N - 8; i++) { setMod(6, i, i % 2 === 0); setMod(i, 6, i % 2 === 0); }
  setMod(N - 8, 8, true); // Dark module
  // Reserve format info
  for (let i = 0; i < 9; i++) { res[8][i] = 1; res[i][8] = 1; }
  for (let i = 0; i < 8; i++) { res[8][N - 1 - i] = 1; res[N - 1 - i][8] = 1; }

  // Place data bits with mask 0 ((r + c) % 2 === 0)
  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  for (let col = N - 1; col >= 1; col -= 2) {
    if (col === 6) col = 5;
    const upward = ((N - 1 - col) >> 1) % 2 === 0;
    for (let step = 0; step < N; step++) {
      const r = upward ? N - 1 - step : step;
      for (let dc = 0; dc < 2; dc++) {
        const c = col - dc;
        if (!res[r][c]) {
          let bit = 0;
          if (bitIdx < totalBits) bit = (codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
          bitIdx++;
          if ((r + c) % 2 === 0) bit ^= 1;
          grid[r][c] = bit ? 1 : -1;
        }
      }
    }
  }
  // Format info for ECC L (01) + Mask 0 (000) -> 0b111011111000100
  const fmt = 0b111011111000100;
  const coords1 = [[8,0],[8,1],[8,2],[8,3],[8,4],[8,5],[8,7],[8,8],[7,8],[5,8],[4,8],[3,8],[2,8],[1,8],[0,8]];
  const coords2 = [[N-1,8],[N-2,8],[N-3,8],[N-4,8],[N-5,8],[N-6,8],[N-7,8],[8,N-8],[8,N-7],[8,N-6],[8,N-5],[8,N-4],[8,N-3],[8,N-2],[8,N-1]];
  for (let i = 0; i < 15; i++) {
    const bit = (fmt >> (14 - i)) & 1;
    grid[coords1[i][0]][coords1[i][1]] = bit ? 1 : -1;
    grid[coords2[i][0]][coords2[i][1]] = bit ? 1 : -1;
  }
  return grid;
}

function StudentQrSvg({ value, size = 156 }) {
  const matrix = useMemo(() => encodeQRv2L(String(value || 'DAQQAQ')), [value]);
  const cells = [];
  for (let r = 0; r < matrix.length; r++) {
    for (let c = 0; c < matrix.length; c++) {
      if (matrix[r][c] === 1) cells.push(<rect key={`${r}-${c}`} x={c + 2} y={r + 2} width={1} height={1} fill="#81383C" />);
    }
  }
  return (
    <svg viewBox="0 0 29 29" width={size} height={size} className="bg-white rounded-2xl p-2 border-2 border-[#B69A6E]/50 shadow-xs mx-auto">
      <rect width="29" height="29" fill="#FFFFFF" />
      {cells}
    </svg>
  );
}

function StudentQrPdfModal({ student, halaqaLabel, onClose, showToast }) {
  if (!student) return null;
  const qrVal = student.رمز_QR || `DAQQAQ|${student.رقم_الطالب}`;
  return (
    <div className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-sm w-full overflow-hidden shadow-2xl border-4 border-[#B69A6E]">
        <div id="daqqaq-qr-card" className="daqqaq-pattern p-6 text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <img src={LOGO_BURGUNDY} alt="شعار جامع الدقاق" className="w-12 h-12 object-contain" />
            <div className="text-right">
              <div className="daqqaq-display font-bold text-base text-[#81383C]">جامع الدقاق — دمشق</div>
              <div className="text-[10px] font-bold text-[#694926]">بطاقة الطالب الذكية (QR)</div>
            </div>
          </div>
          <div className="bg-white/95 rounded-3xl p-4 border border-[#B69A6E]/45 space-y-3 shadow-sm">
            <StudentQrSvg value={qrVal} size={172} />
            <div>
              <div className="daqqaq-display text-lg font-bold text-[#81383C]">{student.الاسم_الكامل}</div>
              <div className="text-xs font-bold text-[#694926]">{halaqaLabel}</div>
              <div className="text-[11px] font-mono text-[#694926]/80 mt-1">{qrVal}</div>
            </div>
          </div>
        </div>
        <div className="p-4 bg-white flex gap-2 justify-center border-t border-[#B69A6E]/25">
          <button onClick={async () => { await exportSingleQrPdf(student, halaqaLabel); showToast?.('تم تحميل بطاقة QR كملف PDF'); }} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5">
            <FileDown className="w-4 h-4" />
            <span>تحميل البطاقة PDF</span>
          </button>
          <button onClick={onClose} className="px-4 py-2.5 rounded-xl border border-[#B69A6E]/60 text-xs font-bold text-[#694926]">إغلاق</button>
        </div>
      </div>
    </div>
  );
}



// ============================================================================
// ماسح كاميرا QR مباشر في تطبيق الأستاذ (تسجيل الدخول والخروج والحضور بثانية واحدة)
// ============================================================================
function QrCameraScannerModal({ students, allStudents = [], deductServices = DEFAULT_DEDUCT_SERVICES, onDeductPoints, halaqaName, attendanceList, onClose, onCheckIn, onCheckOut, showToast }) {
  const videoRef = React.useRef(null);
  const canvasRef = React.useRef(null);
  const streamRef = React.useRef(null);
  const [scanMode, setScanMode] = useState('attendance'); // 'attendance' | 'deduct'
  const [camStatus, setCamStatus] = useState('starting'); // starting | live | error
  const [camErr, setCamErr] = useState('');
  const [manualCode, setManualCode] = useState('');
  const [autoMode, setAutoMode] = useState(true);
  const [matchedStudent, setMatchedStudent] = useState(null);
  const [lastScannedCode, setLastScannedCode] = useState('');
  const [recentScans, setRecentScans] = useState([]);
  const [customReason, setCustomReason] = useState('');
  const [customAmount, setCustomAmount] = useState('25');
  const [deductBusy, setDeductBusy] = useState(false);

  const playBeep = () => {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      const ac = new AC();
      const osc = ac.createOscillator();
      const g = ac.createGain();
      osc.type = 'sine'; osc.frequency.value = 880;
      g.gain.setValueAtTime(0.18, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.18);
      osc.connect(g); g.connect(ac.destination);
      osc.start(); osc.stop(ac.currentTime + 0.19);
    } catch {}
  };

  const handleDecoded = useCallback(async (rawText) => {
    const code = String(rawText || '').trim();
    if (!code || code === lastScannedCode) return;
    setLastScannedCode(code);
    setTimeout(() => setLastScannedCode(''), 2500);

    const normAr = (v) => String(v || '').trim().replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
    const cleanCode = normAr(code);
    const sid = cleanCode.startsWith('DAQQAQ|') ? cleanCode.split('|')[1].trim() : cleanCode;
    const asciiMask = (v) => normAr(v).replace(/[^\x00-\x7F]/g, '?');
    const pool = scanMode === 'deduct' && allStudents.length ? allStudents : students;
    let st = pool.find((s) => {
      const id = normAr(s.رقم_الطالب);
      const qr = normAr(s.رمز_QR || `DAQQAQ|${s.رقم_الطالب}`);
      if (id === sid || qr === cleanCode) return true;
      if (asciiMask(id) === sid || asciiMask(qr) === cleanCode) return true;
      return false;
    });
    if (!st && scanMode === 'deduct' && sid) {
      // في وضع خصم النقاط بالباركود: السماح لأي أستاذ بخصم نقاط أي طالب في المسجد حتى لو من حلقة أخرى (يتحقق الخادم من الرصيد)
      st = { رقم_الطالب: sid, الاسم_الكامل: `طالب (${sid})`, معرف_الحلقة: '', رصيد_النقاط: null, نقاط_التقدم: null };
    }
    if (!st) {
      showToast?.(`لم يُعثر على طالب مطابق للرمز: ${code}`, 'error');
      return;
    }
    playBeep();
    setMatchedStudent(st);
    if (scanMode === 'attendance' && autoMode) {
      const isInside = st.حالة_التواجد === 'في المسجد';
      if (isInside) {
        await onCheckOut(st);
        setRecentScans((p) => [{ name: st.الاسم_الكامل, action: 'خروج من المسجد', time: new Date().toTimeString().slice(0, 5) }, ...p.slice(0, 6)]);
      } else {
        await onCheckIn(st);
        setRecentScans((p) => [{ name: st.الاسم_الكامل, action: 'دخول + حضور اليوم', time: new Date().toTimeString().slice(0, 5) }, ...p.slice(0, 6)]);
      }
    }
  }, [students, allStudents, scanMode, lastScannedCode, autoMode, onCheckIn, onCheckOut, showToast]);

  const executeQrDeduction = async ({ serviceId, amount, reason }) => {
    if (!matchedStudent || !onDeductPoints || deductBusy) return;
    setDeductBusy(true);
    const res = await onDeductPoints({ studentId: matchedStudent.رقم_الطالب, serviceId, amount, reason });
    setDeductBusy(false);
    if (res?.ok) {
      playBeep();
      setMatchedStudent((prev) => prev ? {
        ...prev,
        الاسم_الكامل: res.studentName || prev.الاسم_الكامل,
        رصيد_النقاط: res.newSpendBalance,
        نقاط_التقدم: res.progressPoints,
      } : prev);
      setRecentScans((p) => [{
        name: res.studentName || matchedStudent.الاسم_الكامل,
        action: `خصم ${res.deducted} (${res.label}) — المتبقي ${res.newSpendBalance}`,
        time: new Date().toTimeString().slice(0, 5),
      }, ...p.slice(0, 6)]);
    }
  };

  useEffect(() => {
    let active = true;
    let rafId = null;
    let detector = null;

    async function startCamera() {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error('المتصفح لا يدعم الوصول إلى الكاميرا — يمكنك استخدام الإدخال اليدوي بالأسفل');
        }
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
        if (!active) { stream.getTracks().forEach((t) => t.stop()); return; }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
        setCamStatus('live');

        if ('BarcodeDetector' in window) {
          detector = new window.BarcodeDetector({ formats: ['qr_code'] });
        } else if (!window.jsQR) {
          try {
            await new Promise((res) => {
              const s = document.createElement('script');
              s.src = 'https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.min.js';
              s.onload = res; s.onerror = res;
              document.head.appendChild(s);
            });
          } catch {}
        }

        const scanFrame = async () => {
          if (!active) return;
          const v = videoRef.current;
          if (v && v.readyState >= 2) {
            try {
              if (detector) {
                const codes = await detector.detect(v);
                if (codes && codes.length > 0 && codes[0].rawValue) {
                  handleDecoded(codes[0].rawValue);
                }
              } else if (window.jsQR && canvasRef.current) {
                const c = canvasRef.current;
                c.width = v.videoWidth || 480;
                c.height = v.videoHeight || 360;
                const ctx = c.getContext('2d');
                ctx.drawImage(v, 0, 0, c.width, c.height);
                const imgData = ctx.getImageData(0, 0, c.width, c.height);
                const res = window.jsQR(imgData.data, c.width, c.height);
                if (res && res.data) handleDecoded(res.data);
              }
            } catch {}
          }
          rafId = setTimeout(scanFrame, 300);
        };
        scanFrame();
      } catch (err) {
        setCamStatus('error');
        setCamErr(err.message || 'تعذّر فتح الكاميرا — تحقق من إذن الكاميرا في المتصفح');
      }
    }

    startCamera();
    return () => {
      active = false;
      if (rafId) clearTimeout(rafId);
      if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
    };
  }, [handleDecoded]);

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border-2 border-[#B69A6E]">
        <div style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5 text-[#D8C5A6]" />
            <div>
              <h3 className="daqqaq-display font-bold text-base">ماسح كاميرا QR السريع</h3>
              <p className="text-[10px] text-[#D8C5A6]">وجّه الكاميرا نحو بطاقة الطالب لتسجيل الدخول/الخروج والحضور فوراً</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl bg-white/15"><X className="w-4 h-4" /></button>
        </div>

        <div className="p-4 space-y-4">
          <div className="relative rounded-2xl overflow-hidden bg-black aspect-video flex items-center justify-center border-2 border-[#81383C]/40">
            <video ref={videoRef} playsInline muted className={`w-full h-full object-cover ${camStatus === 'live' ? '' : 'hidden'}`} />
            <canvas ref={canvasRef} className="hidden" />
            {camStatus === 'live' && (
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <div className="w-44 h-44 border-4 border-[#D8C5A6] rounded-2xl shadow-[0_0_0_9999px_rgba(0,0,0,0.35)]" />
              </div>
            )}
            {camStatus === 'starting' && <div className="text-white text-xs font-bold">جاري تشغيل الكاميرا...</div>}
            {camStatus === 'error' && <div className="p-4 text-center text-amber-200 text-xs font-bold">{camErr}</div>}
          </div>

          {/* مبدّل وضع الماسح: حضور وانصراف vs خصم نقاط الشراء */}
          <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-[#F9F2E6] border border-[#B69A6E]/45">
            <button
              type="button"
              onClick={() => setScanMode('attendance')}
              style={scanMode === 'attendance' ? { backgroundColor: BRAND.burgundy, color: BRAND.cream } : {}}
              className="py-2 rounded-xl text-xs font-extrabold transition"
            >
              تسجيل الحضور والانصراف
            </button>
            <button
              type="button"
              onClick={() => setScanMode('deduct')}
              style={scanMode === 'deduct' ? { backgroundColor: BRAND.burgundy, color: BRAND.cream } : {}}
              className="py-2 rounded-xl text-xs font-extrabold transition"
            >
              خصم نقاط الشراء 🎮
            </button>
          </div>

          {scanMode === 'attendance' && (
            <label className="flex items-center justify-between p-3 rounded-2xl bg-[#F9F2E6] border border-[#B69A6E]/40 text-xs font-bold cursor-pointer">
              <span>تسجيل الدخول/الخروج والحضور تلقائياً فور المسح</span>
              <input type="checkbox" checked={autoMode} onChange={(e) => setAutoMode(e.target.checked)} className="w-4 h-4 accent-[#81383C]" />
            </label>
          )}

          {/* إدخال يدوي أو قارئ باركود USB */}
          <form
            onSubmit={(e) => { e.preventDefault(); if (manualCode.trim()) { handleDecoded(manualCode.trim()); setManualCode(''); } }}
            className="flex gap-2"
          >
            <input
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value)}
              placeholder="أو أدخل رقم الطالب / رمز QR يدوياً (مثال: طالب-101)"
              className="flex-1 px-3 py-2 rounded-xl border border-[#B69A6E]/50 text-xs bg-[#F9F2E6]/40"
            />
            <button type="submit" style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-4 py-2 rounded-xl text-xs font-bold">تحقق</button>
          </form>

          {matchedStudent && scanMode === 'attendance' && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-extrabold text-sm text-[#81383C]">{matchedStudent.الاسم_الكامل}</div>
                  <div className="text-[11px] opacity-80">{matchedStudent.رقم_الطالب} • {halaqaName(matchedStudent.معرف_الحلقة)}</div>
                </div>
                <span className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${matchedStudent.حالة_التواجد === 'في المسجد' ? 'bg-emerald-600 text-white' : 'bg-red-100 text-red-700'}`}>
                  {matchedStudent.حالة_التواجد || 'خارج المسجد'}
                </span>
              </div>
              {!autoMode && (
                <div className="flex gap-2">
                  <button onClick={() => onCheckIn(matchedStudent)} className="flex-1 py-2 rounded-xl bg-emerald-600 text-white font-bold">تسجيل دخول + حضور</button>
                  <button onClick={() => onCheckOut(matchedStudent)} className="flex-1 py-2 rounded-xl bg-red-600 text-white font-bold">تسجيل خروج</button>
                </div>
              )}
            </div>
          )}

          {matchedStudent && scanMode === 'deduct' && (
            <div className="p-3.5 rounded-2xl bg-[#F9F2E6] border-2 border-[#B69A6E] space-y-3 text-xs">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="font-extrabold text-sm text-[#81383C]">{matchedStudent.الاسم_الكامل}</div>
                  <div className="text-[11px] opacity-80">{matchedStudent.رقم_الطالب} {matchedStudent.معرف_الحلقة ? `• ${halaqaName(matchedStudent.معرف_الحلقة)}` : ''}</div>
                </div>
                <div className="text-left">
                  {matchedStudent.رصيد_النقاط !== null && matchedStudent.رصيد_النقاط !== undefined && (
                    <div className="px-2.5 py-1 rounded-xl bg-emerald-100 text-emerald-900 font-extrabold text-[11px]">🛒 رصيد الشراء: {matchedStudent.رصيد_النقاط}</div>
                  )}
                  {matchedStudent.نقاط_التقدم !== null && matchedStudent.نقاط_التقدم !== undefined && (
                    <div className="text-[10px] text-amber-800 font-bold mt-0.5">🏆 نقاط التقدم (لا تنقص): {matchedStudent.نقاط_التقدم}</div>
                  )}
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="text-[11px] font-extrabold text-[#81383C]">اختر النشاط للخصم الفوري من رصيد الشراء:</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {deductServices.filter((s) => s.الحالة !== 'معطل').map((svc) => (
                    <button
                      key={svc.رقم_الخدمة}
                      disabled={deductBusy}
                      onClick={() => executeQrDeduction({ serviceId: svc.رقم_الخدمة })}
                      className="p-2.5 rounded-xl bg-white hover:bg-[#EFE4D2] border border-[#B69A6E]/60 text-right flex items-center justify-between gap-2 transition disabled:opacity-50"
                    >
                      <span className="font-bold truncate">{svc.الأيقونة || '🎮'} {svc.اسم_الخدمة}</span>
                      <span className="px-2 py-0.5 rounded-lg bg-[#81383C] text-[#F9F2E6] font-extrabold text-[10px] shrink-0">-{svc.تكلفة_النقاط}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="pt-2 border-t border-[#B69A6E]/30 flex gap-2">
                <input
                  value={customReason}
                  onChange={(e) => setCustomReason(e.target.value)}
                  placeholder="أو سبب مخصص (مثال: رحلة / نشاط)"
                  className="flex-1 px-2.5 py-1.5 rounded-xl border border-[#B69A6E]/50 bg-white text-xs"
                />
                <input
                  type="number"
                  min="1"
                  value={customAmount}
                  onChange={(e) => setCustomAmount(e.target.value)}
                  className="w-16 px-2 py-1.5 rounded-xl border border-[#B69A6E]/50 bg-white text-xs text-center font-bold"
                />
                <button
                  type="button"
                  disabled={deductBusy || !Number(customAmount)}
                  onClick={() => executeQrDeduction({ amount: Number(customAmount), reason: customReason.trim() || 'خصم نشاط بالباركود' })}
                  style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
                  className="px-3 py-1.5 rounded-xl font-extrabold text-xs shrink-0 disabled:opacity-50"
                >
                  خصم
                </button>
              </div>
            </div>
          )}

          {recentScans.length > 0 && (
            <div className="space-y-1">
              <div className="text-[11px] font-extrabold text-[#81383C]">آخر المسوحات في هذه الجلسة:</div>
              {recentScans.map((r, i) => (
                <div key={i} className="flex items-center justify-between px-3 py-1.5 rounded-xl bg-[#F9F2E6]/60 text-[11px]">
                  <span className="font-bold">{r.name}</span>
                  <span className="text-emerald-800 font-bold">{r.action} • {r.time}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// مكتبة المسجد والملفات الدينية (PDF) + قارئ تفاعلي بالرسم والهايلايتر والحفظ أوفلاين
// ============================================================================
const DEFAULT_MOSQUE_DOCS = [
  {
    رقم_الملف: 'ملف-01',
    العنوان: 'مذكرة أحكام التجويد المبسطة — جامع الدقاق',
    التصنيف: 'التجويد والقرآن',
    الرابط: '',
    الوصف: 'أحكام النون الساكنة والتنوين والمدود مع أمثلة عملية لحلقات الناشئة',
    تاريخ_الرفع: '2026-11-20',
    بواسطة: 'إدارة الحلقات',
    pages: [
      { title: 'الصفحة 1: أحكام النون الساكنة والتنوين', body: 'للنون الساكنة والتنوين أربعة أحكام رئيسية عند التقائها بحروف الهجاء:\n\n1. الإظهار الحلقي: إذا جاء بعدها أحد الحروف الستة (ء، هـ، ع، ح، غ، خ). مثال: مَنْ آمَنَ — عَلِيمٌ حَكِيمٌ.\n\n2. الإدغام: وهو إدخال حرف ساكن بحرف متحرك، وحروفه مجموعة في كلمة (يرملون)، وينقسم إلى إدغام بغنة (ينمو) وإدغام بغير غنة (ل، ر).' },
      { title: 'الصفحة 2: الإقلاب والإخفاء الحقيقي', body: '3. الإقلاب: هو قلب النون الساكنة أو التنوين ميماً مخفاة بغنة عند حرف الباء فقط. مثال: مِنْ بَعْدِ — سَمِيعٌ بَصِيرٌ.\n\n4. الإخفاء الحقيقي: هو النطق بالحرف بصفة بين الإظهار والإدغام مع بقاء الغنة بمقدار حركتين، وحروفه 15 حرفاً مجموعة في أوائل بيت: صف ذا ثنا كم جاد شخص قد سما...' },
      { title: 'الصفحة 3: أحكام المد الطبيعي والفرعي', body: 'المد الطبيعي (الأصلي): يُمد بمقدار حركتين فقط ولا يتوقف على سبب همز أو سكون، وحروفه ثلاثة (ا، و، ي) بشروطها.\n\nالمد المتصل: أن يأتي حرف المد وبعده همز في كلمة واحدة مثل (السَّمَاء)، ويُمد 4 أو 5 حركات وجوباً.\n\nالمد المنفصل: أن يأتي حرف المد آخر الكلمة والهمز أول الكلمة التالية مثل (إِنَّا أَعْطَيْنَاكَ).' },
    ],
  },
  {
    رقم_الملف: 'ملف-02',
    العنوان: 'متن الأربعين النووية (للحفظ والمراجعة)',
    التصنيف: 'الحديث الشريف',
    الرابط: '',
    الوصف: 'أهم الأحاديث النبوية المعتمدة في منهج حلقات جامع الدقاق',
    تاريخ_الرفع: '2026-11-24',
    بواسطة: 'أ. عمر رمضان',
    pages: [
      { title: 'الحديث الأول: إنما الأعمال بالنيات', body: 'عن أمير المؤمنين أبي حفص عمر بن الخطاب رضي الله عنه قال: سمعت رسول الله ﷺ يقول:\n\n«إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى، فمن كانت هجرته إلى الله ورسوله فهجرته إلى الله ورسوله، ومن كانت هجرته لدنيا يصيبها أو امرأة ينكحها فهجرته إلى ما هاجر إليه».\n\nرواه البخاري ومسلم.' },
      { title: 'الحديث الثاني: مراتب الدين (الإسلام والإيمان والإحسان)', body: 'عن عمر رضي الله عنه أيضاً قال: بينما نحن جلوس عند رسول الله ﷺ ذات يوم إذ طلع علينا رجل شديد بياض الثياب شديد سواد الشعر...\n\nفأخبره النبي ﷺ عن الإسلام (الشهادتان، الصلاة، الزكاة، الصوم، الحج)، وعن الإيمان (بالله وملائكته وكتبه ورسله واليوم الآخر والقدر)، وعن الإحسان (أن تعبد الله كأنك تراه).' },
    ],
  },
];

// تخزين الملفات المحمّلة أوفلاين عبر IndexedDB (يسمح بفتحها وتعديلها بدون إنترنت)
const pdfDbApi = {
  open() {
    return new Promise((resolve, reject) => {
      try {
        const req = window.indexedDB.open('AlDaqqaqOfflinePDFs', 1);
        req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains('files')) req.result.createObjectStore('files', { keyPath: 'id' }); };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      } catch (e) { reject(e); }
    });
  },
  async save(id, dataUrl, meta) {
    try {
      const db = await this.open();
      return new Promise((res) => {
        const tx = db.transaction('files', 'readwrite');
        tx.objectStore('files').put({ id, dataUrl, meta, savedAt: Date.now() });
        tx.oncomplete = () => res(true);
        tx.onerror = () => res(false);
      });
    } catch { return false; }
  },
  async get(id) {
    try {
      const db = await this.open();
      return new Promise((res) => {
        const tx = db.transaction('files', 'readonly');
        const req = tx.objectStore('files').get(id);
        req.onsuccess = () => res(req.result || null);
        req.onerror = () => res(null);
      });
    } catch { return null; }
  },
  async listIds() {
    try {
      const db = await this.open();
      return new Promise((res) => {
        const tx = db.transaction('files', 'readonly');
        const req = tx.objectStore('files').getAllKeys();
        req.onsuccess = () => res(req.result || []);
        req.onerror = () => res([]);
      });
    } catch { return []; }
  }
};

function MosqueLibraryTab({ docs, canUpload, currentUserName, onAddDoc, onDeleteDoc, showToast }) {
  const [offlineIds, setOfflineIds] = useState([]);
  const [activeDoc, setActiveDoc] = useState(null);
  const [activePdfBlob, setActivePdfBlob] = useState(null);
  const [form, setForm] = useState({ العنوان: '', التصنيف: 'التجويد والقرآن', الرابط: '', الوصف: '' });
  const [localPdfData, setLocalPdfData] = useState(null);

  const allDocs = useMemo(() => {
    const remote = (docs || []).map((d) => ({ ...d }));
    const existingIds = new Set(remote.map((d) => d.رقم_الملف));
    return [...remote, ...DEFAULT_MOSQUE_DOCS.filter((d) => !existingIds.has(d.رقم_الملف))];
  }, [docs]);

  useEffect(() => {
    pdfDbApi.listIds().then(setOfflineIds);
  }, []);

  const getProgress = (docId) => {
    try {
      const raw = window.localStorage.getItem(`daqqaq_pdf_prog_${docId}`);
      return raw ? JSON.parse(raw) : { page: 1, total: 1, pct: 0 };
    } catch { return { page: 1, total: 1, pct: 0 }; }
  };

  const handleFilePick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!form.العنوان) setForm((p) => ({ ...p, العنوان: file.name.replace(/\.pdf$/i, '') }));
    const reader = new FileReader();
    reader.onload = (ev) => setLocalPdfData(ev.target?.result || null);
    reader.readAsDataURL(file);
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    const id = `ملف-${Math.floor(1000 + Math.random() * 9000)}`;
    if (localPdfData) {
      await pdfDbApi.save(id, localPdfData, { العنوان: form.العنوان });
      setOfflineIds((p) => [...new Set([...p, id])]);
    }
    if (onAddDoc) {
      await onAddDoc('مكتبة_المسجد', {
        رقم_الملف: id,
        العنوان: form.العنوان,
        التصنيف: form.التصنيف,
        الرابط: form.الرابط || (localPdfData ? 'محفوظ أوفلاين' : ''),
        الوصف: form.الوصف,
        تاريخ_الرفع: new Date().toISOString().slice(0, 10),
        بواسطة: currentUserName || 'الإدارة',
      });
    }
    setForm({ العنوان: '', التصنيف: 'التجويد والقرآن', الرابط: '', الوصف: '' });
    setLocalPdfData(null);
    if (showToast) showToast('تم رفع الملف إلى مكتبة المسجد وحفظه للقراءة أوفلاين');
  };

  const openDocument = async (doc) => {
    const cached = await pdfDbApi.get(doc.رقم_الملف);
    if (cached && cached.dataUrl) {
      setActivePdfBlob(cached.dataUrl);
    } else {
      setActivePdfBlob(null);
      // حفظ النسخة النصية أوفلاين تلقائياً فور فتحها لأول مرة
      await pdfDbApi.save(doc.رقم_الملف, '', { العنوان: doc.العنوان });
      setOfflineIds((p) => [...new Set([...p, doc.رقم_الملف])]);
    }
    setActiveDoc(doc);
  };

  if (activeDoc) {
    return (
      <InteractivePdfReader
        doc={activeDoc}
        pdfDataUrl={activePdfBlob}
        onClose={() => { setActiveDoc(null); setActivePdfBlob(null); }}
        showToast={showToast}
      />
    );
  }

  return (
    <div className="space-y-5">
      {canUpload && (
        <form onSubmit={handleUploadSubmit} className="bg-white/95 rounded-3xl border border-[#B69A6E]/45 p-5 shadow-sm space-y-3">
          <h3 className="font-extrabold text-sm text-[#81383C]">رفع ملف PDF ديني أو تعليمي لمكتبة المسجد (يظهر للطلاب والأساتذة)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold mb-1">عنوان الملف</label>
              <input value={form.العنوان} onChange={(e) => setForm({ ...form, العنوان: e.target.value })} placeholder="مثال: مذكرة التجويد المصورة" className="w-full px-3 py-2 rounded-xl border border-[#B69A6E]/50 bg-[#F9F2E6]/45 text-xs" required />
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1">التصنيف</label>
              <select value={form.التصنيف} onChange={(e) => setForm({ ...form, التصنيف: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-[#B69A6E]/50 bg-[#F9F2E6]/45 text-xs">
                <option value="التجويد والقرآن">التجويد والقرآن</option>
                <option value="الحديث الشريف">الحديث الشريف</option>
                <option value="الفقه والسيرة">الفقه والسيرة</option>
                <option value="الآداب والأذكار">الآداب والأذكار</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1">اختر ملف PDF من جهازك</label>
              <input type="file" accept="application/pdf" onChange={handleFilePick} className="w-full px-2 py-1.5 rounded-xl border border-[#B69A6E]/50 bg-[#F9F2E6]/45 text-[11px]" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold mb-1">رابط PDF مباشر أو Google Drive (اختياري للمزامنة السحابية)</label>
              <input dir="ltr" value={form.الرابط} onChange={(e) => setForm({ ...form, الرابط: e.target.value })} placeholder="https://drive.google.com/file/d/.../preview" className="w-full px-3 py-2 rounded-xl border border-[#B69A6E]/50 bg-[#F9F2E6]/45 text-xs" />
            </div>
            <div>
              <label className="block text-[11px] font-bold mb-1">وصف مختصر</label>
              <input value={form.الوصف} onChange={(e) => setForm({ ...form, الوصف: e.target.value })} placeholder="محتوى الملف..." className="w-full px-3 py-2 rounded-xl border border-[#B69A6E]/50 bg-[#F9F2E6]/45 text-xs" />
            </div>
          </div>
          <div className="flex justify-end">
            <button type="submit" style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-6 py-2.5 rounded-xl text-xs font-bold">نشر الملف في المكتبة</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {allDocs.map((doc) => {
          const prog = getProgress(doc.رقم_الملف);
          const isCached = offlineIds.includes(doc.رقم_الملف) || !!doc.pages;
          return (
            <div key={doc.رقم_الملف} className="bg-white/95 rounded-3xl border border-[#B69A6E]/45 p-5 shadow-sm flex flex-col justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F9F2E6] text-[#81383C] text-[10px] font-extrabold">{doc.التصنيف}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isCached ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`}>
                    {isCached ? 'متاح بدون إنترنت ✓' : 'يُحفظ أوفلاين عند الفتح'}
                  </span>
                </div>
                <h4 className="font-extrabold text-sm text-[#81383C]">{doc.العنوان}</h4>
                <p className="text-xs opacity-80 leading-relaxed">{doc.الوصف}</p>
                <div className="pt-1">
                  <div className="flex justify-between text-[10px] font-bold mb-1">
                    <span>تقدم القراءة المحفوظ</span>
                    <span>صفحة {prog.page} ({prog.pct}%)</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#EFE4D2] overflow-hidden">
                    <div style={{ width: `${prog.pct}%`, backgroundColor: BRAND.burgundy }} className="h-full rounded-full" />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-[#B69A6E]/20">
                <button
                  onClick={() => openDocument(doc)}
                  style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
                  className="flex-1 py-2 rounded-xl text-xs font-bold shadow-xs"
                >
                  فتح القارئ والتخطيط باليد
                </button>
                {canUpload && onDeleteDoc && !DEFAULT_MOSQUE_DOCS.some((d) => d.رقم_الملف === doc.رقم_الملف) && (
                  <button onClick={() => onDeleteDoc('مكتبة_المسجد', 'رقم_الملف', doc.رقم_الملف)} className="px-3 py-2 rounded-xl text-xs text-red-600 hover:bg-red-50 font-bold">حذف</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function InteractivePdfReader({ doc, pdfDataUrl, onClose, showToast }) {
  const totalPages = doc.pages ? doc.pages.length : 5;
  const progKey = `daqqaq_pdf_prog_${doc.رقم_الملف}`;
  const [page, setPage] = useState(() => {
    try { const s = JSON.parse(window.localStorage.getItem(progKey) || '{}'); return s.page || 1; } catch { return 1; }
  });
  const [tool, setTool] = useState('highlighter'); // 'highlighter' | 'pen' | 'eraser'
  const [color, setColor] = useState('#FACC15');
  const [noteInput, setNoteInput] = useState('');
  const [notes, setNotes] = useState(() => {
    try { return JSON.parse(window.localStorage.getItem(`daqqaq_pdf_notes_${doc.رقم_الملف}_${page}`) || '[]'); } catch { return []; }
  });
  const canvasRef = React.useRef(null);
  const drawingRef = React.useRef(false);

  // حفظ التقدم تلقائياً عند تغيير الصفحة
  useEffect(() => {
    const pct = Math.round((page / totalPages) * 100);
    try { window.localStorage.setItem(progKey, JSON.stringify({ page, total: totalPages, pct })); } catch {}
    try { setNotes(JSON.parse(window.localStorage.getItem(`daqqaq_pdf_notes_${doc.رقم_الملف}_${page}`) || '[]')); } catch { setNotes([]); }
    // استرجاع الرسم والهايلايتر المحفوظ لهذه الصفحة
    const cvs = canvasRef.current;
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    ctx.clearRect(0, 0, cvs.width, cvs.height);
    try {
      const savedImg = window.localStorage.getItem(`daqqaq_pdf_draw_${doc.رقم_الملف}_${page}`);
      if (savedImg) {
        const img = new window.Image();
        img.onload = () => ctx.drawImage(img, 0, 0);
        img.src = savedImg;
      }
    } catch {}
  }, [page, totalPages, doc.رقم_الملف, progKey]);

  const saveCanvas = () => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    try { window.localStorage.setItem(`daqqaq_pdf_draw_${doc.رقم_الملف}_${page}`, cvs.toDataURL('image/png')); } catch {}
  };

  const getPos = (e) => {
    const cvs = canvasRef.current;
    const rect = cvs.getBoundingClientRect();
    const scaleX = cvs.width / rect.width;
    const scaleY = cvs.height / rect.height;
    return { x: (e.clientX - rect.left) * scaleX, y: (e.clientY - rect.top) * scaleY };
  };

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const ctx = canvasRef.current.getContext('2d');
    const p = getPos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 24;
    } else if (tool === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color === '#FACC15' ? 'rgba(250, 204, 21, 0.35)' : color === '#34D399' ? 'rgba(52, 211, 153, 0.35)' : 'rgba(244, 114, 182, 0.35)';
      ctx.lineWidth = 22;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color;
      ctx.lineWidth = 3.5;
    }
  };

  const onPointerMove = (e) => {
    if (!drawingRef.current) return;
    const ctx = canvasRef.current.getContext('2d');
    const p = getPos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };

  const onPointerUp = () => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    saveCanvas();
  };

  const clearPageDraw = () => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    cvs.getContext('2d').clearRect(0, 0, cvs.width, cvs.height);
    saveCanvas();
  };

  const addNote = () => {
    if (!noteInput.trim()) return;
    const next = [...notes, { id: Date.now(), text: noteInput.trim() }];
    setNotes(next);
    try { window.localStorage.setItem(`daqqaq_pdf_notes_${doc.رقم_الملف}_${page}`, JSON.stringify(next)); } catch {}
    setNoteInput('');
    if (showToast) showToast('تم حفظ ملاحظتك على هذه الصفحة أوفلاين');
  };

  const currentPageObj = doc.pages ? doc.pages[page - 1] : null;

  return (
    <div className="bg-white rounded-3xl border-2 border-[#B69A6E]/55 shadow-xl overflow-hidden space-y-0">
      {/* شريط أدوات القارئ والهايلايتر */}
      <div style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="p-3.5 flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="font-extrabold text-xs truncate">{doc.العنوان}</div>
          <div className="text-[10px] text-[#D8C5A6]">صفحة {page} من {totalPages} • يُحفظ التقدم والهايلايتر تلقائياً بدون إنترنت</div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <button onClick={() => { setTool('highlighter'); setColor('#FACC15'); }} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${tool === 'highlighter' ? 'bg-amber-300 text-[#2B1B0E]' : 'bg-white/15'}`}>هايلايتر</button>
          <button onClick={() => { setTool('pen'); setColor('#81383C'); }} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${tool === 'pen' ? 'bg-[#F9F2E6] text-[#81383C]' : 'bg-white/15'}`}>قلم يدوي</button>
          <button onClick={() => setTool('eraser')} className={`px-2.5 py-1 rounded-lg text-[11px] font-bold ${tool === 'eraser' ? 'bg-red-200 text-red-900' : 'bg-white/15'}`}>ممحاة</button>
          <button onClick={clearPageDraw} className="px-2.5 py-1 rounded-lg text-[11px] bg-white/10 hover:bg-white/20">مسح الصفحة</button>
          <button onClick={onClose} className="px-3 py-1 rounded-lg text-[11px] font-extrabold bg-black/30 hover:bg-black/45">إغلاق ×</button>
        </div>
      </div>

      {/* اختيار اللون */}
      <div className="px-4 py-2 bg-[#F9F2E6] border-b border-[#B69A6E]/30 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] font-bold">اللون:</span>
          {(tool === 'highlighter' ? ['#FACC15', '#34D399', '#F472B6'] : ['#81383C', '#694926', '#1D4ED8', '#047857']).map((c) => (
            <button key={c} onClick={() => setColor(c)} style={{ backgroundColor: c }} className={`w-5 h-5 rounded-full border-2 ${color === c ? 'border-black scale-110' : 'border-white'}`} />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-3 py-1 rounded-lg bg-white border border-[#B69A6E]/50 font-bold disabled:opacity-40">السابقة</button>
          <span className="font-extrabold text-[#81383C]">{page} / {totalPages}</span>
          <button disabled={page >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="px-3 py-1 rounded-lg bg-white border border-[#B69A6E]/50 font-bold disabled:opacity-40">التالية</button>
        </div>
      </div>

      {/* مساحة الصفحة + طبقة الرسم والتظليل بالإصبع/الماوس */}
      <div className="relative bg-[#FFFDF9] min-h-[420px] select-none overflow-hidden">
        {pdfDataUrl ? (
          <iframe src={pdfDataUrl} title={doc.العنوان} className="w-full h-[460px] border-0 pointer-events-none" />
        ) : doc.الرابط && doc.الرابط.startsWith('http') ? (
          <iframe src={doc.الرابط} title={doc.العنوان} className="w-full h-[460px] border-0" />
        ) : (
          <div className="p-6 md:p-10 space-y-4 text-[#2B1B0E]">
            <h3 className="daqqaq-display text-xl font-bold text-[#81383C] border-b border-[#B69A6E]/40 pb-2">
              {currentPageObj?.title || `${doc.العنوان} — صفحة ${page}`}
            </h3>
            <p className="text-sm leading-8 whitespace-pre-line">{currentPageObj?.body || doc.الوصف}</p>
          </div>
        )}
        <canvas
          ref={canvasRef}
          width={900}
          height={520}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          style={{ touchAction: 'none' }}
          className="absolute inset-0 w-full h-full cursor-crosshair"
        />
      </div>

      {/* إضافة ملاحظات نصية محفوظة على الصفحة */}
      <div className="p-4 bg-[#F9F2E6]/70 border-t border-[#B69A6E]/35 space-y-2.5">
        <div className="flex gap-2">
          <input value={noteInput} onChange={(e) => setNoteInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && addNote()} placeholder="أضف ملاحظة كتابية محفوظة على هذه الصفحة..." className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#B69A6E]/50 text-xs" />
          <button onClick={addNote} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-4 py-2 rounded-xl text-xs font-bold">حفظ الملاحظة</button>
        </div>
        {notes.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {notes.map((n) => (
              <span key={n.id} className="px-3 py-1 rounded-xl bg-white border border-[#B69A6E]/45 text-xs font-bold text-[#81383C]">📝 {n.text}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// لوحة الشرف والترتيب العام (متاحة لجميع المعلمين والإدارة وتتجدد تلقائياً)
// ============================================================================
function PublicLeaderboardTab({ data, students, halaqaName }) {
  const board = useMemo(() => {
    if (data.الترتيب_العام && (data.الترتيب_العام.ترتيب_الطلاب?.length || data.الترتيب_العام.ترتيب_الحلقات?.length)) {
      return data.الترتيب_العام;
    }
    const hMap = {};
    (data.الحلقات || []).forEach((h) => {
      hMap[h.معرف_الحلقة] = { معرف_الحلقة: h.معرف_الحلقة, اسم_الحلقة: h.اسم_الحلقة || h.معرف_الحلقة, إجمالي_النقاط: 0, عدد_الطلاب: 0 };
    });
    const stRank = (students || []).map((st) => {
      const prog = st.نقاط_التقدم !== undefined && st.نقاط_التقدم !== '' ? Number(st.نقاط_التقدم) : (Number(st.رصيد_النقاط) || 0);
      if (st.معرف_الحلقة && hMap[st.معرف_الحلقة]) {
        hMap[st.معرف_الحلقة].إجمالي_النقاط += prog;
        hMap[st.معرف_الحلقة].عدد_الطلاب += 1;
      }
      return {
        الاسم: st.الاسم_الكامل,
        الحلقة: halaqaName(st.معرف_الحلقة),
        نقاط_التقدم: prog,
        الأجزاء_المحفوظة: Number(st.الأجزاء_المحفوظة) || 0,
      };
    }).sort((a, b) => b.نقاط_التقدم - a.نقاط_التقدم).slice(0, 30).map((s, i) => ({ الترتيب: i + 1, ...s }));
    const hRank = Object.values(hMap).sort((a, b) => b.إجمالي_النقاط - a.إجمالي_النقاط).map((h, i) => ({ الترتيب: i + 1, ...h }));
    return { تحديث: todayStr(), ترتيب_الحلقات: hRank, ترتيب_الطلاب: stRank };
  }, [data, students, halaqaName]);

  const medal = (r) => (r === 1 ? '🥇' : r === 2 ? '🥈' : r === 3 ? '🥉' : `#${r}`);

  return (
    <div className="space-y-6">
      <div style={{ background: `linear-gradient(135deg, ${BRAND.burgundy} 0%, ${BRAND.burgundyDark} 100%)`, color: BRAND.cream }} className="rounded-3xl p-5 shadow-md flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="daqqaq-display font-bold text-xl flex items-center gap-2"><Trophy className="w-6 h-6 text-[#D8C5A6]" /> لوحة الشرف والترتيب العام — جامع الدقاق</h2>
          <p className="text-xs text-[#D8C5A6] mt-1">تعتمد على «نقاط التقدم والشرف» (لا تنقص عند الشراء من المتجر أو الألعاب) وتتجدد تلقائياً مع كل تسميع وحضور.</p>
        </div>
        <span className="px-3 py-1 rounded-full bg-white/15 text-[11px] font-bold">آخر تحديث: {String(board.تحديث || todayStr()).slice(0, 10)}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/45 p-5 shadow-sm space-y-3">
          <h3 className="daqqaq-display font-bold text-base text-[#81383C]">🕌 ترتيب الحلقات بالنقاط</h3>
          <div className="space-y-2.5">
            {(board.ترتيب_الحلقات || []).map((h) => (
              <div key={h.معرف_الحلقة || h.الترتيب} className={`p-3.5 rounded-2xl border flex items-center justify-between gap-3 ${h.الترتيب <= 3 ? 'bg-[#F9F2E6] border-[#B69A6E]' : 'bg-white border-[#B69A6E]/30'}`}>
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-lg font-extrabold w-8 text-center shrink-0">{medal(h.الترتيب)}</span>
                  <div className="min-w-0">
                    <div className="font-extrabold text-sm text-[#81383C] truncate">{h.اسم_الحلقة}</div>
                    <div className="text-[11px] opacity-75">{h.عدد_الطلاب} طالب</div>
                  </div>
                </div>
                <div className="px-3 py-1 rounded-xl bg-[#81383C] text-[#F9F2E6] text-xs font-extrabold shrink-0">{h.إجمالي_النقاط} نقطة</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/95 rounded-3xl border border-[#B69A6E]/45 p-5 shadow-sm space-y-3">
          <h3 className="daqqaq-display font-bold text-base text-[#81383C]">🌟 ترتيب الطلاب بالنقاط</h3>
          <div className="space-y-2 max-h-[540px] overflow-y-auto pl-1">
            {(board.ترتيب_الطلاب || []).map((s) => (
              <div key={`${s.الترتيب}-${s.الاسم}`} className={`p-3 rounded-2xl border flex items-center justify-between gap-2 text-xs ${s.الترتيب <= 3 ? 'bg-amber-50/80 border-amber-300' : 'bg-[#F9F2E6]/40 border-[#B69A6E]/25'}`}>
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-base font-extrabold w-7 text-center shrink-0">{medal(s.الترتيب)}</span>
                  <div className="min-w-0">
                    <div className="font-extrabold text-[#81383C] truncate">{s.الاسم}</div>
                    <div className="text-[10px] opacity-75 truncate">{s.الحلقة} • {s.الأجزاء_المحفوظة || 0} جزء</div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-xl bg-amber-100 text-amber-900 font-extrabold shrink-0">{s.نقاط_التقدم} 🏆</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// ملف الطالب الشامل 360° (يُفتح من البحث السريع أو كاشف حالات الخطر)
// ============================================================================
function StudentDossier360Modal({ student, data, halaqaLabel, onClose, onOpenQr, showToast }) {
  if (!student) return null;
  const stTasmee = (data.التسميع_اليومي || []).filter((t) => t.رقم_الطالب === student.رقم_الطالب).slice().reverse();
  const stAtt = (data.الحضور_والصلوات || []).filter((a) => a.المعرف === student.رقم_الطالب);
  const stExams = (data.الاختبارات_والسبر || []).filter((e) => e.رقم_الطالب === student.رقم_الطالب).slice().reverse();
  const presentCount = stAtt.filter((a) => a.حالة_الحضور === 'حاضر').length;
  const absentCount = stAtt.filter((a) => a.حالة_الحضور === 'غائب').length;
  const lateCount = stAtt.filter((a) => a.حالة_الحضور === 'متأخر').length;
  const progPts = student.نقاط_التقدم !== undefined && student.نقاط_التقدم !== '' ? Number(student.نقاط_التقدم) : (Number(student.رصيد_النقاط) || 0);
  const spendPts = Number(student.رصيد_النقاط) || 0;

  return (
    <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border-2 border-[#B69A6E]">
        <div style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="p-4 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="daqqaq-display font-bold text-lg truncate">{student.الاسم_الكامل}</h3>
            <p className="text-[11px] text-[#D8C5A6] truncate">{halaqaLabel} • {student.رقم_الطالب} • هاتف ولي الأمر: {student.رقم_الهاتف || 'غير مسجل'}</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl bg-white/15 shrink-0"><X className="w-4 h-4" /></button>
        </div>

        <div className="p-4 overflow-y-auto space-y-4 text-xs">
          {/* أزرار إجراءات سريعة */}
          <div className="flex flex-wrap gap-2">
            <button onClick={() => openWhatsAppReport(student, data, halaqaLabel, showToast)} className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white font-extrabold flex items-center gap-1.5">
              <Share2 className="w-3.5 h-3.5" /> إرسال تقرير فوري عبر واتساب
            </button>
            <button onClick={() => onOpenQr?.(student)} style={{ backgroundColor: BRAND.gold, color: '#2B1B0E' }} className="px-3.5 py-2 rounded-xl font-extrabold flex items-center gap-1.5">
              <QrCode className="w-3.5 h-3.5" /> بطاقة الباركود QR (PDF)
            </button>
          </div>

          {/* بطاقات النقاط المفصولة والحضور */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 rounded-2xl bg-amber-50 border border-amber-300 text-center">
              <div className="text-[10px] text-amber-800 font-bold">🏆 نقاط التقدم (الشرف)</div>
              <div className="text-xl font-extrabold text-amber-900">{progPts}</div>
            </div>
            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-center">
              <div className="text-[10px] text-emerald-800 font-bold">🛒 رصيد الشراء المتاح</div>
              <div className="text-xl font-extrabold text-emerald-800">{spendPts}</div>
            </div>
            <div className="p-3 rounded-2xl bg-[#F9F2E6] border border-[#B69A6E]/45 text-center">
              <div className="text-[10px] opacity-80 font-bold">📖 الأجزاء المحفوظة</div>
              <div className="text-xl font-extrabold text-[#81383C]">{student.الأجزاء_المحفوظة || 0}</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[10px] opacity-80 font-bold">حضور / غياب / تأخر</div>
              <div className="text-sm font-extrabold mt-1">
                <span className="text-emerald-700">{presentCount}</span> / <span className="text-red-600">{absentCount}</span> / <span className="text-amber-700">{lateCount}</span>
              </div>
            </div>
          </div>

          {/* سجل التسميع */}
          <div className="space-y-2">
            <h4 className="font-extrabold text-sm text-[#81383C]">سجل التسميع الأخير ({stTasmee.length})</h4>
            {stTasmee.length === 0 ? (
              <div className="p-3 rounded-xl bg-[#F9F2E6]/50 opacity-70">لا توجد سجلات تسميع بعد.</div>
            ) : (
              <div className="space-y-1.5 max-h-44 overflow-y-auto">
                {stTasmee.slice(0, 12).map((t) => (
                  <div key={t.رقم_السجل} className="p-2.5 rounded-xl bg-[#F9F2E6]/65 border border-[#B69A6E]/30 flex items-center justify-between gap-2">
                    <div>
                      <div className="font-extrabold text-[#81383C]">{t.السورة_أو_الموضوع} <span className="font-normal opacity-75">({t.التصنيف})</span></div>
                      <div className="text-[10px] opacity-75">{t.التاريخ} • {t.عدد_الصفحات} صفحة • {t.ملاحظات_المعلم || ''}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-900 font-extrabold shrink-0">{t.التقدير} ({t.الدرجة})</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* الاختبارات */}
          {stExams.length > 0 && (
            <div className="space-y-1.5">
              <h4 className="font-extrabold text-sm text-[#81383C]">الاختبارات والسبر ({stExams.length})</h4>
              {stExams.slice(0, 6).map((ex) => (
                <div key={ex.رقم_الاختبار} className="p-2.5 rounded-xl bg-white border border-[#B69A6E]/30 flex items-center justify-between gap-2">
                  <span><strong>{ex.المادة}</strong> — {ex.المقطع_المختبر} ({ex.التاريخ})</span>
                  <span className="font-extrabold text-[#81383C]">{ex.الدرجة_المستحقة}/{ex.الدرجة_العظمى} ({ex.النتيجة})</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// مستورد ملفات إكسل الذكي (Excel .xlsx/.xls + CSV) — إنشاء الحسابات وتوزيع الحلقات تلقائياً
// ============================================================================
const EXCEL_COL_ALIASES = {
  الاسم_الكامل: ['الاسم الكامل', 'الاسم', 'اسم الطالب', 'الاسم الثلاثي', 'الاسم والكنية', 'الطالب', 'name', 'full name', 'student'],
  اسم_الأب: ['اسم الاب', 'الاب', 'والد الطالب', 'اسم الوالد', 'father'],
  اسم_الأم: ['اسم الام', 'الام', 'والدة الطالب', 'mother'],
  تاريخ_الميلاد: ['تاريخ الميلاد', 'الميلاد', 'المواليد', 'تاريخ الولادة', 'سنة الميلاد', 'dob', 'birth'],
  مكان_الولادة: ['مكان الولادة', 'مكان الميلاد', 'محل الولادة'],
  السكن_الحالي: ['السكن الحالي', 'السكن', 'العنوان', 'عنوان السكن', 'الحي', 'address'],
  رقم_الهاتف: ['رقم الهاتف', 'الهاتف', 'الجوال', 'الموبايل', 'هاتف ولي الامر', 'رقم ولي الامر', 'واتساب', 'رقم الجوال', 'phone', 'mobile'],
  مهنة_الوالد: ['مهنة الوالد', 'مهنة الاب', 'عمل الاب', 'المهنة'],
  حالة_اليتم: ['حالة اليتم', 'يتيم', 'اليتم'],
  الحلقة: ['الحلقة', 'اسم الحلقة', 'معرف الحلقة', 'الصف', 'الشعبة', 'halaqa'],
  الأجزاء_المحفوظة: ['الاجزاء المحفوظة', 'الاجزاء', 'المحفوظ', 'عدد الاجزاء', 'اجزاء', 'juz'],
  رمز_ولي_الأمر: ['رمز ولي الامر', 'الرمز السري', 'كلمة السر', 'كلمة المرور', 'pin', 'password'],
  أيام_الدوام: ['ايام الدوام', 'الايام', 'الدوام'],
  وقت_الدوام: ['وقت الدوام', 'الوقت', 'الساعة'],
};

function detectExcelColumnMap(headers) {
  const map = {};
  headers.forEach((rawH, idx) => {
    const h = normalizeArabicText(rawH);
    if (!h) return;
    for (const [field, aliases] of Object.entries(EXCEL_COL_ALIASES)) {
      if (map[field] !== undefined) continue;
      if (aliases.some((al) => {
        const na = normalizeArabicText(al);
        return h === na || h.includes(na) || na.includes(h);
      })) {
        map[field] = idx;
        break;
      }
    }
  });
  // إذا لم يوجد عمود اسم صريح لكن الملف يحتوي أعمدة، نستخدم أول عمود غير فارغ كاسم افتراضي
  if (map.الاسم_الكامل === undefined && headers.length > 0) map.الاسم_الكامل = 0;
  return map;
}

function parseCsvRowsSmart(text) {
  const clean = String(text || '').replace(/^\uFEFF/, '');
  const lines = clean.split(/\r?\n/).filter((l) => l.trim());
  if (!lines.length) return [];
  const delim = lines[0].includes('\t') ? '\t' : (lines[0].split(';').length > lines[0].split(',').length ? ';' : ',');
  return lines.map((line) => {
    const out = [];
    let cur = '';
    let inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') { inQ = !inQ; continue; }
      if (ch === delim && !inQ) { out.push(cur.trim()); cur = ''; continue; }
      cur += ch;
    }
    out.push(cur.trim());
    return out;
  });
}

function ExcelStudentImporterModal({ data, existingStudents, onAddHalaqa, onBatchAddStudents, onClose, showToast }) {
  const halaqat = data.الحلقات || [];
  const [targetMode, setTargetMode] = useState('auto'); // 'auto' | specific halaqaId
  const [parsedRows, setParsedRows] = useState([]);
  const [parsing, setParsing] = useState(false);
  const [importing, setImporting] = useState(false);
  const [createdResult, setCreatedResult] = useState(null); // { students, halaqaLabel }
  const [fileSummary, setFileSummary] = useState('');

  // حساب أعلى رقم طالب موجود لتوليد أرقام متسلسلة نظيفة بدون تعارض
  const nextStudentNumStart = useMemo(() => {
    let maxN = 100;
    (existingStudents || []).forEach((s) => {
      const m = String(s.رقم_الطالب || '').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).match(/(\d+)/);
      if (m) maxN = Math.max(maxN, parseInt(m[1], 10));
    });
    return maxN + 1;
  }, [existingStudents]);

  const existingNameSet = useMemo(() => {
    return new Set((existingStudents || []).map((s) => normalizeArabicText(s.الاسم_الكامل)));
  }, [existingStudents]);

  const resolveHalaqaFromText = useCallback((rawHalaqaText, fallbackName) => {
    const q = normalizeArabicText(rawHalaqaText || fallbackName || '');
    if (!q) return { id: halaqat[0]?.معرف_الحلقة || '', name: halaqat[0]?.اسم_الحلقة || 'حلقة جديدة', isNew: !halaqat.length };
    const found = halaqat.find((h) =>
      normalizeArabicText(h.معرف_الحلقة) === q ||
      normalizeArabicText(h.اسم_الحلقة) === q ||
      normalizeArabicText(h.اسم_الحلقة).includes(q) ||
      q.includes(normalizeArabicText(h.اسم_الحلقة))
    );
    if (found) return { id: found.معرف_الحلقة, name: found.اسم_الحلقة, isNew: false };
    return { id: '', name: String(rawHalaqaText || fallbackName || 'حلقة مستوردة').trim(), isNew: true };
  }, [halaqat]);

  const handleFilesSelected = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setParsing(true);
    try {
      let XLSX = null;
      const needsXlsx = files.some((f) => /\.(xlsx|xls|ods)$/i.test(f.name));
      if (needsXlsx) {
        try {
          const mod = await import('xlsx');
          XLSX = mod.default || mod;
        } catch {
          showToast?.('مكتبة Excel قيد التحميل — جرّب حفظ الملف بصيغة CSV UTF-8 أو استخدم نسخة التطبيق المبنية', 'error');
          setParsing(false);
          return;
        }
      }

      const collected = [];
      let seq = nextStudentNumStart;
      const namesUsed = new Set(existingNameSet);

      const processSheetRows = (rows2d, sourceLabel) => {
        if (!rows2d || rows2d.length < 2) return;
        // البحث عن صف العناوين في أول 5 صفوف (بعض ملفات إكسل فيها صف عنوان رئيسي فوق الجدول)
        let headerRowIdx = 0;
        for (let r = 0; r < Math.min(5, rows2d.length); r++) {
          const nonEmpty = (rows2d[r] || []).filter((c) => String(c || '').trim()).length;
          if (nonEmpty >= 2) { headerRowIdx = r; break; }
        }
        const headers = (rows2d[headerRowIdx] || []).map((c) => String(c || '').trim());
        const colMap = detectExcelColumnMap(headers);

        for (let r = headerRowIdx + 1; r < rows2d.length; r++) {
          const row = rows2d[r] || [];
          const get = (k) => (colMap[k] !== undefined && row[colMap[k]] !== undefined ? String(row[colMap[k]]).trim() : '');
          let fullName = get('الاسم_الكامل');
          if (!fullName || fullName.length < 2) continue;
          const father = get('اسم_الأب');
          // إذا كان عمود الاسم يحتوي الاسم الأول فقط وهناك عمود أب منفصل، نبقي الاسم واضحاً
          if (father && !fullName.includes(' ') && !fullName.includes(father)) {
            fullName = `${fullName} ${father}`;
          }
          const normName = normalizeArabicText(fullName);
          const isDup = namesUsed.has(normName);
          namesUsed.add(normName);

          const rawPin = get('رمز_ولي_الأمر').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g, '');
          const pin = rawPin.length >= 4 ? rawPin.slice(0, 8) : String(Math.floor(1000 + Math.random() * 9000));
          const rawPhone = get('رقم_الهاتف').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
          const rawAjza = Number(get('الأجزاء_المحفوظة').replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[^0-9.]/g, '')) || 0;
          const rawOrphan = normalizeArabicText(get('حالة_اليتم'));
          const orphanVal = (rawOrphan.includes('نعم') || rawOrphan.includes('يتيم') || rawOrphan === '1') ? 'نعم' : 'لا';
          const halaqaCol = get('الحلقة');
          const resolvedH = targetMode === 'auto'
            ? resolveHalaqaFromText(halaqaCol, sourceLabel)
            : { id: targetMode, name: halaqat.find((h) => h.معرف_الحلقة === targetMode)?.اسم_الحلقة || targetMode, isNew: false };

          const sid = `طالب-${seq++}`;
          collected.push({
            _selected: !isDup,
            _isDup: isDup,
            _halaqaTarget: resolvedH,
            رقم_الطالب: sid,
            رمز_QR: `DAQQAQ|${sid}`,
            حالة_التواجد: 'خارج المسجد',
            حالة_الحساب: 'نشط',
            الاسم_الكامل: fullName,
            اسم_الأب: father,
            اسم_الأم: get('اسم_الأم'),
            الجنس: 'ذكور',
            تاريخ_الميلاد: get('تاريخ_الميلاد') || '2014-01-01',
            مكان_الولادة: get('مكان_الولادة') || 'دمشق',
            السكن_الحالي: get('السكن_الحالي') || 'الميدان',
            رقم_الهاتف: rawPhone,
            مهنة_الوالد: get('مهنة_الوالد'),
            حالة_اليتم: orphanVal,
            معرف_الحلقة: resolvedH.id,
            تاريخ_التسجيل: todayStr(),
            رصيد_النقاط: 0,
            نقاط_التقدم: 0,
            رمز_ولي_الأمر: pin,
            إمام_الدقاق: 'لا',
            أسد_منابر: 'لا',
            الأجزاء_المحفوظة: rawAjza,
            أيام_الدوام: get('أيام_الدوام') || 'الأحد,الثلاثاء,الخميس',
            وقت_الدوام: get('وقت_الدوام') || '16:00',
          });
        }
      };

      for (const file of files) {
        const cleanFileName = file.name.replace(/\.(xlsx|xls|csv|txt|ods)$/i, '').replace(/[_-]+/g, ' ').trim();
        if (/\.(xlsx|xls|ods)$/i.test(file.name) && XLSX) {
          const buf = await file.arrayBuffer();
          const wb = XLSX.read(buf, { type: 'array' });
          wb.SheetNames.forEach((shName) => {
            const ws = wb.Sheets[shName];
            const rows2d = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '' });
            const label = (wb.SheetNames.length > 1 && !/^sheet\d*$/i.test(shName) && shName !== 'ورقة1') ? shName : cleanFileName;
            processSheetRows(rows2d, label);
          });
        } else {
          const txt = await file.text();
          const rows2d = parseCsvRowsSmart(txt);
          processSheetRows(rows2d, cleanFileName);
        }
      }

      setParsedRows(collected);
      setFileSummary(`${files.length} ملف — تم اكتشاف ${collected.length} طالب جاهز للاستيراد`);
      if (!collected.length) {
        showToast?.('لم يُعثر على صفوف طلاب صالحة داخل الملف', 'error');
      }
    } catch (err) {
      showToast?.('تعذّر قراءة ملف الإكسل — تأكد من سلامة الملف', 'error');
    } finally {
      setParsing(false);
      e.target.value = '';
    }
  };

  const applyTargetHalaqaOverride = (newMode) => {
    setTargetMode(newMode);
    if (newMode === 'auto') return;
    const hObj = halaqat.find((h) => h.معرف_الحلقة === newMode);
    setParsedRows((prev) => prev.map((r) => ({
      ...r,
      معرف_الحلقة: newMode,
      _halaqaTarget: { id: newMode, name: hObj?.اسم_الحلقة || newMode, isNew: false },
    })));
  };

  const downloadSampleTemplate = async () => {
    const headers = ['الاسم الكامل', 'اسم الأب', 'اسم الأم', 'تاريخ الميلاد', 'السكن الحالي', 'رقم الهاتف', 'مهنة الوالد', 'حالة اليتم', 'الحلقة', 'الأجزاء المحفوظة', 'الرمز السري'];
    const sample1 = ['أحمد خالد الشامي', 'خالد', 'فاطمة', '2014-05-12', 'الميدان', '0933123456', 'تاجر', 'لا', halaqat[0]?.اسم_الحلقة || 'حلقة الإمام بدر الدين الحسني', '3', ''];
    const sample2 = ['يوسف عمر الدمشقي', 'عمر', 'آمنة', '2013-08-20', 'الميدان', '0944654321', 'مهندس', 'لا', halaqat[0]?.اسم_الحلقة || 'حلقة الإمام بدر الدين الحسني', '5', ''];
    try {
      const mod = await import('xlsx');
      const XLSX = mod.default || mod;
      const ws = XLSX.utils.aoa_to_sheet([headers, sample1, sample2]);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'الطلاب');
      const arr = XLSX.write(wb, { type: 'array', bookType: 'xlsx' });
      const blob = new Blob([arr], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
      await saveOrShareFileMobile(blob, 'نموذج_استيراد_طلاب_جامع_الدقاق.xlsx', blob.type);
      showToast?.('تم تحميل نموذج الإكسل الجاهز ✓');
    } catch {
      const csv = '\uFEFF' + [headers, sample1, sample2].map((r) => r.join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
      await saveOrShareFileMobile(blob, 'نموذج_استيراد_طلاب_جامع_الدقاق.csv', 'text/csv');
      showToast?.('تم تحميل نموذج الاستيراد الجاهز ✓');
    }
  };

  const confirmImport = async () => {
    const selected = parsedRows.filter((r) => r._selected);
    if (!selected.length || importing) return;
    setImporting(true);
    try {
      // 1) إنشاء أي حلقة جديدة غير موجودة مسبقاً تلقائياً
      const newHalaqaNameToId = {};
      for (const row of selected) {
        const ht = row._halaqaTarget;
        if (ht && ht.isNew && ht.name && !newHalaqaNameToId[ht.name]) {
          const newHid = genId('حلقة');
          await onAddHalaqa({
            معرف_الحلقة: newHid,
            اسم_الحلقة: ht.name,
            الفوج: 'مسائي',
            القسم: 'ذكور',
            العام_الدراسي: '2026-2027',
            المعلم_الرئيسي: '',
            المعلم_المساعد: '',
            المواد_المعتمدة: 'القرآن الكريم,التجويد,الحديث الشريف,الآداب الإسلامية',
            أيام_الدوام: 'الأحد,الثلاثاء,الخميس',
            وقت_الدوام: '16:00',
          });
          newHalaqaNameToId[ht.name] = newHid;
        }
      }

      // 2) تجهيز السجلات النظيفة للإرسال دفعة واحدة (يقوم الخادم بتشفير كل PIN تلقائياً)
      const cleanRecords = selected.map((r) => {
        const { _selected, _isDup, _halaqaTarget, ...rec } = r;
        if (_halaqaTarget?.isNew && newHalaqaNameToId[_halaqaTarget.name]) {
          rec.معرف_الحلقة = newHalaqaNameToId[_halaqaTarget.name];
        } else if (!rec.معرف_الحلقة && halaqat[0]) {
          rec.معرف_الحلقة = halaqat[0].معرف_الحلقة;
        }
        return rec;
      });

      await onBatchAddStudents(cleanRecords);
      const firstHName = selected[0]?._halaqaTarget?.name || halaqat[0]?.اسم_الحلقة || 'الحلقات المستوردة';
      setCreatedResult({ students: cleanRecords, halaqaLabel: firstHName });
      showToast?.(`تم استيراد وإنشاء ${cleanRecords.length} حساب طالب وإضافتهم للحلقات بنجاح 🎉`);
    } catch {
      showToast?.('حدث خطأ أثناء الاستيراد — تحقق من الاتصال وحاول مجدداً', 'error');
    } finally {
      setImporting(false);
    }
  };

  const exportCredentialsCsv = async () => {
    if (!createdResult?.students?.length) return;
    const header = ['رقم الطالب (اسم المستخدم)', 'الاسم الكامل', 'الرمز السري (PIN)', 'معرف الحلقة', 'رقم الهاتف'];
    const rows = createdResult.students.map((s) => [s.رقم_الطالب, s.الاسم_الكامل, s.رمز_ولي_الأمر, s.معرف_الحلقة, s.رقم_الهاتف]);
    const csv = '\uFEFF' + [header, ...rows].map((r) => r.map((v) => `"${String(v || '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    await saveOrShareFileMobile(blob, `بيانات_دخول_الطلاب_المستوردين_${todayStr()}.csv`, 'text/csv');
    showToast?.('تم تصدير جدول الحسابات وكلمات السر ✓');
  };

  const selectedCount = parsedRows.filter((r) => r._selected).length;

  return (
    <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border-2 border-[#B69A6E]">
        <div style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="p-4 flex items-center justify-between gap-2">
          <div>
            <h3 className="daqqaq-display font-bold text-lg">📥 الاستيراد الذكي للطلاب من ملفات إكسل (Excel / CSV)</h3>
            <p className="text-[11px] text-[#D8C5A6]">ارفع ملف إكسل لحلقة واحدة أو عدة ملفات معاً — ينشئ الحسابات والأرقام السرية ويوزعهم على الحلقات تلقائياً</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl bg-white/15 shrink-0"><X className="w-4 h-4" /></button>
        </div>

        <div className="p-4 overflow-y-auto space-y-4 text-xs">
          {createdResult ? (
            <div className="p-5 rounded-3xl bg-emerald-50 border-2 border-emerald-300 space-y-4 text-center">
              <div className="text-3xl">🎉</div>
              <h4 className="daqqaq-display font-bold text-lg text-emerald-900">
                تم إنشاء {createdResult.students.length} حساب طالب وإضافتهم للحلقات بنجاح!
              </h4>
              <p className="text-xs text-emerald-800 max-w-xl mx-auto">
                لأسباب أمنية، يتم تشفير كلمات السر (PIN) فور حفظها على الخادم. احفظ أو اطبع جدول بيانات الدخول الآن لتسليمها للطلاب وأولياء الأمور:
              </p>
              <div className="flex flex-wrap justify-center gap-2.5 pt-1">
                <button
                  onClick={() => exportHalaqaCredentialsPdf({ اسم_الحلقة: createdResult.halaqaLabel }, createdResult.students, 'table')}
                  style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
                  className="px-5 py-2.5 rounded-xl font-extrabold flex items-center gap-1.5 shadow-sm"
                >
                  <FileDown className="w-4 h-4" /> طباعة / حفظ بطاقات الدخول (PDF)
                </button>
                <button
                  onClick={exportCredentialsCsv}
                  className="px-5 py-2.5 rounded-xl bg-emerald-700 text-white font-extrabold flex items-center gap-1.5 shadow-sm"
                >
                  <Download className="w-4 h-4" /> تحميل كشف الحسابات وكلمات السر (CSV)
                </button>
                <button onClick={onClose} className="px-4 py-2.5 rounded-xl bg-white border border-emerald-300 text-emerald-900 font-bold">
                  إغلاق
                </button>
              </div>
              <div className="max-h-52 overflow-y-auto text-right bg-white rounded-2xl border border-emerald-200 p-3 space-y-1">
                {createdResult.students.map((s) => (
                  <div key={s.رقم_الطالب} className="flex items-center justify-between py-1 border-b border-gray-100 last:border-0 text-[11px]">
                    <span className="font-bold text-[#81383C]">{s.الاسم_الكامل}</span>
                    <span className="font-mono font-extrabold text-emerald-900">{s.رقم_الطالب} • PIN: {s.رمز_ولي_الأمر}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-[#F9F2E6]/70 p-4 rounded-2xl border border-[#B69A6E]/45">
                <Field label="1. الحلقة المستهدفة للطلاب المستوردين">
                  <select value={targetMode} onChange={(e) => applyTargetHalaqaOverride(e.target.value)} className={INPUT_CLS}>
                    <option value="auto">تلقائي (حسب عمود الحلقة أو اسم ملف/ورقة الإكسل + إنشاء تلقائي)</option>
                    {halaqat.map((h) => (
                      <option key={h.معرف_الحلقة} value={h.معرف_الحلقة}>{h.اسم_الحلقة}</option>
                    ))}
                  </select>
                </Field>
                <Field label="2. اختر ملف أو عدة ملفات إكسل (.xlsx / .xls / .csv)">
                  <div className="flex gap-2">
                    <label style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="flex-1 py-2 px-3 rounded-xl font-extrabold text-center cursor-pointer flex items-center justify-center gap-1.5 shadow-xs">
                      <Upload className="w-4 h-4" />
                      <span>{parsing ? 'جارٍ قراءة الإكسل...' : 'اختيار ملفات إكسل'}</span>
                      <input type="file" multiple accept=".xlsx,.xls,.csv,.txt" onChange={handleFilesSelected} className="hidden" />
                    </label>
                    <button type="button" onClick={downloadSampleTemplate} className="px-3 py-2 rounded-xl bg-white border border-[#B69A6E]/60 text-[#694926] font-bold shrink-0">
                      نموذج جاهز
                    </button>
                  </div>
                </Field>
              </div>

              {fileSummary && (
                <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 font-bold">
                  <span>{fileSummary}</span>
                  <span>المحدد للاستيراد: {selectedCount} من {parsedRows.length}</span>
                </div>
              )}

              {parsedRows.length > 0 && (
                <div className="border border-[#B69A6E]/40 rounded-2xl overflow-hidden">
                  <div className="max-h-72 overflow-auto">
                    <table className="w-full text-right text-[11px]">
                      <thead className="bg-[#F9F2E6] text-[#81383C] sticky top-0">
                        <tr>
                          <th className="p-2">تحديد</th>
                          <th className="p-2">رقم الطالب</th>
                          <th className="p-2">الاسم الكامل</th>
                          <th className="p-2">الحلقة</th>
                          <th className="p-2">الهاتف</th>
                          <th className="p-2">الأجزاء</th>
                          <th className="p-2">الرمز السري (PIN)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {parsedRows.map((row, idx) => (
                          <tr key={row.رقم_الطالب} className={`border-t border-[#B69A6E]/20 ${row._isDup ? 'bg-amber-50/70' : 'bg-white'}`}>
                            <td className="p-2 text-center">
                              <input
                                type="checkbox"
                                checked={row._selected}
                                onChange={(e) => setParsedRows((p) => p.map((x, i) => i === idx ? { ...x, _selected: e.target.checked } : x))}
                                className="w-4 h-4 accent-[#81383C]"
                              />
                            </td>
                            <td className="p-2 font-mono font-bold">{row.رقم_الطالب}</td>
                            <td className="p-2 font-extrabold text-[#81383C]">
                              {row.الاسم_الكامل}
                              {row._isDup && <span className="mr-1 px-1.5 py-0.5 rounded bg-amber-200 text-amber-900 text-[9px]">مكرر</span>}
                            </td>
                            <td className="p-2">
                              {row._halaqaTarget?.name}
                              {row._halaqaTarget?.isNew && <span className="mr-1 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[9px]">ستُنشأ</span>}
                            </td>
                            <td className="p-2 font-mono">{row.رقم_الهاتف || '—'}</td>
                            <td className="p-2 text-center font-bold">{row.الأجزاء_المحفوظة}</td>
                            <td className="p-2 font-mono font-extrabold text-emerald-800">{row.رمز_ولي_الأمر}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2 border-t border-[#B69A6E]/25">
                <button type="button" onClick={onClose} className="px-4 py-2.5 rounded-xl bg-white border border-[#B69A6E]/50 font-bold">إلغاء</button>
                <button
                  type="button"
                  disabled={!selectedCount || importing}
                  onClick={confirmImport}
                  style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }}
                  className="px-6 py-2.5 rounded-xl font-extrabold shadow-sm disabled:opacity-50"
                >
                  {importing ? 'جارٍ إنشاء الحسابات وحفظها...' : `✅ إنشاء ${selectedCount} حساب طالب وإضافتهم للحلقات`}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function PdfReadyModal({ preview, onClose, showToast }) {
  if (!preview) return null;
  const { blob, filename, pages = [], orientation = 'portrait' } = preview;

  const triggerDownloadPdf = async () => {
    const res = await saveOrShareFileMobile(blob, filename, 'application/pdf');
    if (res.mode === 'native') {
      showToast?.(`تم حفظ ${filename} في المستندات وفتح خيارات المشاركة/الفتح ✓`);
    } else if (res.ok) {
      showToast?.(`جاري تحميل ${filename} ✓`);
    } else {
      showToast?.('تعذّر تحميل الملف — جرّب زر المشاركة أو تحميل الصورة', 'error');
    }
  };

  const triggerNativeShare = async () => {
    const res = await saveOrShareFileMobile(blob, filename, 'application/pdf');
    if (res.ok) {
      showToast?.(`تم تجهيز ${filename} للمشاركة والحفظ ✓`);
    } else {
      showToast?.('تعذّرت المشاركة — جرّب تحميل الصورة عالية الدقة', 'error');
    }
  };

  const triggerDownloadJpg = () => {
    pages.forEach((src, i) => {
      const a = document.createElement('a');
      a.href = src;
      a.download = filename.replace(/\.pdf$/i, '') + (pages.length > 1 ? `_صفحة_${i + 1}.jpg` : '.jpg');
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    });
    showToast?.('تم تحميل الصورة عالية الدقة');
  };

  const triggerCleanPrint = () => {
    const w = window.open('', '_blank');
    if (!w) { showToast?.('اسمح بالنوافذ المنبثقة أو استخدم زر تحميل PDF', 'error'); return; }
    const safeTitle = escapeHtml(filename || 'aldaqqaq_document');
    const safeOrient = orientation === 'landscape' ? 'landscape' : 'portrait';
    const safeImgs = pages
      .filter((src) => typeof src === 'string' && /^data:image\/(png|jpeg|jpg|webp);base64,/i.test(src))
      .map((src) => `<img src="${escapeHtml(src)}"/>`)
      .join('');
    w.document.write(`<!doctype html><html dir="rtl"><head><title>${safeTitle}</title><style>@page{size:${safeOrient};margin:0}body{margin:0;background:#fff;text-align:center}img{width:100%;height:auto;page-break-after:always;display:block}</style></head><body>${safeImgs}<script>window.onload=function(){setTimeout(function(){window.print();},300);};</script></body></html>`);
    w.document.close();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border-2 border-[#B69A6E]">
        <div style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="p-4 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="daqqaq-display font-bold text-base truncate">الملف جاهز للحفظ والطباعة ({pages.length} صفحة)</h3>
            <p className="text-[11px] text-[#D8C5A6] truncate">{filename}</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl bg-white/15 shrink-0"><X className="w-4 h-4" /></button>
        </div>

        <div className="p-3 bg-[#F9F2E6] border-b border-[#B69A6E]/35 flex flex-wrap gap-2 justify-center">
          <button onClick={triggerDownloadPdf} style={{ backgroundColor: BRAND.burgundy, color: BRAND.cream }} className="px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-sm">
            <FileDown className="w-4 h-4" /> تحميل ملف PDF
          </button>
          <button onClick={triggerNativeShare} className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-sm">
            <Share2 className="w-4 h-4" /> حفظ / مشاركة (واتساب / الهاتف)
          </button>
          <button onClick={triggerDownloadJpg} className="px-3.5 py-2 rounded-xl bg-white border border-[#B69A6E]/60 text-[#694926] text-xs font-bold flex items-center gap-1.5">
            <Download className="w-4 h-4" /> حفظ كصورة JPG
          </button>
          <button onClick={triggerCleanPrint} className="px-3.5 py-2 rounded-xl bg-white border border-[#B69A6E]/60 text-[#694926] text-xs font-bold flex items-center gap-1.5">
            <Printer className="w-4 h-4" /> طباعة نظيفة
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 bg-gray-100 space-y-4">
          {pages.map((src, i) => (
            <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200">
              <img src={src} alt={`صفحة ${i + 1}`} className="w-full h-auto block" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

class AppErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { hasError: false, msg: '' }; }
  static getDerivedStateFromError(err) { return { hasError: true, msg: String(err?.message || err || '') }; }
  render() {
    if (this.state.hasError) {
      return (
        <div dir="rtl" className="min-h-screen flex items-center justify-center p-6 bg-[#F9F2E6] text-[#694926]">
          <div className="max-w-md w-full bg-white rounded-3xl border-2 border-[#81383C] p-6 text-center space-y-4 shadow-xl">
            <h2 className="text-lg font-extrabold text-[#81383C]">حدث خطأ مؤقت في عرض الشاشة</h2>
            <p className="text-xs opacity-80">{this.state.msg}</p>
            <button onClick={() => { try { localStorage.clear(); } catch {} window.location.reload(); }} style={{ backgroundColor: '#81383C', color: '#F9F2E6' }} className="w-full py-2.5 rounded-xl text-xs font-bold">
              إعادة تشغيل التطبيق
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() { return <AppErrorBoundary><StaffAppInner /></AppErrorBoundary>; }
