import { useState, useEffect, useRef } from 'react'

const SPEED_OPTIONS = [
  { label: '快速', value: 50 },
  { label: '中速', value: 150 },
  { label: '慢速', value: 300 },
]

const QUANTITY_OPTIONS = [1, 2, 3, 5, 10]

const HISTORY_STORAGE_KEY = 'lottery_history'
const MAX_HISTORY_COUNT = 20

function LotterySystem() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [isDrawing, setIsDrawing] = useState(false)
  const [results, setResults] = useState([])
  const [currentDisplay, setCurrentDisplay] = useState(null)
  const [speed, setSpeed] = useState(150) // 中速
  const [quantity, setQuantity] = useState(1)
  const [customSpeed, setCustomSpeed] = useState(150)
  const [useCustomSpeed, setUseCustomSpeed] = useState(false)
  const [availableCount, setAvailableCount] = useState(0)
  const [history, setHistory] = useState([])
  const [showHistoryPanel, setShowHistoryPanel] = useState(false)
  
  const animationRef = useRef(null)
  const availableItemsRef = useRef([])
  const allResultsRef = useRef([])

  // 加载数据和历史记录
  useEffect(() => {
    loadData()
    loadHistory()
  }, [])

  // 加载历史记录
  const loadHistory = () => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY)
      if (saved) {
        setHistory(JSON.parse(saved))
      }
    } catch (error) {
      console.error('Failed to load history:', error)
    }
  }

  // 保存历史记录
  const saveHistory = () => {
    const newRecord = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      results: [...allResultsRef.current],
      availableItems: [...availableItemsRef.current],
      availableCount: availableItemsRef.current.length,
      totalCount: data.length
    }

    let updatedHistory = [newRecord, ...history]
    
    if (updatedHistory.length > MAX_HISTORY_COUNT) {
      updatedHistory = updatedHistory.slice(0, MAX_HISTORY_COUNT)
    }

    setHistory(updatedHistory)
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updatedHistory))
    } catch (error) {
      console.error('Failed to save history:', error)
    }
  }

  // 恢复到历史记录
  const restoreFromHistory = (record) => {
    if (isDrawing) return

    const confirmRestore = window.confirm(
      `确定要恢复到此历史记录吗？\n\n时间：${new Date(record.timestamp).toLocaleString()}\n已抽取：${record.results.length} 人\n剩余：${record.availableCount} 人\n\n当前状态将被覆盖。`
    )

    if (!confirmRestore) return

    allResultsRef.current = [...record.results]
    availableItemsRef.current = [...record.availableItems]
    
    setResults([...record.results])
    setAvailableCount(record.availableCount)
    setCurrentDisplay(null)
    setIsDrawing(false)

    setShowHistoryPanel(false)
  }

  // 删除单条历史记录
  const deleteHistoryRecord = (id) => {
    const updatedHistory = history.filter(item => item.id !== id)
    setHistory(updatedHistory)
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(updatedHistory))
    } catch (error) {
      console.error('Failed to delete history:', error)
    }
  }

  // 清空所有历史记录
  const clearAllHistory = () => {
    if (window.confirm('确定要清空所有历史记录吗？此操作不可撤销。')) {
      setHistory([])
      try {
        localStorage.removeItem(HISTORY_STORAGE_KEY)
      } catch (error) {
        console.error('Failed to clear history:', error)
      }
    }
  }

  const loadData = async () => {
    try {
      setLoading(true)
      // 动态加载 data.js
      const script = document.createElement('script')
      script.src = '/data.js'
      script.onload = () => {
        // 等待一下确保数据已加载到 window
        setTimeout(() => {
          const lotteryData = window.lotteryData || []
          if (lotteryData.length === 0) {
            console.error('No data found in data.js')
            setLoading(false)
            return
          }
          setData(lotteryData)
          availableItemsRef.current = [...lotteryData]
          setAvailableCount(lotteryData.length)
          setLoading(false)
        }, 100)
      }
      script.onerror = () => {
        console.error('Failed to load data.js')
        setLoading(false)
      }
      document.head.appendChild(script)
    } catch (error) {
      console.error('Error loading data:', error)
      setLoading(false)
    }
  }

  // 随机抽取
  const drawLottery = () => {
    if (isDrawing || availableCount === 0) return

    setIsDrawing(true)
    setCurrentDisplay(null)

    const available = [...availableItemsRef.current]
    const targetQuantity = Math.min(quantity, available.length)
    const currentSpeed = useCustomSpeed ? customSpeed : speed

    let iteration = 0
    const maxIterations = 30 + Math.floor(Math.random() * 20) // 30-50次滚动

    const animate = () => {
      if (iteration < maxIterations) {
        // 随机显示一个候选项
        const randomIndex = Math.floor(Math.random() * available.length)
        setCurrentDisplay(available[randomIndex])
        iteration++
        animationRef.current = setTimeout(animate, currentSpeed)
      } else {
        // 动画结束，确定最终结果
        const finalResults = []
        const tempAvailable = [...available]

        for (let i = 0; i < targetQuantity; i++) {
          if (tempAvailable.length === 0) break
          const randomIndex = Math.floor(Math.random() * tempAvailable.length)
          const selectedItem = tempAvailable.splice(randomIndex, 1)[0]
          finalResults.push(selectedItem)
        }

        // 从可用列表中移除已选中的项
        finalResults.forEach(item => {
          const index = availableItemsRef.current.findIndex(d => d.id === item.id)
          if (index > -1) {
            availableItemsRef.current.splice(index, 1)
          }
        })

        // 累积所有结果
        allResultsRef.current = [...allResultsRef.current, ...finalResults]
        
        setResults([...allResultsRef.current])
        setAvailableCount(availableItemsRef.current.length)
        setCurrentDisplay(null)
        setIsDrawing(false)
      }
    }

    animate()
  }

  // 重置
  const reset = () => {
    if (animationRef.current) {
      clearTimeout(animationRef.current)
    }
    setIsDrawing(false)
    setResults([])
    setCurrentDisplay(null)
    availableItemsRef.current = [...data]
    allResultsRef.current = []
    setAvailableCount(data.length)
  }

  // 再次抽签（不清空已选）
  const drawAgain = () => {
    if (availableCount === 0) {
      alert('所有候选项已被抽完，请重置后重新开始！')
      return
    }
    drawLottery()
  }

  // 手动保存当前状态到历史记录
  const saveCurrentToHistory = () => {
    if (allResultsRef.current.length === 0) {
      alert('当前没有抽签结果可保存！')
      return
    }
    saveHistory()
    alert('已保存到历史记录！')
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
          <header className="text-center mb-4 flex-shrink-0 relative">
            <div className="absolute right-0 top-0">
              <button
                onClick={() => setShowHistoryPanel(!showHistoryPanel)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/80 backdrop-blur-sm shadow-lg border border-gray-200 hover:bg-white hover:shadow-xl transition-all duration-300"
              >
                <span className="text-lg">📜</span>
                <span className="text-xs font-bold text-gray-700">历史记录</span>
                {history.length > 0 && (
                  <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold">
                    {history.length}
                  </span>
                )}
              </button>
            </div>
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
                <section className="glass-dark rounded-xl shadow-xl p-4 flex-1 flex flex-col min-h-0 border border-gray-100">
                  <div className="flex items-center gap-2 mb-3 flex-shrink-0">
                    <div className="w-1 h-6 bg-gradient-to-b from-blue-500 to-orange-500 rounded-full"></div>
                    <h2 className="text-base font-bold text-gray-800">抽签设置</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3 flex-shrink-0">
                    {/* 滚动速度设置 */}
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

                    {/* 抽选数量设置 */}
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

                  {/* 操作按钮 - 美化版 */}
                  <div className="flex flex-wrap gap-3 justify-center flex-shrink-0 mt-auto pt-3">
                    <button
                      onClick={drawLottery}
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
                      onClick={drawAgain}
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
                      onClick={reset}
                      disabled={isDrawing}
                      className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 button-active ${
                        isDrawing
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none'
                          : 'bg-white text-gray-700 shadow-lg border-2 border-gray-200 hover:bg-gray-50 hover:shadow-xl hover:scale-105'
                      }`}
                    >
                      🔁 重置
                    </button>
                    <button
                      onClick={saveCurrentToHistory}
                      disabled={isDrawing || results.length === 0}
                      className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 button-active ${
                        isDrawing || results.length === 0
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none'
                          : 'bg-gradient-to-r from-green-500 to-teal-500 text-white shadow-xl shadow-green-500/50 hover:shadow-2xl hover:shadow-green-500/60 hover:scale-105'
                      }`}
                    >
                      💾 保存记录
                    </button>
                  </div>
                </section>
              </div>

              {/* 右侧：抽签动画和结果展示 */}
              <div className="lg:col-span-1 flex flex-col min-h-0 space-y-3">
                {/* 抽签动画展示区域 - 美化版 */}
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
                  /* 结果展示区域 - 美化版 */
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

      {/* 历史记录面板 */}
      {showHistoryPanel && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* 遮罩层 */}
          <div 
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setShowHistoryPanel(false)}
          ></div>
          
          {/* 历史记录面板 */}
          <div className="relative w-full max-w-md h-full bg-white shadow-2xl transform transition-transform duration-300 ease-in-out">
            {/* 面板头部 */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-purple-50">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📜</span>
                <h3 className="text-lg font-bold text-gray-800">历史记录</h3>
                {history.length > 0 && (
                  <span className="inline-flex items-center justify-center px-2 py-1 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold">
                    {history.length}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {history.length > 0 && (
                  <button
                    onClick={clearAllHistory}
                    className="px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                  >
                    清空全部
                  </button>
                )}
                <button
                  onClick={() => setShowHistoryPanel(false)}
                  className="p-2 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* 历史记录列表 */}
            <div className="h-[calc(100%-64px)] overflow-y-auto">
              {history.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-8">
                  <div className="text-6xl mb-4 opacity-50">📭</div>
                  <h4 className="text-lg font-bold text-gray-600 mb-2">暂无历史记录</h4>
                  <p className="text-sm text-gray-500">
                    完成抽签后，点击"保存记录"按钮保存当前状态到历史记录。
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {history.map((record, index) => {
                    const date = new Date(record.timestamp)
                    const dateStr = date.toLocaleDateString('zh-CN')
                    const timeStr = date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
                    
                    return (
                      <div 
                        key={record.id}
                        className="p-4 hover:bg-gray-50 transition-colors group"
                      >
                        {/* 记录头部 */}
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold">
                              #{history.length - index}
                            </span>
                            <span className="text-xs font-medium text-gray-500">
                              {dateStr} {timeStr}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => restoreFromHistory(record)}
                              disabled={isDrawing}
                              className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                              </svg>
                              恢复
                            </button>
                            <button
                              onClick={() => deleteHistoryRecord(record.id)}
                              className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                            >
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                              删除
                            </button>
                          </div>
                        </div>

                        {/* 统计信息 */}
                        <div className="flex items-center gap-4 mb-3 text-xs">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                            <span className="text-gray-600">总计：<strong className="text-gray-800">{record.totalCount}</strong> 人</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                            <span className="text-gray-600">已抽：<strong className="text-orange-600">{record.results.length}</strong> 人</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-green-500"></span>
                            <span className="text-gray-600">剩余：<strong className="text-green-600">{record.availableCount}</strong> 人</span>
                          </div>
                        </div>

                        {/* 已抽取人员列表 */}
                        {record.results.length > 0 && (
                          <div className="bg-gray-50 rounded-lg p-3">
                            <div className="text-xs font-semibold text-gray-600 mb-2">已抽取人员：</div>
                            <div className="flex flex-wrap gap-1.5">
                              {record.results.slice(0, 10).map((item, idx) => (
                                <span 
                                  key={item.id}
                                  className="inline-flex items-center gap-1 px-2 py-1 bg-white rounded-md border border-gray-200 text-xs text-gray-700 shadow-sm"
                                >
                                  <span className="font-bold text-blue-600">{item.number}</span>
                                  <span className="text-gray-500">|</span>
                                  <span>{item.name}</span>
                                </span>
                              ))}
                              {record.results.length > 10 && (
                                <span className="inline-flex items-center px-2 py-1 bg-gray-100 rounded-md text-xs text-gray-500">
                                  +{record.results.length - 10} 人
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default LotterySystem
