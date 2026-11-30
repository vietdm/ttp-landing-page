import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { DEFAULT_NEED, NEED_KEYS } from '../data/site.js';
import { track } from './track.js';

const NeedContext = createContext(null);

export function NeedProvider({ children }) {
  const [need, setNeed] = useState(DEFAULT_NEED);
  // Tăng mỗi lần chọn để form biết phải quay về trạng thái nhập (kể cả khi đã gửi xong).
  const [selectSeq, setSelectSeq] = useState(0);

  // Mọi nút CTA đi qua hàm này: ghi nhu cầu → đặt lại form → cuộn tới form.
  const selectNeed = useCallback((key = DEFAULT_NEED, from = 'unknown') => {
    const k = NEED_KEYS.includes(key) ? key : DEFAULT_NEED;
    setNeed(k);
    setSelectSeq((n) => n + 1);
    track('cta_click', { need: k, from });
    const form = document.getElementById('dang-ky');
    if (form) {
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      form.scrollIntoView?.({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      // Đặt con trỏ vào ô đầu tiên sau khi cuộn xong — trừ khi người dùng đã tự bấm vào form.
      window.setTimeout(() => {
        if (form.contains(document.activeElement)) return;
        document.getElementById('lead-name')?.focus({ preventScroll: true });
      }, reduce ? 0 : 500);
    }
  }, []);

  const clearNeed = useCallback(() => setNeed(DEFAULT_NEED), []);

  const value = useMemo(() => ({ need, selectNeed, clearNeed, selectSeq }), [need, selectNeed, clearNeed, selectSeq]);
  return <NeedContext.Provider value={value}>{children}</NeedContext.Provider>;
}

export function useNeed() {
  const ctx = useContext(NeedContext);
  if (!ctx) throw new Error('useNeed phải nằm trong NeedProvider');
  return ctx;
}
