"use client";
import { useState } from "react";
export default function Copy({ text }: { text: string }) {
  const [message, set] = useState("");
  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <button
        className="primary"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            set("복사했어요");
          } catch {
            set("본문을 직접 선택해 복사해 주세요");
          }
          setTimeout(() => set(""), 2500);
        }}
      >
        문구 복사
      </button>
      <span className="text-sm" role="status">
        {message}
      </span>
    </span>
  );
}
