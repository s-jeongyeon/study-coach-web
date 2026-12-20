export default function ChatBubble({ children }) {
  return (
    <div className="flex gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
        AI
      </div>
      <div className="rounded-2xl rounded-tl-none border bg-white p-4 leading-relaxed shadow-sm">
        {children}
      </div>
    </div>
  )
}