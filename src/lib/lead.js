import vi from '../content/vi.js';
import { LEAD_SOURCE } from '../data/site.js';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'];

export function readUtm(search = typeof window !== 'undefined' ? window.location.search : '') {
  const params = new URLSearchParams(search);
  const out = {};
  for (const k of UTM_KEYS) if (params.get(k)) out[k] = params.get(k);
  return out;
}

// Chuẩn hoá SĐT Việt Nam: bỏ khoảng trắng/dấu chấm, +84 → 0.
export function normalizePhone(raw) {
  let p = String(raw || '').replace(/[\s.\-()]/g, '');
  if (p.startsWith('+84')) p = '0' + p.slice(3);
  else if (p.startsWith('84') && p.length === 11) p = '0' + p.slice(2);
  return p;
}

export function isValidPhone(raw) {
  return /^0\d{9}$/.test(normalizePhone(raw));
}

// Payload gửi đi: lưu key để máy đọc, kèm nhãn tiếng Việt cho người nhận đọc.
export function buildLead(values, need, extra = {}) {
  const f = vi.form;
  return {
    name: values.name.trim(),
    phone: normalizePhone(values.phone),
    childAge: values.childAge,
    childAgeLabel: f.childAges[values.childAge] || '',
    city: values.city,
    cityLabel: f.cities[values.city] || '',
    need,
    needLabel: f.needs[need] || '',
    note: values.note.trim(),
    source: LEAD_SOURCE,
    lang: 'vi',
    page: typeof window !== 'undefined' ? window.location.href : '',
    submittedAt: new Date().toISOString(),
    ...readUtm(),
    ...extra,
  };
}

export class LeadError extends Error {}

// Gửi lead tới VITE_LEAD_ENDPOINT (Apps Script, webhook CRM, Make/Zapier…).
// Chưa cấu hình: bản dev giả lập thành công để xem luồng; bản build báo lỗi
// để không âm thầm làm mất lead.
export async function submitLead(lead, { endpoint = import.meta.env.VITE_LEAD_ENDPOINT, fetchImpl = fetch } = {}) {
  if (!endpoint) {
    if (import.meta.env.DEV || import.meta.env.MODE === 'test') {
      console.info('[lead] VITE_LEAD_ENDPOINT chưa cấu hình — giả lập gửi thành công', lead);
      await new Promise((r) => setTimeout(r, 400));
      return { ok: true, simulated: true };
    }
    throw new LeadError('VITE_LEAD_ENDPOINT chưa được cấu hình');
  }
  // text/plain để tránh preflight CORS (Google Apps Script không trả lời OPTIONS).
  const res = await fetchImpl(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(lead),
  });
  if (!res.ok) throw new LeadError(`Máy chủ trả về ${res.status}`);
  return { ok: true };
}
