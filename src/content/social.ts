export const social = [
  { url: "mailto:ketanbhandwal@hotmail.com", name: "mail" },
  { url: "https://github.com/ketannbhandwal", name: "github" },
  { url: "https://www.linkedin.com/in/ketan-bhandwal-10b8993a0/", name: "linkedin" },
  { url: "https://x.com/ketanbhandwal", name: "x" },
  { url: "https://www.instagram.com/ketann.js", name: "instagram" },
] as const satisfies { url: string; name: "mail" | "github" | "instagram" | "linkedin" | "x" }[];
