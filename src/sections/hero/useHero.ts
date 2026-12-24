import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { face, FACE_POINTS, type Stroke } from "../../lib/face";

export type Destination = "India" | "Germany" | "Anywhere else";

const inks = ["#000000", "#2A3CFF", "#FF5533"];

const spot = (e: PointerEvent) => {
  const r = e.currentTarget.getBoundingClientRect();
  const x = ((e.clientX - r.left) / r.width) * 106 - 3;
  const y = ((e.clientY - r.top) / r.height) * 215 - 7.7;
  return `${x.toFixed(1)} ${y.toFixed(1)}`;
};

export const useHero = () => {
  const [active, setActive] = useState(3);
  const [rounded, setRounded] = useState(true);
  const [go, setGo] = useState<Destination>("India");
  const [scanRun, setScanRun] = useState(0);
  const [sentRun, setSentRun] = useState(0);
  const [reading, setReading] = useState(false);
  const [sending, setSending] = useState(false);
  const [strokes, setStrokes] = useState<Stroke[]>(() => face(FACE_POINTS));
  const [touched, setTouched] = useState(false);
  const [nums, setNums] = useState("1, 2, 3, 4, 5");

  const intro = useRef<number>(undefined);
  const readTimer = useRef<number>(undefined);
  const sendTimer = useRef<number>(undefined);
  const drawing = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const steps: [number, () => void][] = [
      [900, () => { setActive(0); setStrokes([]); setScanRun((n) => n + 1); }],
      [900, () => setActive(1)],
      [600, () => { setActive(2); setSentRun((n) => n + 1); }],
      [900, () => setActive(4)],
      [600, () => setActive(3)],
      [380, () => {}],
    ];
    for (let n = 3; n <= FACE_POINTS; n += 3) steps.push([45, () => setStrokes(face(n))]);

    const next = () => {
      const step = steps.shift();
      if (!step) {
        intro.current = undefined;
        return;
      }
      intro.current = window.setTimeout(() => {
        step[1]();
        next();
      }, step[0]);
    };
    next();

    return () => window.clearTimeout(intro.current);
  }, []);

  useEffect(
    () => () => {
      window.clearTimeout(readTimer.current);
      window.clearTimeout(sendTimer.current);
    },
    [],
  );

  const stop = useCallback(() => {
    if (intro.current !== undefined) {
      window.clearTimeout(intro.current);
      intro.current = undefined;
      setStrokes(face(FACE_POINTS));
    }
    setTouched(true);
  }, []);

  const read = () => {
    window.clearTimeout(readTimer.current);
    setScanRun((n) => n + 1);
    setReading(true);
    readTimer.current = window.setTimeout(() => setReading(false), 1250);
  };

  const send = (to: Destination) => {
    stop();
    window.clearTimeout(sendTimer.current);
    setActive(2);
    setGo(to);
    setSentRun((n) => n + 1);
    setSending(true);
    sendTimer.current = window.setTimeout(() => setSending(false), 1250);
  };

  const pick = (i: number) => {
    stop();
    if (i === 0) read();
    if (i === 1 && active === 1) setRounded((v) => !v);
    if (i === 2) send(go);
    else setActive(i);
  };

  const penDown = (e: PointerEvent) => {
    if (active !== 3) return;
    stop();
    const p = spot(e);
    drawing.current = true;
    setStrokes((s) => [...s.slice(-60), { c: inks[s.length % 3], d: `M${p}l0.1 0` }]);
  };

  const penMove = (e: PointerEvent) => {
    if (!drawing.current) return;
    const p = spot(e);
    setStrokes((s) => s.map((k, i) => (i === s.length - 1 ? { ...k, d: `${k.d}L${p}` } : k)));
  };

  const penUp = () => {
    drawing.current = false;
  };

  const wipe = () => {
    stop();
    setStrokes([]);
  };

  return {
    active, rounded, go, scanRun, sentRun, reading, sending, strokes, touched, nums,
    pick, read, send, wipe, penDown, penMove, penUp, setNums,
    toggleRounded: () => setRounded((v) => !v),
  };
};

export type HeroState = ReturnType<typeof useHero>;
