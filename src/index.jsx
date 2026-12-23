import { createRoot } from 'react-dom/client'
import { tunes } from './javascript/tunes.js'
import { sectionsCount } from './javascript/arrangement.js'

import {
  getCurrentPartNow,
  togglePinnedPart,
  jumpToSection,
  getFormProgressNow,
  updateEffectParam,
  toggleMuteChannel,
  getPositionNow,
  holdPosition,
  movePosition,
  releasePosition
} from './javascript/controller.js'

import Container from './containers/Container.jsx'

// Связывает Surface с автоматизацией: спросить, где ручка,
// взять её рукой и отпустить
function automated(name) {
  return {
    getPosition: () => getPositionNow(name),
    hold: () => holdPosition(name),
    release: () => releasePosition(name)
  }
}

const props = {
  form: {
    segments: sectionsCount,
    getProgress: getFormProgressNow,
    update: jumpToSection
  },
  parts: [
    'drumsKick',
    'drumsSnare',
    'drumsHat',
    'bassLow',
    'bassMid',
    'bassHigh',
    'highVoice'
  ].map((name) => ({
    sequences: tunes[name].sequence.parts,
    getCurrent: () => getCurrentPartNow(name),
    update: (sequence) => togglePinnedPart(name, sequence)
  })),
  // Звук живёт в шкале 0–1, Surface — в 0–100
  effects: [
    {
      x: tunes.bassLow.synth.envelope.attack * 100,
      y: tunes.bassLow.synth.envelope.release * 100,
      update: (x, y) => {
        updateEffectParam(
          'bassLowSynth',
          'synth',
          'envelope',
          'attack',
          x / 100
        )
        updateEffectParam(
          'bassLowSynth',
          'synth',
          'envelope',
          'release',
          y / 100
        )
      }
    },
    {
      x: tunes.bassMid.synth.envelope.attack * 100,
      y: tunes.bassMid.synth.envelope.release * 100,
      update: (x, y) => {
        updateEffectParam(
          'bassMidSynth',
          'synth',
          'envelope',
          'attack',
          x / 100
        )
        updateEffectParam(
          'bassMidSynth',
          'synth',
          'envelope',
          'release',
          y / 100
        )
      }
    },
    {
      x: tunes.bassHigh.synth.envelope.attack * 100,
      y: tunes.bassHigh.synth.envelope.release * 100,
      update: (x, y) => {
        updateEffectParam(
          'bassHighSynth',
          'synth',
          'envelope',
          'attack',
          x / 100
        )
        updateEffectParam(
          'bassHighSynth',
          'synth',
          'envelope',
          'release',
          y / 100
        )
      }
    },
    {
      x: tunes.highVoice.synth.envelope.attack * 100,
      y: tunes.highVoice.synth.envelope.release * 100,
      update: (x, y) => {
        updateEffectParam(
          'highVoiceSynth',
          'synth',
          'envelope',
          'attack',
          x / 100
        )
        updateEffectParam(
          'highVoiceSynth',
          'synth',
          'envelope',
          'release',
          y / 100
        )
      }
    },
    {
      x: tunes.bassLow.tremolo.wet * 100,
      y: tunes.bassLow.distortion.wet * 100,
      ...automated('bassLow'),
      update: (x, y) => {
        movePosition('bassLow', x / 100, y / 100)
        updateEffectParam('bassLowTremolo', 'effect', 'wet', 'value', x / 100)
        updateEffectParam(
          'bassLowDistortion',
          'effect',
          'wet',
          'value',
          y / 100
        )
      }
    },
    {
      x: tunes.bassMid.stereoWidener.wet * 100,
      y: tunes.bassMid.jcReverb.wet * 100,
      ...automated('bassMid'),
      update: (x, y) => {
        movePosition('bassMid', x / 100, y / 100)
        updateEffectParam(
          'bassMidStereoWidener',
          'effect',
          'wet',
          'value',
          x / 100
        )
        updateEffectParam('bassMidJCReverb', 'effect', 'wet', 'value', y / 100)
      }
    },
    {
      x: tunes.bassHigh.vibrato.wet * 100,
      y: tunes.bassHigh.jcReverb.wet * 100,
      ...automated('bassHigh'),
      update: (x, y) => {
        movePosition('bassHigh', x / 100, y / 100)
        updateEffectParam('bassHighVibrato', 'effect', 'wet', 'value', x / 100)
        updateEffectParam('bassHighJCReverb', 'effect', 'wet', 'value', y / 100)
      }
    },
    {
      x: tunes.highVoice.jcReverb.wet * 100,
      y: tunes.highVoice.pingPongDelay.wet * 100,
      ...automated('highVoice'),
      update: (x, y) => {
        movePosition('highVoice', x / 100, y / 100)
        updateEffectParam(
          'highVoiceJCReverb',
          'effect',
          'wet',
          'value',
          x / 100
        )
        updateEffectParam(
          'highVoicePingPongDelay',
          'effect',
          'wet',
          'value',
          y / 100
        )
      }
    }
  ],
  controls: [
    {
      toggleMute: () => {
        toggleMuteChannel('bassLowChannel')
      }
    },
    {
      toggleMute: () => {
        toggleMuteChannel('bassMidChannel')
      }
    },
    {
      toggleMute: () => {
        toggleMuteChannel('bassHighChannel')
      }
    },
    {
      toggleMute: () => {
        toggleMuteChannel('highVoiceChannel')
      }
    }
  ]
}

const root = createRoot(document.getElementById('root'))
root.render(<Container {...props} />)
