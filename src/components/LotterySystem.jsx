import { useLotteryData } from '../hooks/useLotteryData'
import { useLotteryDraw } from '../hooks/useLotteryDraw'
import SettingsPanel from './SettingsPanel'
import AnimationDisplay from './AnimationDisplay'

function LotterySystem() {
  const {
    data,
    loading,
    availableCount,
    availableItemsRef,
    resetData,
    removeItems
  } = useLotteryData()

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
    resetDraw,
    drawAgain,
    SPEED_OPTIONS,
    QUANTITY_OPTIONS
  } = useLotteryDraw(availableItemsRef, availableCount, removeItems)

  const reset = () => {
    resetDraw()
    resetData()
  }

  return (
    <div className="h-screen overflow-hidden flex flex-col relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>
      
      <div className="flex-1 overflow-hidden px-4 sm:px-6 py-4 relative z-10">
        <div className="h-full flex flex-col max-w-7xl mx-auto">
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
              <div className="lg:col-span-2 flex flex-col space-y-3 min-h-0">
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

                <SettingsPanel
                  speed={speed}
                  setSpeed={setSpeed}
                  quantity={quantity}
                  setQuantity={setQuantity}
                  customSpeed={customSpeed}
                  setCustomSpeed={setCustomSpeed}
                  useCustomSpeed={useCustomSpeed}
                  setUseCustomSpeed={setUseCustomSpeed}
                  isDrawing={isDrawing}
                  availableCount={availableCount}
                  drawLottery={drawLottery}
                  drawAgain={drawAgain}
                  reset={reset}
                  SPEED_OPTIONS={SPEED_OPTIONS}
                  QUANTITY_OPTIONS={QUANTITY_OPTIONS}
                />
              </div>

              <div className="lg:col-span-1 flex flex-col min-h-0 space-y-3">
                <AnimationDisplay
                  isDrawing={isDrawing}
                  currentDisplay={currentDisplay}
                  results={results}
                  availableCount={availableCount}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LotterySystem
