import { useState, useEffect, useRef } from 'react'

export function useLotteryData() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [availableCount, setAvailableCount] = useState(0)
  const availableItemsRef = useRef([])

  const loadData = async () => {
    try {
      setLoading(true)
      const script = document.createElement('script')
      script.src = '/data.js'
      script.onload = () => {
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

  const removeItems = (items) => {
    items.forEach(item => {
      const index = availableItemsRef.current.findIndex(d => d.id === item.id)
      if (index > -1) {
        availableItemsRef.current.splice(index, 1)
      }
    })
    setAvailableCount(availableItemsRef.current.length)
  }

  const reset = () => {
    availableItemsRef.current = [...data]
    setAvailableCount(data.length)
  }

  useEffect(() => {
    loadData()
  }, [])

  return {
    data,
    loading,
    availableCount,
    availableItems: availableItemsRef,
    removeItems,
    reset
  }
}
