import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Lock, Star, ChevronRight } from 'lucide-react'
import { LEVELS } from '../data/content'
import { useGame } from '../context/GameContext'

export default function LevelMap() {
  const { progress, isUnlocked, modeStatus } = useGame()

  return (
    <section className="map-wrap">
      <div className="map-hero">
        <p className="eyebrow">Level-based ML interview prep</p>
        <h1>
          <span className="logo-mark">ML Quest</span>
        </h1>
        <p className="lede">
          Pass each level&apos;s quiz (≥50%) to unlock the next. Earn extras with flashcards, interviews, and coding.
        </p>
      </div>

      <div className="map-board">
        {LEVELS.map((level, i) => {
          const unlocked = isUnlocked(level.id)
          const cleared = progress.clearedLevels.includes(level.id)
          const stars = progress.levelStars[level.id] || 0
          const modes = modeStatus(level.id)

          const card = (
            <motion.div
              className={`level-row ${unlocked ? 'open' : 'locked'}`}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="level-index">
                <div className={`level-orb ${cleared ? 'cleared' : ''} ${!unlocked ? 'locked-orb' : ''}`}>
                  {unlocked ? level.emoji : <Lock size={18} />}
                </div>
              </div>
              <div className="level-card" style={{ borderColor: unlocked ? undefined : undefined }}>
                <div>
                  <h3>
                    Level {level.id} — {level.title}
                  </h3>
                  <p className="muted" style={{ margin: '0.25rem 0 0', fontSize: '0.88rem' }}>
                    {level.blurb}
                  </p>
                  <div className="level-meta">
                    <span className="chip">{level.type}</span>
                    {level.modes.map((m) => (
                      <span key={m} className={`chip ${modes[m] ? 'done' : ''}`}>
                        {modes[m] ? '✓ ' : ''}
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="level-side">
                  <div className="stars">
                    {[1, 2, 3].map((s) => (
                      <Star
                        key={s}
                        size={14}
                        fill={stars >= s ? '#fbbf24' : 'transparent'}
                        color={stars >= s ? '#fbbf24' : '#6b5a8a'}
                      />
                    ))}
                  </div>
                  <div
                    className={`status-label ${cleared ? 'cleared' : unlocked ? 'ready' : ''}`}
                  >
                    {!unlocked ? 'Locked' : cleared ? 'Cleared' : 'Play'}
                    {unlocked && <ChevronRight size={14} style={{ display: 'inline', verticalAlign: 'middle' }} />}
                  </div>
                </div>
              </div>
            </motion.div>
          )

          return unlocked ? (
            <Link key={level.id} to={`/level/${level.id}`} className="level-row-link">
              {card}
            </Link>
          ) : (
            <div key={level.id}>{card}</div>
          )
        })}
      </div>
    </section>
  )
}
