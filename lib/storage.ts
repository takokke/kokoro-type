"use client";

import { useMemo, useSyncExternalStore } from "react";
import { LIKERT_OPTIONS, QUESTIONS } from "@/data/questions";
import { isTypeCode, type TypeCode } from "@/data/types";
import type { Answers } from "./scoring";

const PROGRESS_KEY = "kokoro-type:progress";
const RESULT_KEY = "kokoro-type:result";
const CHANGE_EVENT = "kokoro-type:storage";

export interface Progress {
  answers: Answers;
  index: number;
}

export interface StoredResult {
  type: TypeCode;
  percents: number[];
}

// ── localStorage を外部ストアとして扱う（SSR時は undefined = 未読み込み） ──

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function read(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, value: string | null) {
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    // プライベートモード等で保存できなくても診断自体は続けられる
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function useStored<T>(key: string, parse: (raw: string) => T | null): T | null | undefined {
  const raw = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => undefined,
  );
  return useMemo(() => {
    if (raw === undefined) return undefined;
    if (raw === null) return null;
    try {
      return parse(raw);
    } catch {
      return null;
    }
  }, [raw, parse]);
}

// ── 回答の途中経過 ──

const validValues = new Set<number>(LIKERT_OPTIONS.map((o) => o.value));

function parseProgress(raw: string): Progress | null {
  const data = JSON.parse(raw) as Progress;
  if (!Array.isArray(data.answers) || data.answers.length !== QUESTIONS.length) return null;
  if (!data.answers.every((v) => v === null || validValues.has(v))) return null;
  if (!Number.isInteger(data.index) || data.index < 0 || data.index >= QUESTIONS.length) return null;
  return data;
}

export const useProgress = () => useStored(PROGRESS_KEY, parseProgress);
export const saveProgress = (p: Progress) => write(PROGRESS_KEY, JSON.stringify(p));
export const clearProgress = () => write(PROGRESS_KEY, null);

export const emptyProgress = (): Progress => ({ answers: QUESTIONS.map(() => null), index: 0 });

// ── 前回の結果 ──

function parseResult(raw: string): StoredResult | null {
  const data = JSON.parse(raw) as StoredResult;
  if (!isTypeCode(data.type) || !Array.isArray(data.percents) || data.percents.length !== 4) return null;
  return data;
}

export const useLastResult = () => useStored(RESULT_KEY, parseResult);
export const saveResult = (r: StoredResult) => write(RESULT_KEY, JSON.stringify(r));
