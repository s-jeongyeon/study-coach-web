export default function ChatBubble({ children }) {
  return (
    <div className="flex gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-2xl">
        🌱
      </div>
      <div className="rounded-3xl rounded-tl-md border-2 border-violet-100 bg-white p-5 leading-relaxed">
        <p className="mb-1 text-xs font-bold text-violet-500">코치</p>
        {children}
      </div>
    </div>
  )
}
