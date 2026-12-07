export type GroupId = "analyst" | "diplomat" | "sentinel" | "explorer";

export interface GroupInfo {
  id: GroupId;
  name: string;
  /** 共通する2文字（例：NT） */
  letters: string;
  description: string;
  emoji: string;
  colors: {
    /** 背景用のごく淡い色 */
    soft: string;
    /** バーやボタンに使うメインのパステル色 */
    main: string;
    /** 見出し・文字用の濃い色 */
    deep: string;
  };
}

export const GROUPS: Record<GroupId, GroupInfo> = {
  analyst: {
    id: "analyst",
    name: "分析家",
    letters: "NT",
    description: "仕組みや理由を知りたがる、アイデアと論理のひとたち。",
    emoji: "🔭",
    colors: { soft: "#F4F0FD", main: "#C9B8F0", deep: "#5B4596" },
  },
  diplomat: {
    id: "diplomat",
    name: "外交官",
    letters: "NF",
    description: "人の気持ちや意味を大切にする、共感と理想のひとたち。",
    emoji: "🌿",
    colors: { soft: "#EDFAF4", main: "#B5E8D0", deep: "#2E7A5B" },
  },
  sentinel: {
    id: "sentinel",
    name: "番人",
    letters: "SJ",
    description: "約束や安心を守る、誠実でしっかり者のひとたち。",
    emoji: "🏠",
    colors: { soft: "#EEF6FD", main: "#B8D8F5", deep: "#2F628F" },
  },
  explorer: {
    id: "explorer",
    name: "探検家",
    letters: "SP",
    description: "今この瞬間を楽しむ、身軽で行動派のひとたち。",
    emoji: "🧭",
    colors: { soft: "#FFF5EC", main: "#FFD3B0", deep: "#A8552A" },
  },
};

export const GROUP_ORDER: GroupId[] = ["analyst", "diplomat", "sentinel", "explorer"];
