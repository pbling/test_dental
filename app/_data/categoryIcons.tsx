import type { ReactNode } from "react";

export const iconByKey: Record<string, ReactNode> = {
  clear: (
    <>
      <path d="M8 5c-1.8 0-3 1.3-3 3v8c0 1.7 1.2 3 3 3h8c1.8 0 3-1.3 3-3V8c0-1.7-1.2-3-3-3H8z" />
      <path d="M5 10.5h14M5 14h14" />
    </>
  ),
  growth: (
    <>
      <path d="M12 4c-3 2-4.5 5-4.5 8s1.5 6 4.5 8c3-2 4.5-5 4.5-8s-1.5-6-4.5-8z" />
      <path d="M12 8v8" />
    </>
  ),
  adult: (
    <>
      <path d="M9 4.5c0-1 .8-1.8 1.8-1.8h2.4c1 0 1.8.8 1.8 1.8V6c0 .8.6 1.5 1.4 1.5h1.1c1.1 0 2 .9 2 2v6c0 1.1-.9 2-2 2h-1.1c-.8 0-1.4.7-1.4 1.5v1.5c0 1-.8 1.8-1.8 1.8h-2.4c-1 0-1.8-.8-1.8-1.8V19c0-.8-.6-1.5-1.4-1.5H6.5c-1.1 0-2-.9-2-2v-6c0-1.1.9-2 2-2h1.1c.8 0 1.4-.7 1.4-1.5V4.5z" />
    </>
  ),
  malocclusion: (
    <>
      <path d="M5 8c0-2 1.5-3.5 3.5-3.5S12 6 12 8s1.5 3.5 3.5 3.5S19 10 19 8" />
      <path d="M5 16c0 2 1.5 3.5 3.5 3.5S12 18 12 16s1.5-3.5 3.5-3.5S19 14 19 16" />
    </>
  ),
};

export const bgByKey: Record<string, string> = {
  clear: "bg-sky",
  growth: "bg-blush",
  adult: "bg-sand",
  malocclusion: "bg-rule",
};
