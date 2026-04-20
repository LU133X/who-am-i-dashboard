import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { toPng } from 'html-to-image';

interface ShareResultButtonProps {
  characterName: string;
  matchPercent: number;
  description?: string;
  /** Optional ref to a DOM node to snapshot as a PNG card. */
  cardRef?: React.RefObject<HTMLElement | null>;
}

/**
 * Two-action share control: copy share text + download result as PNG.
 */
export function ShareResultButton({
  characterName,
  matchPercent,
  description,
  cardRef,
}: ShareResultButtonProps) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const lockRef = useRef(false);

  const link = typeof window !== 'undefined' ? window.location.origin : '';
  const shareText = `I got ${characterName} (${matchPercent}%) on Who Am I! Discover your true self: ${link}`;

  const handleCopy = async () => {
    try {
      const canShare = typeof navigator !== 'undefined' && !!navigator.share;
      if (canShare) {
        await navigator.share({ title: 'Who Am I', text: shareText, url: link });
        return;
      }
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* user cancelled — no-op */
    }
  };

  const handleDownload = async () => {
    if (lockRef.current) return;
    lockRef.current = true;
    setDownloading(true);
    try {
      const node = cardRef?.current ?? document.body;
      const dataUrl = await toPng(node, {
        cacheBust: true,
        backgroundColor: '#000000',
        pixelRatio: 2,
      });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `who-am-i-${characterName.toLowerCase().replace(/\s+/g, '-')}.png`;
      a.click();
    } catch (e) {
      console.error('PNG export failed:', e);
    } finally {
      setDownloading(false);
      lockRef.current = false;
    }
  };

  const btnStyle = {
    background: 'rgba(201,165,59,0.12)',
    border: '1px solid rgba(201,165,59,0.4)',
    color: '#c9a53b',
  };

  return (
    <div className="flex flex-wrap justify-center gap-3">
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={handleCopy}
        className="px-5 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all"
        style={btnStyle}
      >
        {copied ? '✓ Copied' : 'Share ✦'}
      </motion.button>

      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        onClick={handleDownload}
        disabled={downloading}
        className="px-5 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all disabled:opacity-60"
        style={btnStyle}
      >
        {downloading ? 'Saving…' : 'Save Card ⤓'}
      </motion.button>
    </div>
  );
}
