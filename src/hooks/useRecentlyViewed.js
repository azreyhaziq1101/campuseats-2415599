import { useCallback, useEffect, useRef, useState } from 'react'
import { subscribeToRecent, saveRecent } from '../services/recent.js'
import { addToRecent } from '../features.js'
import { useAuth } from './useAuth.js'

export function useRecentlyViewed() {
  const { user } = useAuth()
  const uid = user?.uid
  const [recent, setRecent] = useState([])

  const recentRef = useRef(recent)
  useEffect(() => {
    recentRef.current = recent
  }, [recent])

  useEffect(() => {
    if (!uid) {
      setRecent([])
      return
    }
    return subscribeToRecent(uid, setRecent, (err) => console.error(err))
  }, [uid])

  const addViewed = useCallback(
    (item, vendor) => {
      if (!uid) return
      const entry = {
        id: item.id,
        name: item.name,
        price: item.price,
        vendorId: vendor.id,
        vendorName: vendor.name,
      }
      const next = addToRecent(recentRef.current, entry)
      saveRecent(uid, next).catch((err) => console.error(err))
    },
    [uid]
  )

  const clearRecent = useCallback(() => {
    if (!uid) return
    saveRecent(uid, []).catch((err) => console.error(err))
  }, [uid])

  return { recent, addViewed, clearRecent }
}