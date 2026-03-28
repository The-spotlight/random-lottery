function AnimationDisplay({ currentDisplay }) {
  return (
    <section className="relative overflow-hidden rounded-xl shadow-2xl p-5 flex-shrink-0 pulse-glow border-2 border-blue-300">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-400 to-orange-400 opacity-20"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
      <div className="relative text-center">
        <h3 className="text-base font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
          <span className="animate-spin">🎲</span>
          <span>抽签中...</span>
        </h3>
        {currentDisplay && (
          <div className="inline-block glass-dark rounded-xl shadow-2xl p-6 card-hover border-2 border-white/50">
            <div className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2 drop-shadow-lg">
              {currentDisplay.number}
            </div>
            <div className="text-xl font-bold text-gray-800">
              {currentDisplay.name}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default AnimationDisplay
