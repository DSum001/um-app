import { useState } from 'react';

export function JumpScareButton() {
  const [scareActive, setScareActive] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setScareActive(true)}
        aria-label="Jumpscare"
        title="Don't click this..."
        className="fixed right-4 bottom-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-red-500/30 bg-bg-elev text-xl shadow-lg shadow-black/40 transition duration-200 hover:scale-110 hover:border-red-500/60 hover:shadow-red-500/20 active:scale-95 sm:right-6 sm:bottom-6 sm:h-14 sm:w-14 sm:text-2xl"
      >
        👻
      </button>

      {scareActive && (
        <div
          className="fixed inset-0 z-[9999] flex cursor-pointer flex-col items-center justify-center overflow-hidden animate-scare-flash"
          onClick={() => setScareActive(false)}
          onAnimationEnd={() => setScareActive(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Jumpscare"
        >
          <div className="select-none text-center animate-scare-pop">
            <div className="inline-block animate-scare-shake">
              <span
                className="block text-[7rem] leading-none sm:text-[15rem] lg:text-[18rem]"
                aria-hidden="true"
              >
                😱
              </span>
            </div>
            <p className="mt-4 text-4xl font-black tracking-widest text-red-400 drop-shadow-[0_0_40px_rgba(239,68,68,0.9)] sm:text-8xl">
              BOO!!!
            </p>
            <p className="mt-4 text-sm text-white/40">click to dismiss</p>
          </div>
        </div>
      )}
    </>
  );
}
