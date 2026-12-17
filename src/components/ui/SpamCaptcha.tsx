import React, { useEffect, useRef, useState, useCallback } from 'react';
import { RefreshCw, ShieldCheck } from 'lucide-react';

interface SpamCaptchaProps {
  onVerifyChange: (isValid: boolean) => void;
  honeypotValue: string;
  onHoneypotChange: (val: string) => void;
  resetSignal?: number;
}

interface Challenge {
  prompt: string;
  answer: string;
}

const createChallenge = (): Challenge => {
  const ops = ['+', '-', '×'] as const;
  const op = ops[Math.floor(Math.random() * ops.length)];
  if (op === '+') {
    const a = Math.floor(Math.random() * 15) + 3;
    const b = Math.floor(Math.random() * 12) + 2;
    return { prompt: `${a} + ${b} = ?`, answer: String(a + b) };
  }
  if (op === '-') {
    const a = Math.floor(Math.random() * 15) + 10;
    const b = Math.floor(Math.random() * 8) + 1;
    return { prompt: `${a} - ${b} = ?`, answer: String(a - b) };
  }
  const a = Math.floor(Math.random() * 7) + 2;
  const b = Math.floor(Math.random() * 7) + 2;
  return { prompt: `${a} × ${b} = ?`, answer: String(a * b) };
};

export const SpamCaptcha: React.FC<SpamCaptchaProps> = ({
  onVerifyChange,
  honeypotValue,
  onHoneypotChange,
  resetSignal = 0
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [challenge, setChallenge] = useState<Challenge>(() => createChallenge());
  const [userInput, setUserInput] = useState('');

  const drawCanvas = useCallback((text: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    ctx.clearRect(0, 0, width, height);

    // Background
    ctx.fillStyle = '#0F1714';
    ctx.fillRect(0, 0, width, height);

    // Subtle noise lines
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(201, 165, 106, 0.25)' : 'rgba(140, 154, 144, 0.2)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(Math.random() * width, Math.random() * height);
      ctx.lineTo(Math.random() * width, Math.random() * height);
      ctx.stroke();
    }

    // Subtle noise dots
    for (let i = 0; i < 28; i++) {
      ctx.fillStyle = 'rgba(201, 165, 106, 0.28)';
      ctx.beginPath();
      ctx.arc(Math.random() * width, Math.random() * height, 1.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Draw challenge characters with slight per-char jitter
    ctx.font = 'bold 18px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textBaseline = 'middle';
    const chars = text.split('');
    const startX = 14;
    const stepX = (width - 28) / Math.max(chars.length, 1);

    chars.forEach((ch, idx) => {
      ctx.save();
      const x = startX + idx * stepX + stepX * 0.35;
      const y = height / 2 + (Math.random() * 4 - 2);
      const angle = (Math.random() - 0.5) * 0.2;
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillStyle = idx % 2 === 0 ? '#E6C894' : '#E9DFD1';
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    });
  }, []);

  const refreshChallenge = useCallback(() => {
    const next = createChallenge();
    setChallenge(next);
    setUserInput('');
    onVerifyChange(false);
    drawCanvas(next.prompt);
  }, [drawCanvas, onVerifyChange]);

  useEffect(() => {
    drawCanvas(challenge.prompt);
  }, [challenge.prompt, drawCanvas]);

  useEffect(() => {
    if (resetSignal > 0) {
      refreshChallenge();
    }
  }, [resetSignal, refreshChallenge]);

  const isVerified = userInput.trim() === challenge.answer && honeypotValue === '';

  const handleInputChange = (val: string) => {
    setUserInput(val);
    onVerifyChange(val.trim() === challenge.answer && honeypotValue === '');
  };

  return (
    <div className="p-4 rounded-2xl bg-[#163129]/80 border border-[#C9A56A]/25 space-y-3">
      {/* Off-screen honeypot field for automated bot trap */}
      <div
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', overflow: 'hidden' }}
      >
        <label htmlFor="atelier-company-website">Company Website</label>
        <input
          id="atelier-company-website"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypotValue}
          onChange={(e) => {
            onHoneypotChange(e.target.value);
            if (e.target.value !== '') onVerifyChange(false);
          }}
        />
      </div>

      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-widest text-[#C9A56A] font-bold flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Human Verification (Spam Protection) *</span>
        </span>
        {isVerified && (
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
            Verified
          </span>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="flex items-center gap-2 shrink-0">
          <canvas
            ref={canvasRef}
            width={168}
            height={44}
            className="rounded-xl border border-[#C9A56A]/35 bg-[#0F1714]"
            aria-label="Security verification math challenge"
          />
          <button
            type="button"
            onClick={refreshChallenge}
            title="Refresh verification challenge"
            aria-label="Refresh verification challenge"
            className="p-2.5 rounded-xl bg-white/5 hover:bg-[#C9A56A]/20 border border-white/15 text-[#C9A56A] transition-colors cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        <input
          type="text"
          inputMode="numeric"
          required
          autoComplete="off"
          placeholder="Enter answer..."
          value={userInput}
          onChange={(e) => handleInputChange(e.target.value)}
          className={`flex-1 bg-[#0F1714] border rounded-xl p-3 text-xs text-[#E9DFD1] placeholder-[#8C9A90] focus:outline-none transition-colors ${
            isVerified
              ? 'border-emerald-500/60 focus:border-emerald-400'
              : 'border-white/15 focus:border-[#C9A56A]'
          }`}
        />
      </div>
    </div>
  );
};
