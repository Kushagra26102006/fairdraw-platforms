export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50/80 backdrop-blur-sm z-50 fixed inset-0 transition-all duration-300">
      <div className="flex flex-col items-center gap-6 p-8 bg-white rounded-3xl shadow-[0_20px_40px_rgba(0,0,0,0.08)] border border-gray-100">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
          <div className="w-16 h-16 border-4 border-purple-100 border-b-purple-500 rounded-full animate-spin absolute top-0 left-0" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
        </div>
        <p className="text-xs font-black text-indigo-900 uppercase tracking-widest animate-pulse mt-2">Establishing Secure Node Link...</p>
      </div>
    </div>
  )
}
