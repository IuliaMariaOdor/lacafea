// Citește un fișier de articol (.md): antetul dintre "---" și textul de dedesubt.
// Fișierul este folosit atât de site (browser) cât și de scriptul de build (Node).

export function parseArticle(raw) {
  const text = raw.replace(/\r\n/g, '\n').replace(/^﻿/, '');
  const match = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: text.trim() };

  const meta = {};
  for (const line of match[1].split('\n')) {
    const i = line.indexOf(':');
    if (i === -1) continue;
    const key = line.slice(0, i).trim();
    let value = line.slice(i + 1).trim();
    if (/^(['"]).*\1$/.test(value)) value = value.slice(1, -1);
    if (key) meta[key] = value;
  }
  return { meta, body: match[2].trim() };
}

// Primele propoziții din text, fără formatare – pentru descrieri și Facebook.
export function makeExcerpt(body, max = 160) {
  const plain = body
    .split(/\n\s*\n/)
    .filter((b) => !/^(#|-|>)/.test(b.trim()))
    .join(' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (plain.length <= max) return plain;
  return plain.slice(0, plain.lastIndexOf(' ', max)) + '…';
}

export function readingTime(body) {
  const words = body.split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

// ---------- Rețete ----------
// În antetul unei rețete pot apărea: pregatire, gatire, asteptare (dospire, răcire...) și portii.
// Timpii se scriu ca „45 min”, „2 h” sau „1 h 30 min”.

export function parseMinutes(text = '') {
  const h = /(\d+(?:[.,]\d+)?)\s*(?:h|ore|oră|ora)\b/i.exec(text);
  const m = /(\d+)\s*min/i.exec(text);
  if (!h && !m) return 0;
  return Math.round((h ? parseFloat(h[1].replace(',', '.')) * 60 : 0) + (m ? parseInt(m[1], 10) : 0));
}

// 90 → "PT1H30M" (formatul cerut de Google pentru timpii rețetelor)
export function isoDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `PT${h ? h + 'H' : ''}${m || !h ? m + 'M' : ''}`;
}

export function recipeInfo(meta) {
  if (!meta.pregatire && !meta.gatire && !meta.portii) return null;
  return {
    prep: meta.pregatire || '',
    cook: meta.gatire || '',
    wait: meta.asteptare || '',
    servings: meta.portii || '',
  };
}

// Ingredientele (listele de sub „## Ingrediente”) și pașii (listele numerotate de sub
// „## Mod de preparare”), pentru datele de rețetă citite de Google.
export function recipeParts(body) {
  const ingredients = [];
  const steps = [];
  let section = '';
  for (const raw of body.split('\n')) {
    const line = raw.trim();
    if (line.startsWith('## ')) section = line.slice(3).toLowerCase();
    const clean = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '').trim();
    if (section.startsWith('ingrediente') && line.startsWith('- ')) ingredients.push(clean(line.slice(2)));
    if (section.includes('preparare') && /^\d+\. /.test(line)) steps.push(clean(line.replace(/^\d+\. /, '')));
  }
  return { ingredients, steps };
}

// Un articol cu data în viitor nu apare pe site până în ziua respectivă (programare).
export function isPublished(meta, today = new Date()) {
  if (meta.ascuns === 'da') return false;
  if (!meta.data) return true;
  return new Date(meta.data) <= today;
}
