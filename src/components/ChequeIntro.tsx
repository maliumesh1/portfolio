import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { profile } from '../data/portfolio';
import { EASE } from './fx';

// Dummy cheque only: no real bank, logo or account number.
export default function ChequeIntro({ onDone }: { onDone: () => void }) {
  const still = useReducedMotion();

  useEffect(() => {
    const t = window.setTimeout(onDone, still ? 800 : 3200);
    return () => clearTimeout(t);
  }, [onDone, still]);

  return (
    <motion.div
      className="fixed inset-0 z-[300] flex cursor-pointer flex-col items-center justify-center gap-8 bg-ink px-5"
      onClick={onDone}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
    >
      <div className="relative aspect-[2.2/1] w-full max-w-2xl overflow-hidden rounded-md bg-[#e9f1ec] text-[#14233b] shadow-2xl [container-type:inline-size] [background-image:repeating-linear-gradient(135deg,rgba(20,90,110,0.07)_0_1px,transparent_1px_7px)]">
        <span aria-hidden className="absolute inset-0 flex -rotate-12 items-center justify-center text-[11cqw] font-black tracking-[0.3em] text-black/[0.05]">SPECIMEN</span>

        <div className="absolute left-[4cqw] top-[3cqw]">
          <p className="text-[3.4cqw] font-extrabold leading-tight text-[#0b3d6e]">NavBharat Bank</p>
          <p className="text-[1.5cqw]">Sample Branch · IFSC: NVBT0000000</p>
        </div>
        <span className="absolute left-[36cqw] top-[2cqw] -rotate-12 border-y border-black/60 px-[1cqw] text-[1.4cqw] font-bold">A/C PAYEE ONLY</span>

        <div className="absolute right-[4cqw] top-[3cqw]">
          <div className="flex">
            {'27122026'.split('').map((d, i) => (
              <span key={i} className="flex h-[3.6cqw] w-[2.8cqw] items-center justify-center border border-black/40 bg-white/60 font-mono text-[1.8cqw]">{d}</span>
            ))}
          </div>
          <p className="flex justify-between text-[1.2cqw] tracking-[0.3em] text-black/50"><span>DD</span><span>MM</span><span>YYYY</span></p>
        </div>

        <div className="absolute inset-x-[4cqw] top-[12cqw] flex items-end gap-[1cqw] border-b border-black/40 text-[2cqw]">
          <span>Pay</span>
          <span className="flex-1 font-serif text-[3cqw] italic">{profile.fullName}</span>
          <span>Or Bearer</span>
        </div>
        <div className="absolute left-[4cqw] right-[30cqw] top-[18cqw] flex items-end gap-[1cqw] border-b border-black/40 text-[2cqw]">
          <span>Rupees</span>
          <span className="font-serif text-[2.4cqw] italic">One great developer only</span>
        </div>
        <div className="absolute right-[4cqw] top-[17cqw] flex h-[6cqw] w-[23cqw] items-center gap-[1.5cqw] border-2 border-black/60 bg-white/70 px-[1.5cqw]">
          <span className="text-[3cqw] font-bold">₹</span>
          <span className="font-serif text-[2.6cqw] italic">Priceless</span>
        </div>

        <div className="absolute left-[4cqw] top-[27cqw] border border-black/50 bg-white/60 px-[1.5cqw] py-[0.6cqw] text-[1.8cqw]">
          A/c No. <span className="font-mono font-bold tracking-widest">000000000000</span>
        </div>
        <div className="absolute right-[4cqw] top-[29cqw] w-[24cqw] text-center">
          <p className="font-serif text-[3cqw] italic">Lady Luck</p>
          <p className="border-t border-black/40 text-[1.4cqw]">Bug-Free Production Ltd</p>
        </div>

        <p className="absolute inset-x-0 bottom-0 bg-white/80 py-[1.2cqw] text-center font-mono text-[2.2cqw] tracking-[0.3em]">⑈000000⑈ 000000000⑆ 000000⑈ 00</p>

        {!still && (
          <motion.span
            aria-hidden
            className="absolute inset-y-0 w-1 bg-[#e5132b] shadow-[0_0_30px_10px_rgba(229,19,43,0.55)]"
            initial={{ left: '-3%' }}
            animate={{ left: '103%' }}
            transition={{ duration: 1.4, delay: 0.3, ease: 'easeInOut' }}
          />
        )}

        <motion.span
          className="absolute left-[38cqw] top-[23cqw] -rotate-12 rounded border-4 border-[#0d7a4f] px-3 py-1 text-lg font-extrabold tracking-[0.2em] text-[#0d7a4f] sm:text-3xl"
          initial={{ opacity: 0, scale: still ? 1 : 2.4 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: still ? 0 : 1.8, duration: 0.3, ease: EASE }}
        >
          CLEARED
        </motion.span>
      </div>

      <motion.p
        className="font-display text-5xl tracking-wide text-bone sm:text-7xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: still ? 0 : 2.2, duration: 0.6, ease: EASE }}
      >
        {profile.displayName}
      </motion.p>
      <button type="button" onClick={onDone} className="text-xs uppercase tracking-[0.3em] text-mist">
        Skip
      </button>
    </motion.div>
  );
}