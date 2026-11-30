import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi as vitest } from 'vitest';
import App from '../App.jsx';
import vi from '../content/vi.js';
import { buildLead, isValidPhone, normalizePhone, submitLead } from '../lib/lead.js';

const re = (s) => new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

function setup(submitLead = vitest.fn().mockResolvedValue({ ok: true })) {
  const user = userEvent.setup();
  render(<App submitLead={submitLead} />);
  return { user, submitLead };
}

async function fillForm(user, { name = 'Nguyễn Thu Hà', phone = '0963 459 888' } = {}) {
  await user.type(screen.getByLabelText(re(vi.form.fields.name)), name);
  await user.type(screen.getByLabelText(re(vi.form.fields.phone)), phone);
  await user.selectOptions(screen.getByLabelText(re(vi.form.fields.childAge)), '1-3y');
  await user.click(screen.getByRole('radio', { name: vi.form.cities.hn }));
}

describe('trang', () => {
  it('có một h1 đúng tiêu đề hero', () => {
    setup();
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent(vi.hero.title);
  });

  it('index.html có title mới và đang chặn lập chỉ mục (giai đoạn so sánh)', () => {
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
    expect(html).toContain(`<title>${vi.meta.title}</title>`);
    expect(html).toMatch(/<meta name="robots" content="noindex/);
  });

  it('không có câu hỏi FAQ trùng nhau và câu đầu mở sẵn', () => {
    setup();
    const qs = vi.faq.items.map((i) => i.q);
    expect(new Set(qs).size).toBe(qs.length);
    const first = screen.getByText(qs[0]).closest('details');
    expect(first).toHaveAttribute('open');
  });
});

describe('CTA → form', () => {
  it('nút chọn gói ghi nhận đúng gói vào form, bỏ chọn thì về tư vấn chung', async () => {
    const { user } = setup();
    expect(screen.queryByTestId('need-chip')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: vi.pricing.packages['24-24'].cta }));
    expect(screen.getByTestId('need-chip')).toHaveTextContent(vi.form.needs['24-24']);

    await user.click(screen.getByRole('button', { name: vi.pricing.extraCta }));
    expect(screen.getByTestId('need-chip')).toHaveTextContent(vi.form.needs['gds-1-1']);

    await user.click(screen.getByRole('button', { name: re(vi.form.needRemove) }));
    expect(screen.queryByTestId('need-chip')).not.toBeInTheDocument();
  });

  it('CTA chung không hiện chip', async () => {
    const { user } = setup();
    await user.click(screen.getAllByRole('button', { name: re(vi.hero.cta) })[0]);
    expect(screen.queryByTestId('need-chip')).not.toBeInTheDocument();
  });
});

describe('gửi form', () => {
  it('báo lỗi từng trường khi bỏ trống, không gửi', async () => {
    const { user, submitLead } = setup();
    await user.click(screen.getByRole('button', { name: re(vi.form.submit) }));
    expect(screen.getByText(vi.form.errors.name)).toBeInTheDocument();
    expect(screen.getByText(vi.form.errors.phone)).toBeInTheDocument();
    expect(screen.getByText(vi.form.errors.childAge)).toBeInTheDocument();
    expect(screen.getByText(vi.form.errors.city)).toBeInTheDocument();
    expect(submitLead).not.toHaveBeenCalled();
  });

  it('gửi đúng dữ liệu (key + nhãn + nguồn), hiện lời cảm ơn, gửi lại được', async () => {
    const { user, submitLead } = setup();
    await user.click(screen.getByRole('button', { name: vi.pricing.packages['so-sinh'].cta }));
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: re(vi.form.submit) }));

    expect(submitLead).toHaveBeenCalledTimes(1);
    const lead = submitLead.mock.calls[0][0];
    expect(lead).toMatchObject({
      name: 'Nguyễn Thu Hà',
      phone: '0963459888',
      childAge: '1-3y',
      childAgeLabel: vi.form.childAges['1-3y'],
      city: 'hn',
      cityLabel: vi.form.cities.hn,
      need: 'so-sinh',
      needLabel: vi.form.needs['so-sinh'],
      source: 'landing-v2',
      lang: 'vi',
    });

    expect(await screen.findByText(vi.form.thanksTitle)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: vi.form.thanksAgain }));
    expect(screen.getByLabelText(re(vi.form.fields.name))).toHaveValue('');
  });

  it('bấm CTA sau khi đã gửi xong thì mở lại form', async () => {
    const { user } = setup();
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: re(vi.form.submit) }));
    await screen.findByText(vi.form.thanksTitle);
    await user.click(screen.getByRole('button', { name: vi.pricing.packages['tre-nho'].cta }));
    expect(screen.getByTestId('need-chip')).toHaveTextContent(vi.form.needs['tre-nho']);
  });

  it('lỗi máy chủ: hiện thông báo kèm hotline, giữ nguyên dữ liệu đã nhập', async () => {
    const { user } = setup(vitest.fn().mockRejectedValue(new Error('500')));
    vitest.spyOn(console, 'error').mockImplementation(() => {});
    await fillForm(user);
    await user.click(screen.getByRole('button', { name: re(vi.form.submit) }));
    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(vi.form.failTitle);
    expect(within(alert).getByRole('link')).toHaveAttribute('href', 'tel:0963459888');
    expect(screen.getByLabelText(re(vi.form.fields.name))).toHaveValue('Nguyễn Thu Hà');
  });
});

describe('lead.js', () => {
  it('chuẩn hoá và kiểm tra số điện thoại', () => {
    expect(normalizePhone('+84 963.459.888')).toBe('0963459888');
    expect(normalizePhone('84963459888')).toBe('0963459888');
    expect(isValidPhone('0963 459 888')).toBe(true);
    expect(isValidPhone('12345')).toBe(false);
  });

  it('gửi POST text/plain tới endpoint, báo lỗi khi máy chủ lỗi', async () => {
    const lead = buildLead({ name: 'A', phone: '0963459888', childAge: '0-3m', city: 'hcm', note: '' }, 'tu-van');
    const ok = vitest.fn().mockResolvedValue({ ok: true });
    await submitLead(lead, { endpoint: 'https://example.test/lead', fetchImpl: ok });
    const [url, init] = ok.mock.calls[0];
    expect(url).toBe('https://example.test/lead');
    expect(init.method).toBe('POST');
    expect(JSON.parse(init.body)).toMatchObject({ need: 'tu-van', cityLabel: 'TP.HCM' });

    const bad = vitest.fn().mockResolvedValue({ ok: false, status: 500 });
    await expect(submitLead(lead, { endpoint: 'https://example.test/lead', fetchImpl: bad })).rejects.toThrow();
  });
});
