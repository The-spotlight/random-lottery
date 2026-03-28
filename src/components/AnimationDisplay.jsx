export default function AnimationDisplay({
  isDrawing,
  currentDisplay,
  results,
  availableCount
}) {
  return (
    <>
      {(isDrawing || currentDisplay) ? (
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
      ) : results.length > 0 ? (
        <section className="glass-dark rounded-xl shadow-xl p-4 flex-1 flex flex-col min-h-0 border border-gray-100">
          <div className="flex items-center justify-center gap-2 mb-3 flex-shrink-0">
            <div className="w-1 h-5 bg-gradient-to-b from-orange-500 to-pink-500 rounded-full"></div>
            <h2 className="text-base font-bold text-gray-800">
              🎉 抽签结果
            </h2>
          </div>
          <div className="space-y-2.5 flex-1 overflow-y-auto pr-1">
            {results.map((item, index) => (
              <div
                key={item.id}
                className="relative overflow-hidden rounded-lg shadow-lg card-hover shine-effect group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-orange-600 opacity-90"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                <div className="relative p-3.5 text-white">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="text-xs font-medium opacity-95 mb-1.5 flex items-center gap-2">
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white/30 text-xs font-bold">
                          {index + 1}
                        </span>
                        <span>第 {index + 1} 名</span>
                      </div>
                      <div className="text-2xl font-extrabold mb-1 drop-shadow-lg">
                        {item.number}
                      </div>
                      <div className="text-sm font-semibold opacity-95">
                        {item.name}
                      </div>
                    </div>
                    <div className="ml-3 text-2xl opacity-80 group-hover:scale-110 transition-transform">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : (
        <div className="glass-dark rounded-xl shadow-xl p-6 flex items-center justify-center flex-1 min-h-0 border border-gray-100">
          <div className="text-center">
            <div className="text-4xl mb-3 animate-bounce">🎯</div>
            <p className="text-sm text-gray-500 font-medium">等待抽签结果...</p>
          </div>
        </div>
      )}

      {availableCount === 0 && results.length > 0 && (
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-orange-400 p-3 rounded-lg flex-shrink-0 shadow-md">
          <p className="text-xs text-orange-800 font-medium flex items-center gap-2">
            <span className="text-base">💡</span>
            <span><strong>提示：</strong>所有候选项已被抽完，点击"重置"重新开始。</span>
          </p>
        </div>
      )}
    </>
  )
}
