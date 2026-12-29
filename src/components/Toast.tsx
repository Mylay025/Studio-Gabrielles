interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) {
    return null;
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-1/2 z-50 w-[calc(100%-2.5rem)] max-w-[380px] -translate-x-1/2 rounded-[14px] border border-[#D6578D]/35 bg-white/95 px-4 py-3 text-center text-[13px] leading-relaxed text-[#161214] shadow-[0_14px_30px_-14px_rgba(124,29,70,0.28)] backdrop-blur-md"
    >
      {message}
    </div>
  );
}
