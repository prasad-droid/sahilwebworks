import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import '../styles/backtotop.css';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button className="back-to-top" onClick={scrollTop} aria-label="Back to top">
      <ArrowUp size={22} />
    </button>
  );
};

export default BackToTop;


