import { useState } from 'react'
import { TypingAnimation } from './TypingAnimation'
import { ProfileCard } from './ProfileCard'
import { HeroButtons } from './HeroButtons'
import { HiCharacter } from './HiCharacter'

export function Hero() {
  const [showHi, setShowHi] = useState(false)

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <span className="hero-eyebrow">Hi there, I&apos;m</span>
          <h1 className="hero-title">
            <span
              className="hero-name"
              onPointerEnter={() => setShowHi(true)}
              onPointerLeave={() => setShowHi(false)}
            >
              <span className="text-gradient">Himujjal Borah</span>
              <span className={`hi-pop ${showHi ? 'show' : ''}`} aria-hidden="true">
                <HiCharacter />
              </span>
            </span>
          </h1>
          <div className="hero-subtitle">
            <TypingAnimation />
          </div>
          <p className="hero-description">
            Building modern web experiences with clean code, AI automation, and a passion
            for solving real-world problems through technology.
          </p>
          <HeroButtons />
        </div>
        <div className="hero-image">
          <ProfileCard />
        </div>
      </div>
    </section>
  )
}
