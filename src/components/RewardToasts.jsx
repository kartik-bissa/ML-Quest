import { motion, AnimatePresence } from 'framer-motion'
import { BADGES } from '../data/badges'
import { useGame } from '../context/GameContext'
import { useEffect } from 'react'

export function RewardToasts() {
  const { lastReward, newBadges, levelJustCleared, dismissReward, dismissBadges, dismissLevelClear, cheer } =
    useGame()

  useEffect(() => {
    if (levelJustCleared) {
      cheer('level')
      const t = setTimeout(dismissLevelClear, 3200)
      return () => clearTimeout(t)
    }
  }, [levelJustCleared, cheer, dismissLevelClear])

  useEffect(() => {
    if (newBadges.length) {
      cheer('badge')
      const t = setTimeout(dismissBadges, 4000)
      return () => clearTimeout(t)
    }
  }, [newBadges, cheer, dismissBadges])

  useEffect(() => {
    if (lastReward) {
      const t = setTimeout(dismissReward, 2800)
      return () => clearTimeout(t)
    }
  }, [lastReward, dismissReward])

  return (
    <div className="toast-stack">
      <AnimatePresence>
        {levelJustCleared && (
          <motion.div
            key="level"
            className="toast toast-level"
            initial={{ y: 40, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
          >
            🎉 Level cleared! New world unlocked!
          </motion.div>
        )}
        {newBadges.map((b) => (
          <motion.div
            key={b.id}
            className="toast toast-badge"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {b.icon} Badge unlocked: <strong>{b.name}</strong>
          </motion.div>
        ))}
        {lastReward && (
          <motion.div
            key="reward"
            className="toast toast-reward"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            +{lastReward.coins} 🪙 {lastReward.stars ? `+${lastReward.stars} ⭐` : ''}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function BadgeGrid({ ownedOnly = false }) {
  const { progress } = useGame()
  const list = ownedOnly ? BADGES.filter((b) => progress.badges.includes(b.id)) : BADGES

  return (
    <div className="badge-grid">
      {list.map((b) => {
        const owned = progress.badges.includes(b.id)
        return (
          <div key={b.id} className={`badge-card ${owned ? 'owned' : 'locked'}`}>
            <div className="badge-icon">{owned ? b.icon : '🔒'}</div>
            <h3>{b.name}</h3>
            <p>{b.desc}</p>
          </div>
        )
      })}
    </div>
  )
}
