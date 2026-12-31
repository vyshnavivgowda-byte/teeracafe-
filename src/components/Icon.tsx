const paths = {
  pin: "M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21zM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.500 2",
  phone: "M6 3h3l1.500 5-2 1.500a12 12 0 0 0 6 6l1.500-2 5 1.500v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z",
  chat: "M4 20l1.300-4A8 8 0 1 1 8.500 19zM9 10h6M9 13h4",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  share: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 7h.010",
  check: "M2 13l4 4L14 7M11 16l1 1L22 7",
  up: "M12 20V5M6 11l6-6 6 6",
  beverages: "M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.500a2.500 2.500 0 0 1 0 5H17M8 3v3M12 3v3",
  starters: "M3 12h18a9 9 0 0 1-6 8H9a9 9 0 0 1-6-8zM7 12c0-4 2-6 5-6s5 2 5 6M12 6V3",
  mains: "M3 18h18M5 18a7 7 0 0 1 14 0M12 11V8M10 8h4",
  sandwiches: "M4 10a8 5 0 0 1 16 0zM3 13h18M4 16h16v1a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z",
  desserts: "M6 11a6 6 0 0 1 12 0zM7 11l5 10 5-10M12 5V3",
};
export type IconName = keyof typeof paths;

export function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
