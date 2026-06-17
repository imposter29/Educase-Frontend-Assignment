function MobileFrame({ children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-200 p-4">
      <div className="flex h-[812px] max-h-screen w-[375px] flex-col overflow-y-auto border border-gray-200 bg-popx-bg shadow-xl">
        {children}
      </div>
    </div>
  )
}

export default MobileFrame
