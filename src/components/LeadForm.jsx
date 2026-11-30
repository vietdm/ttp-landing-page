import { useEffect, useRef, useState } from 'react';
import vi from '../content/vi.js';
import { CHILD_AGE_KEYS, CITY_KEYS, CONTACT, DEFAULT_NEED } from '../data/site.js';
import { buildLead, isValidPhone, submitLead } from '../lib/lead.js';
import { useNeed } from '../lib/need.jsx';
import { track } from '../lib/track.js';
import Icon from './Icon.jsx';

const EMPTY = { name: '', phone: '', childAge: '', city: '', note: '' };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'name';
  if (!isValidPhone(v.phone)) e.phone = 'phone';
  if (!v.childAge) e.childAge = 'childAge';
  if (!v.city) e.city = 'city';
  return e;
}

export default function LeadForm({ submit = submitLead }) {
  const t = vi.form;
  const { need, clearNeed, selectSeq } = useNeed();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | error | done
  const firstSeq = useRef(selectSeq);

  // Bấm một CTA sau khi đã gửi xong → mở lại form để gửi yêu cầu mới.
  useEffect(() => {
    if (selectSeq !== firstSeq.current) setStatus((s) => (s === 'done' ? 'idle' : s));
  }, [selectSeq]);

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    const firstBad = Object.keys(errs)[0];
    if (firstBad) {
      document.getElementById(`lead-${firstBad === 'childAge' ? 'child-age' : firstBad}`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      await submit(buildLead(values, need));
      track('lead_submit', { need });
      setStatus('done');
      setValues(EMPTY);
    } catch (err) {
      console.error('[lead]', err);
      setStatus('error');
    }
  }

  const fieldErr = (k) => (errors[k] ? { 'aria-invalid': 'true', 'aria-describedby': `lead-${k}-err` } : {});
  const errMsg = (k) => errors[k] && <p className="field__err" id={`lead-${k}-err`}>{t.errors[k]}</p>;

  return (
    <section className="section lead" id="dang-ky" aria-labelledby="lead-title">
      <div className="container lead__grid">
        <div className="lead__intro">
          <p className="eyebrow eyebrow--light">{t.eyebrow}</p>
          <h2 id="lead-title">{t.title}</h2>
          <p>{t.lead}</p>
          <div className="lead__alt">
            <p>{t.altPrefix}</p>
            <a href={`tel:${CONTACT.hotlineHNTel}`}><Icon name="phone" size={18} />{CONTACT.hotlineHN} <small>({vi.footer.hn})</small></a>
            <a href={`tel:${CONTACT.hotlineHCMTel}`}><Icon name="phone" size={18} />{CONTACT.hotlineHCM} <small>({vi.footer.hcm})</small></a>
            <a href={CONTACT.zalo} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} />{t.altOr} {t.altZalo}</a>
          </div>
        </div>

        <div className="lead__card">
          {status === 'done' ? (
            <div className="lead__thanks" role="status">
              <span className="lead__thanks-icon"><Icon name="check" size={32} /></span>
              <h3>{t.thanksTitle}</h3>
              <p>{t.thanksText}</p>
              <button type="button" className="btn btn--link" onClick={() => setStatus('idle')}>{t.thanksAgain}</button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate aria-describedby="lead-privacy">
              {need !== DEFAULT_NEED && (
                <div className="chip-row">
                  <span className="chip-row__label">{t.needLabel}</span>
                  <span className="chip" data-testid="need-chip">
                    {t.needs[need]}
                    <button type="button" onClick={clearNeed} aria-label={`${t.needRemove}: ${t.needs[need]}`}>
                      <Icon name="x" size={14} />
                    </button>
                  </span>
                </div>
              )}

              <div className="field">
                <label htmlFor="lead-name">{t.fields.name} <span aria-hidden="true">*</span></label>
                <input id="lead-name" name="name" autoComplete="name" placeholder={t.fields.namePlaceholder}
                  value={values.name} onChange={set('name')} required {...fieldErr('name')} />
                {errMsg('name')}
              </div>

              <div className="field">
                <label htmlFor="lead-phone">{t.fields.phone} <span aria-hidden="true">*</span></label>
                <input id="lead-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder={t.fields.phonePlaceholder}
                  value={values.phone} onChange={set('phone')} required {...fieldErr('phone')} />
                {errMsg('phone')}
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="lead-child-age">{t.fields.childAge} <span aria-hidden="true">*</span></label>
                  <select id="lead-child-age" name="childAge" value={values.childAge} onChange={set('childAge')} required {...fieldErr('childAge')}>
                    <option value="" disabled>{t.fields.childAgePlaceholder}</option>
                    {CHILD_AGE_KEYS.map((k) => <option key={k} value={k}>{t.childAges[k]}</option>)}
                  </select>
                  {errMsg('childAge')}
                </div>

                <fieldset className="field" {...(errors.city ? { 'aria-describedby': 'lead-city-err' } : {})}>
                  <legend>{t.fields.city} <span aria-hidden="true">*</span></legend>
                  <div className="segmented">
                    {CITY_KEYS.map((k, i) => (
                      <label key={k}>
                        <input type="radio" name="city" value={k} id={i === 0 ? 'lead-city' : undefined}
                          checked={values.city === k} onChange={set('city')} />
                        <span>{t.cities[k]}</span>
                      </label>
                    ))}
                  </div>
                  {errMsg('city')}
                </fieldset>
              </div>

              <div className="field">
                <label htmlFor="lead-note">{t.fields.note} <small>({t.fields.noteOptional})</small></label>
                <textarea id="lead-note" name="note" rows="3" placeholder={t.fields.notePlaceholder}
                  value={values.note} onChange={set('note')} />
              </div>

              {status === 'error' && (
                <div className="lead__error" role="alert">
                  <strong>{t.failTitle}</strong>{' '}
                  {t.failText.split('{hotline}')[0]}
                  <a href={`tel:${CONTACT.hotlineHNTel}`}>{CONTACT.hotlineHN}</a>
                  {t.failText.split('{hotline}')[1]}
                </div>
              )}

              <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={status === 'sending'}>
                <span>{status === 'sending' ? t.sending : t.submit}</span>
                {status !== 'sending' && <Icon name="arrow" size={18} />}
              </button>
              <p className="fine" id="lead-privacy">{t.privacy}</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
