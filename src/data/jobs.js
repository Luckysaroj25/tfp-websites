// Job openings for the Careers section.
//
// When JOBS_SHEET_CSV (in site.js) is set, the jobs are read LIVE from the published
// Google Sheet every time someone opens the page, so no rebuild is needed to post or
// close a job. When it is empty, the JOBS list in site.js is used instead.
import { useEffect, useState } from 'react'
import { JOBS, JOBS_SHEET_CSV } from './site'

// Local date as YYYY-MM-DD (avoids the UTC shift of toISOString in India).
export const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export const isOpen = (j) => !j.closes || j.closes >= today()

// ---------------------------------------------------------------- CSV ----
// Handles quoted cells, commas and line breaks inside cells, and "" escapes.
export function parseCSV(text) {
  const rows = []
  let row = [], cell = '', q = false
  text = text.replace(/^﻿/, '')
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (q) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++ }
      else if (c === '"') q = false
      else cell += c
    } else if (c === '"') q = true
    else if (c === ',') { row.push(cell); cell = '' }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++
      row.push(cell); rows.push(row); row = []; cell = ''
    } else cell += c
  }
  if (cell !== '' || row.length) { row.push(cell); rows.push(row) }
  return rows.filter((r) => r.some((x) => x.trim() !== ''))
}

const MONTHS = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 }

// Accepts 2026-12-31, 31/12/2026, 31-12-2026, 31.12.2026 and 31 Dec 2026. Returns YYYY-MM-DD or ''.
export function toISODate(v) {
  const s = String(v || '').trim()
  if (!s) return ''
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/)
  if (m) return `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}`
  m = s.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/) // Indian order: day/month/year
  if (m) return `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}`
  m = s.match(/^(\d{1,2})[\s-]+([A-Za-z]{3})[A-Za-z]*[\s,-]+(\d{4})$/)
  if (m && MONTHS[m[2].toLowerCase()]) return `${m[3]}-${String(MONTHS[m[2].toLowerCase()]).padStart(2, '0')}-${m[1].padStart(2, '0')}`
  return ''
}

const list = (v, sep) => String(v || '').split(sep).map((x) => x.replace(/^[\s•\-*]+/, '').trim()).filter(Boolean)
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// Turns sheet rows into job objects. Header names are matched loosely (case and spaces ignored).
export function rowsToJobs(rows) {
  if (!rows.length) return []
  const head = rows[0].map((h) => h.toLowerCase().replace(/[^a-z]/g, ''))
  const col = (r, ...names) => {
    for (const n of names) { const i = head.indexOf(n); if (i >= 0) return (r[i] || '').trim() }
    return ''
  }
  return rows.slice(1).map((r) => {
    const title = col(r, 'title', 'jobtitle', 'position')
    const active = /^(yes|y|true|1|active|open)$/i.test(col(r, 'active', 'show', 'status'))
    return {
      id: slug(title),
      active,
      title,
      location: col(r, 'location') || 'Mumbai',
      areas: list(col(r, 'areas', 'area'), /[,;]/),
      type: col(r, 'type', 'jobtype'),
      experience: col(r, 'experience'),
      salary: col(r, 'salary'),
      highlight: col(r, 'highlight', 'whyjoin'),
      summary: col(r, 'summary', 'about', 'description'),
      duties: list(col(r, 'duties', 'responsibilities', 'whatyoulldo'), /\r?\n|;/),
      posted: toISODate(col(r, 'posted', 'dateposted')) || today(),
      closes: toISODate(col(r, 'closes', 'closingdate', 'lastdate')),
    }
  }).filter((j) => j.title && j.active)
}

// React hook: { jobs, status } where status is 'loading' | 'ready' | 'error'.
export function useJobs() {
  const live = Boolean(JOBS_SHEET_CSV)
  const [state, setState] = useState(() => (live ? { jobs: [], status: 'loading' } : { jobs: JOBS.filter(isOpen), status: 'ready' }))
  useEffect(() => {
    if (!live) return
    let cancelled = false
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 10000)
    const url = JOBS_SHEET_CSV + (JOBS_SHEET_CSV.includes('?') ? '&' : '?') + 't=' + Math.floor(Date.now() / 60000)
    fetch(url, { signal: ctrl.signal })
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.text() })
      .then((t) => {
        if (/^\s*</.test(t)) throw new Error('Sheet is not published as CSV')
        if (!cancelled) setState({ jobs: rowsToJobs(parseCSV(t)).filter(isOpen), status: 'ready' })
      })
      // If the sheet can't be reached we show no jobs (never old ones) and keep the "Send your CV" box.
      .catch(() => { if (!cancelled) setState({ jobs: [], status: 'error' }) })
      .finally(() => clearTimeout(timer))
    return () => { cancelled = true; ctrl.abort(); clearTimeout(timer) }
  }, [live])
  return state
}
