"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { fashionAssets, fashionExamples } from "../data/lotusFashionAI";

type Example = (typeof fashionExamples)[number];

export function FashionBeforeAfter({ examples }: { examples: Example[] }) {
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState(50);
  const example = examples[index];
  return <section className="bg-slate-50 py-20"><div className="mx-auto max-w-5xl px-4 sm:px-6"><h2 className="text-center text-3xl font-semibold text-[#0B3C5D]">See the Difference with Lotus Fashion AI</h2><label className="mx-auto mt-6 block max-w-xs text-sm font-medium text-[#0B3C5D]">Choose an example<select value={index} onChange={(event) => setIndex(Number(event.target.value))} className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-3">{examples.map((item, i) => <option key={item.name} value={i}>{item.name}</option>)}</select></label><div className="mt-8 grid gap-6 md:grid-cols-[2fr_1fr]"><div><div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-200"><Image src={example.original} alt={`Original customer photograph: ${example.name}`} fill unoptimized sizes="(max-width: 768px) 100vw, 600px" className="object-cover" /><div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}><Image src={example.result} alt={`AI-generated ${example.name} preview`} fill unoptimized sizes="(max-width: 768px) 100vw, 600px" className="object-cover" /></div><div className="absolute inset-y-0 w-1 bg-white" style={{ left: `${position}%` }} /></div><label className="mt-3 block text-sm text-slate-700">Compare AI preview and original<input aria-label="Compare AI preview and original" type="range" min="0" max="100" value={position} onChange={(event) => setPosition(Number(event.target.value))} className="mt-2 w-full accent-teal-700" /></label></div><div><Image src={example.garment} alt={`Selected garment: ${example.name}`} width={600} height={750} unoptimized className="w-full rounded-2xl" /><p className="mt-2 text-sm text-slate-600">Selected garment</p></div></div><p className="mt-4 text-sm text-slate-600">AI-generated previews are for visual reference. Actual garment fit, colour, texture and appearance may vary.</p></div></section>;
}

export function FashionDemoVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  async function play() {
    try {
      await ref.current?.play();
      setPlaying(true);
      setError("");
    } catch {
      setError("The video could not be played. Use the video controls to try again.");
    }
  }
  return <section className="py-20"><div className="mx-auto max-w-5xl px-4 sm:px-6"><h2 className="mb-8 text-center text-3xl font-semibold text-[#0B3C5D]">Watch Lotus Fashion AI in Action</h2><div className="relative overflow-hidden rounded-3xl bg-slate-900"><video ref={ref} controls preload="none" poster={fashionAssets.videoPoster} className="aspect-video w-full" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}><source src={fashionAssets.video} type="video/mp4" />Your browser does not support video playback.</video>{!playing && <button type="button" onClick={play} aria-label="Play product demonstration" className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#0B3C5D] shadow-lg"><Play fill="currentColor" /></button>}</div>{error && <p role="alert" className="mt-2 text-sm text-red-700">{error}</p>}</div></section>;
}
