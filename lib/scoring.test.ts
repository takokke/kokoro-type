import { describe, expect, it } from "vitest";
import { AXES, QUESTIONS, type LikertValue } from "@/data/questions";
import { TYPE_CODES, TYPES } from "@/data/types";
import { decodePercents, diagnose, encodePercents, type Answers } from "./scoring";

const fill = (v: LikertValue): Answers => QUESTIONS.map(() => v);

/** 指定した側に「そう思う」寄りに答える */
const answerToward = (poles: string): Answers =>
  QUESTIONS.map((q) => {
    const axisIndex = AXES.findIndex((a) => a.id === q.axis);
    return q.agreePole === poles[axisIndex] ? 2 : -2;
  });

describe("データの整合性", () => {
  it("各指標2問・前後の文字1問ずつ・決め手1問", () => {
    for (const axis of AXES) {
      const qs = QUESTIONS.filter((q) => q.axis === axis.id);
      expect(qs).toHaveLength(2);
      expect(qs.filter((q) => q.agreePole === axis.left.pole)).toHaveLength(1);
      expect(qs.filter((q) => q.agreePole === axis.right.pole)).toHaveLength(1);
      expect(qs.filter((q) => q.tiebreaker)).toHaveLength(1);
    }
    expect(QUESTIONS).toHaveLength(8);
  });

  it("16タイプすべてに説明があり、相性タイプも実在する", () => {
    for (const code of TYPE_CODES) {
      expect(TYPES[code].code).toBe(code);
      for (const m of TYPES[code].goodMatches) expect(TYPE_CODES).toContain(m.code);
    }
  });
});

describe("diagnose", () => {
  it.each(TYPE_CODES)("%s 寄りに答えると %s になり、100%%", (code) => {
    const r = diagnose(answerToward(code));
    expect(r.type).toBe(code);
    r.axes.forEach((a, i) => expect(a.leftPercent).toBe(code[i] === AXES[i].left.pole ? 100 : 0));
  });

  it("全部「そう思う」でも逆転項目で相殺されて50%になる", () => {
    const r = diagnose(fill(2));
    r.axes.forEach((a) => {
      expect(a.leftPercent).toBe(50);
      expect(a.tie).toBe(true);
    });
  });

  it("全部「どちらでもない」なら既定値の INFP", () => {
    expect(diagnose(fill(0)).type).toBe("INFP");
  });

  it("同点時は決め手の質問で決まる", () => {
    // 全部「そう思う」→ 各指標50% → 決め手の質問（E, N, T, J 側）に賛成 → ENTJ
    expect(diagnose(fill(2)).type).toBe("ENTJ");
    expect(diagnose(fill(-2)).type).toBe("ISFP");
  });

  it("同点でも決め手の質問の向きに従う（逆転項目側）", () => {
    // EI：決め手（E側）に「どちらかといえばそう思わない」、I側に「どちらかといえばそう思わない」→ sum = -1 + 1 = 0
    const answers: Answers = QUESTIONS.map((q) => (q.axis === "EI" ? -1 : 0));
    const ei = diagnose(answers).axes[0];
    expect(ei.tie).toBe(true);
    expect(ei.winner).toBe("I");
  });

  it("1点差でも63%になり、50%表示は同点時のみ", () => {
    const answers: Answers = QUESTIONS.map((q, i) => (q.axis === "EI" && i === 0 ? 1 : 0));
    const ei = diagnose(answers).axes[0];
    expect(ei.leftPercent).toBe(63);
    expect(ei.winner).toBe("E");
  });
});

describe("encode / decode", () => {
  it("往復できる", () => {
    const r = diagnose(answerToward("ENFP"));
    expect(decodePercents(encodePercents(r.axes), r.type)).toEqual(r.axes.map((a) => a.leftPercent));
  });

  it("タイプと矛盾する値や不正な値は null", () => {
    expect(decodePercents("80-20-30-40", "INFP")).toBeNull();
    expect(decodePercents("abc", "INFP")).toBeNull();
    expect(decodePercents("50-50-50-150", "INFP")).toBeNull();
    expect(decodePercents("50-30-30-40", "INFP")).toEqual([50, 30, 30, 40]);
  });
});
