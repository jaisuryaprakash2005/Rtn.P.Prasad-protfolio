import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/** The handshake film (public/media/ir-handshake.mp4): 5 s, 16:9. Shown only once an enquiry is sent. */
export const HANDSHAKE_SRC = '/media/ir-handshake.mp4';

let warmed = false;
/**
 * Starts downloading the film in the background, so it is ready to play the moment the enquiry is
 * sent. Called when the visitor first starts filling in the form; it runs once per visit.
 */
export function warmHandshake() {
  if (warmed || typeof document === 'undefined') return;
  warmed = true;
  const v = document.createElement('video');
  v.muted = true;
  v.preload = 'auto';
  v.src = HANDSHAKE_SRC;
  v.load();
}

export type HandshakeVideoStatus = 'connecting' | 'success' | 'error';

/**
 * The handshake in the enquiry modal, framed in gold on the white dialog. The film plays once, in full
 * colour, from the moment the enquiry is sent and then rests on its last frame; on success the light warms. `onSettled` fires once the outcome has been shown long
 * enough for the message to follow it, as the old drawn emblem did.
 */
export default function HandshakeVideo({ status, onSettled, className = '' }: { status: HandshakeVideoStatus; onSettled?: (s: 'success' | 'error') => void; className?: string }) {
  const reduce = useReducedMotion() ?? false;
  const video = useRef<HTMLVideoElement>(null);
  const settled = useRef(onSettled);
  settled.current = onSettled;

  // always start the film from the beginning when the dialog opens
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.currentTime = 0;
    if (!reduce) v.play().catch(() => {});
  }, [reduce]);

  useEffect(() => {
    if (status === 'connecting') return;
    const t = window.setTimeout(() => settled.current?.(status), reduce ? 250 : status === 'success' ? 1500 : 700);
    return () => window.clearTimeout(t);
  }, [status, reduce]);

  const label =
    status === 'success' ? 'Two business people shaking hands' : status === 'error' ? 'A handshake, dimmed while the enquiry is not sent' : 'Two business people shaking hands while your enquiry is sent';

  return (
    <motion.div
      role="img"
      aria-label={label}
      className={`relative mx-auto aspect-video w-full max-w-[560px] select-none ${className}`}
      initial={reduce ? false : { opacity: 0, scale: 0.86, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* warm light behind the clasp, stronger once the enquiry is received */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-12%] rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(201,160,140,0.4), rgba(140,100,82,0.1) 55%, transparent 75%)' }}
        animate={{ opacity: status === 'success' ? 1 : status === 'error' ? 0.15 : 0.55, scale: status === 'success' ? 1.08 : 1 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      />
      <motion.video
        ref={video}
        src={HANDSHAKE_SRC}
        muted
        playsInline
        autoPlay={!reduce}
        preload="auto"
        aria-hidden="true"
        className="relative h-full w-full rounded-[22px] bg-black object-cover shadow-[0_40px_80px_-40px_rgba(81,65,59,0.6)] ring-1 ring-[#c9a08c]/50"
        // the frame opens from the centre outward, as the two hands meet
        initial={reduce ? false : { clipPath: 'inset(0% 50% 0% 50% round 22px)' }}
        animate={{
          clipPath: 'inset(0% 0% 0% 0% round 22px)',
          // always in full colour; a little richer once the enquiry is received
          filter: status === 'success' ? 'brightness(1.08) saturate(1.15)' : 'brightness(1) saturate(1.05)',
          scale: status === 'success' ? 1.04 : 1,
        }}
        transition={{ duration: 1.1, ease: 'easeOut', clipPath: { duration: 1.2, delay: 0.15, ease: [0.76, 0, 0.24, 1] } }}
      />
      {/* a gold seal ring that draws itself on success */}
      {status === 'success' && !reduce && (
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ecdcd3]/70"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: [0, 0.9, 0], scale: [0.7, 1.05, 1.3] }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />
      )}
    </motion.div>
  );
}
