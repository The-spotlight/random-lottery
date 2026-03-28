import { useLotteryData } from '../hooks/useLotteryData'
import { useLotteryDraw } from '../hooks/useLotteryDraw'
import SettingsPanel from './SettingsPanel'
import AnimationDisplay from './AnimationDisplay'
import ResultsCard from './ResultsCard'

function LotterySystem() {
  const { data, loading, availableCount, availableItems, removeItems, reset: resetData } = useLotteryData()
  const {
    isDrawing,
    results,
    currentDisplay,
    speed,
    setSpeed,
    quantity,
    setQuantity,
    customSpeed,
    setCustomSpeed,
    useCustomSpeed,
    setUseCustomSpeed,
    drawLottery,
    reset: resetDraw
  } = useLotteryDraw(availableItems, removeItems)

  const handleReset = () => {
    resetDraw()
    resetData()
  }

  const handleDrawAgain = () => {
    if (availableCount === 0) {
      alert('所有候选项已被抽完，请重置后重新开始！')
      return
    }
    drawLottery(availableCount)
  }

  return (
    <div className="h-screen overflow-hidden flex flex-col relative">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
      
      <div className="flex-1 overflow-hidden px-4 sm:px-6 py-4 relative z-10">
        <div className="h-full flex flex-col max-w-7xl mx-auto">
          {/* 标题区域 - 美化版 */}
          <header className="text-center mb-4 flex-shrink-0">
            <div className="inline-block mb-2">
              <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-orange-600 bg-clip-text text-transparent text-shadow-lg mb-2">
                随机抽签系统
              </h1>
              <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500 rounded-full"></div>
            </div>
            <p className="text-sm text-gray-600 font-medium">
              ✨ 公平、透明、有趣的随机抽签工具
            </p>
          </header>

          {/* 数据加载状态 */}
          {loading ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <div className="relative inline-block">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-orange-500 opacity-20 animate-pulse"></div>
                  <div className="relative inline-block animate-spin rounded-full h-16 w-16 border-4 border-transparent border-t-blue-600 border-r-purple-600"></div>
                </div>
                <p className="mt-4 text-sm text-gray-600 font-medium">正在加载数据...</p>
              </div>
            </div>
          ) : (
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-3 min-h-0">
              {/* 左侧：统计信息和操作区域 */}
              <div className="lg:col-span-2 flex flex-col space-y-3 min-h-0">
                {/* 统计信息 - 美化版 */}
                <div className="relative overflow-hidden rounded-xl shadow-xl p-4 flex-shrink-0 shine-effect">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-orange-600 opacity-90"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                  <div className="relative flex items-center justify-around text-white">
                    <div className="text-center transform transition-transform hover:scale-110">
                      <div className="text-3xl font-extrabold mb-1 drop-shadow-lg">{data.length}</div>
                      <div className="text-xs font-medium opacity-95 tracking-wide">总候选项</div>
                    </div>
                    <div className="w-px h-10 bg-white/40 rounded-full"></div>
                    <div className="text-center transform transition-transform hover:scale-110">
                      <div className="text-3xl font-extrabold mb-1 drop-shadow-lg">{availableCount}</div>
                      <div className="text-xs font-medium opacity-95 tracking-wide">剩余可抽</div>
                    </div>
                    <div className="w-px h-10 bg-white/40 rounded-full"></div>
                    <div className="text-center transform transition-transform hover:scale-110">
                      <div className="text-3xl font-extrabold mb-1 drop-shadow-lg">{results.length}</div>
                      <div className="text-xs font-medium opacity-95 tracking-wide">已抽取</div>
                    </div>
                  </div>
                </div>

                {/* 操作区域 - 美化版 */}
                <SettingsPanel
                  speed={speed}
                  setSpeed={setSpeed}
                  useCustomSpeed={useCustomSpeed}
                  setUseCustomSpeed={setUseCustomSpeed}
                  customSpeed={customSpeed}
                  setCustomSpeed={setCustomSpeed}
                  quantity={quantity}
                  setQuantity={setQuantity}
                  isDrawing={isDrawing}
                  availableCount={availableCount}
                  onDraw={() => drawLottery(availableCount)}
                  onDrawAgain={handleDrawAgain}
                  onReset={handleReset}
                />
              </div>

              {/* 右侧：抽签动画和结果展示 */}
              <div className="lg:col-span-1 flex flex-col min-h-0 space-y-3">
                {(isDrawing || currentDisplay) ? (
                  <AnimationDisplay currentDisplay={currentDisplay} />
                ) : results.length > 0 ? (
                  <ResultsCard results={results} />
                ) : (
                  <div className="glass-dark rounded-xl shadow-xl p-6 flex items-center justify-center flex-1 min-h-0 border border-gray-100">
                    <div className="text-center">
                      <div className="text-4xl mb-3 animate-bounce">🎯</div>
                      <p className="text-sm text-gray-500 font-medium">等待抽签结果...</p>
                    </div>
                  </div>
                )}

                {/* 提示信息 */}
                {availableCount === 0 && results.length > 0 && (
                  <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-orange-400 p-3 rounded-lg flex-shrink-0 shadow-md">
                    <p className="text-xs text-orange-800 font-medium flex items-center gap-2">
                      <span className="text-base">💡</span>
                      <span><strong>提示：</strong>所有候选项已被抽完，点击"重置"重新开始。</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LotterySystem
