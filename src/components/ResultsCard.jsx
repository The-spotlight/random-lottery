function ResultsCard({ results }) {
  return (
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
  )
}

export default ResultsCard
