import { useState, useRef } from 'react'

export function useLotteryDraw(availableItems, removeItems) {
  const [isDrawing, setIsDrawing] = useState(false)
  const [results, setResults] = useState([])
  const [currentDisplay, setCurrentDisplay] = useState(null)
  const [speed, setSpeed] = useState(150)
  const [quantity, setQuantity] = useState(1)
  const [customSpeed, setCustomSpeed] = useState(150)
  const [useCustomSpeed, setUseCustomSpeed] = useState(false)
  const animationRef = useRef(null)

  const drawLottery = (availableCount) => {
    if (isDrawing || availableCount === 0) return

    setIsDrawing(true)
    setResults([])
    setCurrentDisplay(null)

    const available = [...availableItems.current]
    const targetQuantity = Math.min(quantity, available.length)
    const currentSpeed = useCustomSpeed ? customSpeed : speed

    let iteration = 0
    const maxIterations = 30 + Math.floor(Math.random() * 20)

    const animate = () => {
      if (iteration < maxIterations) {
        const randomIndex = Math.floor(Math.random() * available.length)
        setCurrentDisplay(available[randomIndex])
        iteration++
        animationRef.current = setTimeout(animate, currentSpeed)
      } else {
        const finalResults = []
        const tempAvailable = [...available]

        for (let i = 0; i < targetQuantity; i++) {
          if (tempAvailable.length === 0) break
          const randomIndex = Math.floor(Math.random() * tempAvailable.length)
          const selectedItem = tempAvailable.splice(randomIndex, 1)[0]
          finalResults.push(selectedItem)
        }

        removeItems(finalResults)
        setResults(finalResults)
        setCurrentDisplay(null)
        setIsDrawing(false)
      }
    }

    animate()
  }

  const reset = () => {
    if (animationRef.current) {
      clearTimeout(animationRef.current)
    }
    setIsDrawing(false)
    setResults([])
    setCurrentDisplay(null)
  }

  return {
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
    reset
  }
}
