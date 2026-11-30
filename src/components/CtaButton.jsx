import { useNeed } from '../lib/need.jsx';
import Icon from './Icon.jsx';

// Nút CTA chính: luôn đi qua selectNeed để ghi nhu cầu và cuộn tới form.
export default function CtaButton({ need, from, children, variant = 'primary', className = '' }) {
  const { selectNeed } = useNeed();
  return (
    <button type="button" className={`btn btn--${variant} ${className}`} onClick={() => selectNeed(need, from)}>
      <span>{children}</span>
      <Icon name="arrow" size={18} />
    </button>
  );
}
