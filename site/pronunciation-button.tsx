"use client";

import { useEffect, useRef, useState } from "react";

const NATURAL_VOICE_HINTS = [
  "natural",
  "google us english",
  "samantha",
  "ava",
  "aria",
  "jenny",
  "guy",
  "alex",
];

function chooseEnglishVoice(voices: readonly SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const englishVoices = voices.filter((voice) => /^en(?:-|_)/i.test(voice.lang));
  const americanVoices = englishVoices.filter((voice) => /^en(?:-|_)US$/i.test(voice.lang));
  const candidates = americanVoices.length ? americanVoices : englishVoices;
  for (const hint of NATURAL_VOICE_HINTS) {
    const match = candidates.find((voice) => voice.name.toLowerCase().includes(hint));
    if (match) return match;
  }
  return candidates.find((voice) => voice.default) || candidates[0] || null;
}

export default function PronunciationButton({
  entryId,
  term,
  isEn,
}: {
  entryId: string;
  term: string;
  isEn: boolean;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const [speaking, setSpeaking] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return undefined;
    const synth = window.speechSynthesis;
    const syncVoice = () => {
      voiceRef.current = chooseEnglishVoice(synth.getVoices());
    };
    syncVoice();
    synth.addEventListener?.("voiceschanged", syncVoice);
    return () => synth.removeEventListener?.("voiceschanged", syncVoice);
  }, []);

  const ensureAudio = () => {
    if (audioRef.current) return audioRef.current;
    if (typeof Audio === "undefined") return null;
    const audio = new Audio(`/audio/pronunciations/${encodeURIComponent(entryId)}.mp3`);
    audio.preload = "auto";
    audioRef.current = audio;
    return audio;
  };

  useEffect(() => {
    setSpeaking(false);
    return () => {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
        audioRef.current = null;
      }
      if (utteranceRef.current && typeof window !== "undefined") {
        window.speechSynthesis?.cancel();
        utteranceRef.current = null;
      }
    };
  }, [entryId]);

  function speakWithSystemVoice() {
    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window) ||
      !("SpeechSynthesisUtterance" in window)
    ) {
      return;
    }

    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance(term);
    utterance.lang = "en-US";
    utterance.rate = 1;
    utterance.pitch = 1;
    const voice = voiceRef.current || chooseEnglishVoice(synth.getVoices());
    if (voice) utterance.voice = voice;
    utterance.onstart = () => setSpeaking(true);
    const finish = () => {
      if (utteranceRef.current !== utterance) return;
      utteranceRef.current = null;
      setSpeaking(false);
    };
    utterance.onend = finish;
    utterance.onerror = finish;
    utteranceRef.current = utterance;
    synth.speak(utterance);
  }

  function speak() {
    const audio = ensureAudio();
    if (!audio) {
      speakWithSystemVoice();
      return;
    }

    window.speechSynthesis?.cancel();
    utteranceRef.current = null;
    audio.pause();
    audio.currentTime = 0;

    let usedFallback = false;
    const fallback = () => {
      if (usedFallback || audioRef.current !== audio) return;
      usedFallback = true;
      setSpeaking(false);
      speakWithSystemVoice();
    };
    const finish = () => {
      if (audioRef.current === audio) setSpeaking(false);
    };

    audio.onplaying = () => {
      if (audioRef.current === audio) setSpeaking(true);
    };
    audio.onended = finish;
    audio.onerror = fallback;
    audio.play().catch(fallback);
  }

  const label = isEn
    ? `${speaking ? "Playing" : "Hear"} the pronunciation of ${term}`
    : `${speaking ? "正在朗读" : "听"} ${term} 的英文发音`;

  return (
    <button
      type="button"
      className={`pronunciation-button${speaking ? " is-speaking" : ""}`}
      onPointerEnter={ensureAudio}
      onFocus={ensureAudio}
      onClick={speak}
      aria-label={label}
      title={label}
    >
      <i className="ti ti-volume" aria-hidden="true" />
    </button>
  );
}
