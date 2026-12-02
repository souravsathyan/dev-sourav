class RetroAudio {
  private ctx: AudioContext | null = null
  public muted = false

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext
      if (AudioCtx) {
        this.ctx = new AudioCtx()
      }
    }
    if (this.ctx?.state === 'suspended') {
      this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  private tone(
    freq: number,
    endFreq: number,
    duration: number,
    type: OscillatorType = 'square',
    volume = 0.08
  ) {
    const ctx = this.getContext()
    if (!ctx) return

    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(20, endFreq),
      ctx.currentTime + duration
    )

    gain.gain.setValueAtTime(volume, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + duration)
  }

  shoot() {
    this.tone(760, 220, 0.09, 'square', 0.06)
  }

  explosion() {
    this.tone(180, 45, 0.2, 'sawtooth', 0.09)
  }

  jump() {
    this.tone(240, 560, 0.14, 'square', 0.07)
  }

  coin() {
    this.tone(880, 1320, 0.12, 'square', 0.07)
  }

  hit() {
    this.tone(140, 60, 0.18, 'triangle', 0.1)
  }

  levelUp() {
    this.tone(440, 660, 0.1, 'square', 0.07)
    setTimeout(() => this.tone(660, 990, 0.18, 'square', 0.07), 90)
  }
}

export const retroAudio = new RetroAudio()
