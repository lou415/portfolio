"use client";

import { useEffect, useRef, useState } from "react";

type Line = { id: number; kind: "cmd" | "out"; text: string };

const SCRIPT = [
  {
    cmd: "whoami",
    output: [
      "luis_ortega",
      "// engineer · climber · MS CS @ Stevens",
    ],
  },
  {
    cmd: "ls -la LuisOrtega/",
    output: [
      "drwxr-xr-x  experience/",
      "drwxr-xr-x  projects/",
      "-rw-r--r--  resume.pdf",
      "-rw-r--r--  personality.json   // it's a feature, not a bug",
    ],
  },
  {
    cmd: "cat experience/Intrusion.txt",
    output: [
      "Software Dev Intern  ·  2024–2025",
      "→ stack      Flask · SQLAlchemy · Linux",
      "→ shipped    REST API  (+20% visibility)",
      "→ ml model   89% accuracy on malicious IPs",
    ],
  },
  {
    cmd: "git log --oneline --honest",
    output: [
      "a3f2c1d  feat: ship climbing AI to production",
      "b8e4d91  fix: bug I definitely did not write",
      "c1a7f38  feat: add coffee as core dependency",
      "9e2b4d7  chore: works locally, praying it deploys",
    ],
  },
  {
    cmd: "ping hire@luisortega.dev",
    output: [
      "PING hire@luisortega.dev: 56 bytes",
      "reply: time=0.3ms  status=very_interested",
      "open_to_work=true  ·  Summer / Fall 2026",
    ],
  },
];

const TYPING_SPEED  = 48;   // ms per character
const OUTPUT_DELAY  = 110;  // ms between output lines
const CMD_PAUSE     = 1600; // ms after output before next command
const RESTART_PAUSE = 2800; // ms before clearing and looping

export default function Terminal() {
  const [lines, setLines]               = useState<Line[]>([]);
  const [currentTyping, setCurrentTyping] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const lineId = useRef(0);

  // Scroll the terminal body — NOT the page
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, currentTyping]);

  useEffect(() => {
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    const go = (fn: () => void, ms: number) => {
      const t = setTimeout(fn, ms);
      timeouts.push(t);
    };

    const runStep = (idx: number) => {
      if (idx >= SCRIPT.length) {
        // Clear and restart
        go(() => {
          setLines([]);
          setCurrentTyping("");
          runStep(0);
        }, RESTART_PAUSE);
        return;
      }

      const { cmd, output } = SCRIPT[idx];

      // Type command character by character
      let i = 0;
      const typeNext = () => {
        if (i <= cmd.length) {
          setCurrentTyping(cmd.slice(0, i));
          i++;
          go(typeNext, TYPING_SPEED);
        } else {
          // Commit command to lines, clear typing
          setCurrentTyping("");
          setLines((prev) => [...prev, { id: lineId.current++, kind: "cmd", text: cmd }]);

          // Show output lines one at a time
          let outIdx = 0;
          const showLine = () => {
            if (outIdx < output.length) {
              const text = output[outIdx++];
              setLines((prev) => [...prev, { id: lineId.current++, kind: "out", text }]);
              go(showLine, OUTPUT_DELAY);
            } else {
              go(() => runStep(idx + 1), CMD_PAUSE);
            }
          };
          go(showLine, OUTPUT_DELAY);
        }
      };
      typeNext();
    };

    const init = setTimeout(() => runStep(0), 800);
    return () => {
      clearTimeout(init);
      timeouts.forEach(clearTimeout);
    };
  }, []);

  return (
    <div className="rounded-lg overflow-hidden border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.18)] text-sm">
      {/* Title bar */}
      <div className="flex items-center gap-1.5 px-4 py-3 bg-[#2A2A28] border-b border-white/5">
        <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
        <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        <span className="ml-auto font-mono text-xs text-white/20 tracking-wide">
          bash — luis@portfolio
        </span>
      </div>

      {/* Body */}
      <div ref={scrollRef} className="bg-[#1C1C1A] px-5 py-4 font-mono min-h-[320px] max-h-[400px] overflow-y-auto">
        {lines.map((line) =>
          line.kind === "cmd" ? (
            <div key={line.id} className="flex gap-2 mb-1">
              <span className="text-accent select-none">$</span>
              <span className="text-white/90">{line.text}</span>
            </div>
          ) : (
            <div key={line.id} className="text-white/45 pl-4 mb-0.5 leading-relaxed">
              {line.text}
            </div>
          )
        )}

        {/* Currently-typing line */}
        <div className="flex gap-2 mt-1">
          <span className="text-accent select-none">$</span>
          <span className="text-white/90">{currentTyping}</span>
          <span className="cursor-blink text-accent">▋</span>
        </div>

      </div>
    </div>
  );
}
