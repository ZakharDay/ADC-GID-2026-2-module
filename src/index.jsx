import { createRoot } from 'react-dom/client'
import { tunes } from './javascript/tunes.js'

import {
  updateInstrumentSequence,
  updateEffectParam,
  toggleMuteChannel,
  getBassHighEffectsNow,
  holdBassHighEffects,
  moveBassHighEffects,
  releaseBassHighEffects
} from './javascript/controller.js'

import Container from './containers/Container.jsx'

const props = {
  drums: [
    {
      sequences: tunes.drumsKick.sequence.parts,
      update: (sequences, sequence) => {
        updateInstrumentSequence('drumsKickSequence', sequences, sequence)
      }
    },
    {
      sequences: tunes.drumsSnare.sequence.parts,
      update: (sequences, sequence) => {
        updateInstrumentSequence('drumsSnareSequence', sequences, sequence)
      }
    },
    {
      sequences: tunes.drumsHat.sequence.parts,
      update: (sequences, sequence) => {
        updateInstrumentSequence('drumsHatSequence', sequences, sequence)
      }
    }
  ],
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
      y: tunes.bassLow.stereoWidener.wet * 100,
      update: (x, y) => {
        updateEffectParam('bassLowTremolo', 'effect', 'wet', 'value', x / 100)
        updateEffectParam(
          'bassLowStereoWidener',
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
      update: (x, y) => {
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
      getPosition: getBassHighEffectsNow,
      hold: holdBassHighEffects,
      release: releaseBassHighEffects,
      update: (x, y) => {
        moveBassHighEffects(x / 100, y / 100)
        updateEffectParam('bassHighVibrato', 'effect', 'wet', 'value', x / 100)
        updateEffectParam('bassHighJCReverb', 'effect', 'wet', 'value', y / 100)
      }
    },
    {
      x: tunes.highVoice.jcReverb.wet * 100,
      y: tunes.highVoice.pingPongDelay.wet * 100,
      update: (x, y) => {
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
