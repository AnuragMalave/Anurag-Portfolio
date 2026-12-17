export type EngineeringIconKind = "document" | "search" | "brain" | "edit" | "hierarchy" | "clipboard" | "checklist" | "chat" | "code" | "shield" | "refresh" | "sparkles" | "folder" | "layers" | "check" | "user";

export default function EngineeringIcon({ kind }: { kind: EngineeringIconKind }) {
  const shapes = {
    document: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6Z" /><path d="M14 2v6h6M8 12h8M8 16h8M8 19h5" /></>,
    search: <><circle cx="10.5" cy="10.5" r="7.5" /><path d="m16 16 6 6" /></>,
    brain: <><path d="M12 5c-2-4-7-2-7 1-3 0-4 5-2 7-2 3 0 7 3 7 1 3 6 2 6-1V5Zm0 0c2-4 7-2 7 1 3 0 4 5 2 7 2 3 0 7-3 7-1 3-6 2-6-1V5Z" /><path d="M7 6v4l-3 2m13-6v4l3 2M7 20v-5l-3-1m13 6v-5l3-1M8 11l4 2 4-2" /></>,
    edit: <><path d="M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7" /><path d="m16 3 5 5M9 15l-1 4 4-1L22 8a2 2 0 0 0 0-3l-2-2a2 2 0 0 0-3 0L9 15Z" /></>,
    hierarchy: <><path d="M9 2h6v5H9zM2 17h6v5H2zm14 0h6v5h-6zM12 7v5M5 17v-5h14v5" /></>,
    clipboard: <><rect x="5" y="5" width="15" height="17" rx="2" /><rect x="9" y="2" width="7" height="5" rx="1.5" /><path d="m9 14 2 2 5-5" /></>,
    checklist: <><path d="m2 5 1.5 1.5L6 3m-4 9 1.5 1.5L6 10m-4 9 1.5 1.5L6 17M10 4h11M10 11h11M10 18h11" /></>,
    chat: <><path d="M5 3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-8l-6 4v-4a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z" /><path d="M7 10h.01M12 10h.01M17 10h.01" strokeWidth="3" /></>,
    code: <path d="m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18" />,
    shield: <><path d="m12 2 9 4v5c0 5-4 8.5-9 11-5-2.5-9-6-9-11V6l9-4Z" /><path d="m8 12 3 3 5-6" /></>,
    refresh: <><path d="M3 10a9 9 0 0 1 16-5l2 3M21 3v5h-5M21 14a9 9 0 0 1-16 5l-2-3M3 21v-5h5" /></>,
    sparkles: <><path d="m10 3 2.5 6.5L19 12l-6.5 2.5L10 21l-2.5-6.5L1 12l6.5-2.5L10 3ZM20 1l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z" /></>,
    folder: <path d="M3 5a2 2 0 0 1 2-2h5l3 3h6a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5Z" />,
    layers: <path d="m12 2 11 6-11 6L1 8l11-6ZM1 12l11 6 11-6M1 16l11 6 11-6" />,
    check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>,
    user: <><circle cx="12" cy="6" r="4" /><path d="M4 22v-3a8 8 0 0 1 16 0v3H4Z" /></>,
  };

  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[kind]}</svg>;
}
