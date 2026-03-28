const SPEED_OPTIONS = [
  { label: '快速', value: 50 },
  { label: '中速', value: 150 },
  { label: '慢速', value: 300 },
]

const QUANTITY_OPTIONS = [1, 2, 3, 5, 10]

function SettingsPanel({
  speed,
  setSpeed,
  useCustomSpeed,
  setUseCustomSpeed,
  customSpeed,
  setCustomSpeed,
  quantity,
  setQuantity,
  isDrawing,
  availableCount,
  onDraw,
  onDrawAgain,
  onReset
}) {
  return (
    <section className="glass-dark rounded-xl shadow-xl p-4 flex-1 flex flex-col min-h-0 border border-gray-100">
      <div className="flex items-center gap-2 mb-3 flex-shrink-0">
        <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-orange-500 rounded-full"></div>
        <h2 className="text-base font-bold text-gray-800">抽签设置</h2>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3 flex-shrink-0">
        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">
            滚动速度
          </label>
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {SPEED_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    setSpeed(option.value)
                    setUseCustomSpeed(false)
                  }}
                  disabled={isDrawing}
                  className={`px-4 py-2 text-xs rounded-lg font-semibold transition-all duration-300 button-active ${
                    !useCustomSpeed && speed === option.value
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/50 scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:shadow-md border border-gray-200'
                  } ${isDrawing ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="customSpeed"
                checked={useCustomSpeed}
                onChange={(e) => setUseCustomSpeed(e.target.checked)}
                disabled={isDrawing}
                className="w-3 h-3 text-primary-600 rounded focus:ring-primary-500"
              />
              <label htmlFor="customSpeed" className="text-xs text-gray-700">
                自定义
              </label>
              {useCustomSpeed && (
                <input
                  type="number"
                  min="30"
                  max="1000"
                  value={customSpeed}
                  onChange={(e) => setCustomSpeed(Number(e.target.value))}
                  disabled={isDrawing}
                  className="w-20 px-2 py-1 text-xs border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              )}
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-2">
            抽选数量
          </label>
          <div className="flex flex-wrap gap-2">
            {QUANTITY_OPTIONS.map((num) => (
              <button
                key={num}
                onClick={() => setQuantity(num)}
                disabled={isDrawing}
                className={`px-4 py-2 text-xs rounded-lg font-semibold transition-all duration-300 button-active ${
                  quantity === num
                    ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/50 scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-orange-50 hover:to-pink-50 hover:shadow-md border border-gray-200'
                } ${isDrawing ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {num}人
              </button>
            ))}
          </div>
          <p className="mt-1 text-xs text-gray-500">
            最多可抽 {availableCount} 人
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 justify-center flex-shrink-0 mt-auto pt-3">
        <button
          onClick={onDraw}
          disabled={isDrawing || availableCount === 0}
          className={`px-8 py-3 rounded-xl font-bold text-sm transition-all duration-300 button-active shine-effect ${
            isDrawing || availableCount === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none'
              : 'bg-gradient-to-r from-blue-600 via-purple-600 to-orange-600 text-white shadow-xl shadow-blue-500/50 hover:shadow-2xl hover:shadow-blue-500/60 hover:scale-105'
          }`}
        >
          {isDrawing ? '🎲 抽签中...' : '🚀 开始抽签'}
        </button>
        <button
          onClick={onDrawAgain}
          disabled={isDrawing || availableCount === 0}
          className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 button-active shine-effect ${
            isDrawing || availableCount === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none'
              : 'bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-xl shadow-orange-500/50 hover:shadow-2xl hover:shadow-orange-500/60 hover:scale-105'
          }`}
        >
          🔄 再次抽签
        </button>
        <button
          onClick={onReset}
          disabled={isDrawing}
          className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 button-active ${
            isDrawing
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none'
              : 'bg-white text-gray-700 shadow-lg border-2 border-gray-200 hover:bg-gray-50 hover:shadow-xl hover:scale-105'
          }`}
        >
          🔁 重置
        </button>
      </div>
    </section>
  )
}

export default SettingsPanel
