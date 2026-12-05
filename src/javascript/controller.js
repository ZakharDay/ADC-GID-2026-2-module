import * as Tone from 'tone'

import { tunes } from './tunes.js'

import {
  getDrumsStoreItem,
  getEffectsStoreItem,
  getChannelsStoreItem,
  updateDrumsBusStoreItem,
  updateDrumsStoreItem,
  updateEffectsStoreItem,
  updateChannelsStoreItem
} from './store.js'

// DRUMS

function initDrumsStack() {
  const { drumsBus, drumsKick, drumsSnare, drumsHat } = tunes

  // BUS

  const drumsBusTremolo = new Tone.Tremolo(drumsBus.tremolo).start()
  const drumsBusJCReverb = new Tone.JCReverb(drumsBus.jcReverb)
  const drumsBusChannel = new Tone.Channel(drumsBus.channel).toDestination()
  drumsBusTremolo.chain(drumsBusJCReverb, drumsBusChannel)

  updateDrumsBusStoreItem('tremolo', drumsBusTremolo)
  updateDrumsBusStoreItem('jcReverb', drumsBusJCReverb)
  updateDrumsBusStoreItem('channel', drumsBusChannel)

  // KICK

  const drumsKickSampler = new Tone.Sampler(drumsKick.sampler)
  const drumsKickChannel = new Tone.Channel(drumsKick.channel)

  const drumsKickSequence = new Tone.Part((time, note) => {
    drumsKickSampler.triggerAttackRelease(
      note.noteName,
      note.duration,
      time,
      note.velocity
    )
  }, drumsKick.sequence.parts[0]).start(0)

  drumsKickSequence.loopEnd = drumsKick.sequence.loop
  drumsKickSequence.loop = true
  drumsKickSampler.chain(drumsKickChannel, drumsBusTremolo)

  updateDrumsStoreItem('drumsKickSequence', drumsKickSequence)

  // SNARE

  const drumsSnareSampler = new Tone.Sampler(drumsSnare.sampler)
  const drumsSnareChannel = new Tone.Channel(drumsSnare.channel)

  const drumsSnareSequence = new Tone.Part((time, note) => {
    drumsSnareSampler.triggerAttackRelease(
      note.noteName,
      note.duration,
      time,
      note.velocity
    )
  }, drumsSnare.sequence.parts[0]).start(0)

  drumsSnareSequence.loopEnd = drumsSnare.sequence.loop
  drumsSnareSequence.loop = true
  drumsSnareSampler.chain(drumsSnareChannel, drumsBusTremolo)

  updateDrumsStoreItem('drumsSnareSequence', drumsSnareSequence)

  // HAT

  const drumsHatSampler = new Tone.Sampler(drumsHat.sampler)
  const drumsHatChannel = new Tone.Channel(drumsHat.channel)

  const drumsHatSequence = new Tone.Part((time, note) => {
    drumsHatSampler.triggerAttackRelease(
      note.noteName,
      note.duration,
      time,
      note.velocity
    )
  }, drumsHat.sequence.parts[0]).start(0)

  drumsHatSequence.loopEnd = drumsHat.sequence.loop
  drumsHatSequence.loop = true
  drumsHatSampler.chain(drumsHatChannel, drumsBusTremolo)

  updateDrumsStoreItem('drumsHatSequence', drumsHatSequence)
}

function updateDrumSequence(name, sequences, sequence) {
  const node = getDrumsStoreItem(name)
  node.clear()

  sequences[sequence].forEach((note) => {
    node.add(note)
  })
}

// BASS LOW

function initBassLow() {
  const { bassLow } = tunes
  const bassLowSynth = new Tone.PolySynth(bassLow.synth)
  const bassLowTremolo = new Tone.Tremolo(bassLow.tremolo).start()
  const bassLowStereoWidener = new Tone.StereoWidener(bassLow.stereoWidener)
  const bassLowChannel = new Tone.Channel(bassLow.channel).toDestination()
  bassLowSynth.chain(bassLowTremolo, bassLowStereoWidener, bassLowChannel)

  const part = new Tone.Part((time, note) => {
    bassLowSynth.triggerAttackRelease(
      [note.noteName, note.noteName, note.noteName],
      note.duration,
      time,
      note.velocity
    )
  }, bassLow.sequence).start(0)

  part.loopEnd = bassLow.loop
  part.loop = true

  updateEffectsStoreItem('bassLowSynth', bassLowSynth)
  updateEffectsStoreItem('bassLowTremolo', bassLowTremolo)
  updateEffectsStoreItem('bassLowStereoWidener', bassLowStereoWidener)
  updateChannelsStoreItem('bassLowChannel', bassLowChannel)
}

// BASS MID

function initBassMid() {
  const { bassMid } = tunes
  const bassMidSynth = new Tone.FMSynth(bassMid.synth)
  const bassMidStereoWidener = new Tone.StereoWidener(bassMid.stereoWidener)
  const bassMidJCReverb = new Tone.JCReverb(bassMid.jcReverb)
  const bassMidChannel = new Tone.Channel(bassMid.channel).toDestination()
  bassMidSynth.chain(bassMidStereoWidener, bassMidJCReverb, bassMidChannel)

  const part = new Tone.Part((time, note) => {
    bassMidSynth.triggerAttackRelease(
      note.noteName,
      note.duration,
      time,
      note.velocity
    )
  }, bassMid.sequence).start(0)

  part.loopEnd = bassMid.loop
  part.loop = true

  updateEffectsStoreItem('bassMidSynth', bassMidSynth)
  updateEffectsStoreItem('bassMidStereoWidener', bassMidStereoWidener)
  updateEffectsStoreItem('bassMidJCReverb', bassMidJCReverb)
  updateChannelsStoreItem('bassMidChannel', bassMidChannel)
}

// BASS HIGH

function initBassHigh() {
  const { bassHigh } = tunes
  const bassHighSynth = new Tone.PolySynth(Tone.FMSynth, bassHigh.synth)
  const bassHighVibrato = new Tone.Vibrato(bassHigh.vibrato)
  const bassHighJCReverb = new Tone.JCReverb(bassHigh.jcReverb)
  const bassHighChannel = new Tone.Channel(bassHigh.channel).toDestination()
  bassHighSynth.chain(bassHighVibrato, bassHighJCReverb, bassHighChannel)

  const part = new Tone.Part((time, note) => {
    bassHighSynth.triggerAttackRelease(
      note.noteName,
      note.duration,
      time,
      note.velocity
    )
  }, bassHigh.sequence).start(0)

  part.loopEnd = bassHigh.loop
  part.loop = true

  updateEffectsStoreItem('bassHighSynth', bassHighSynth)
  updateEffectsStoreItem('bassHighVibrato', bassHighVibrato)
  updateEffectsStoreItem('bassHighJCReverb', bassHighJCReverb)
  updateChannelsStoreItem('bassHighChannel', bassHighChannel)
}

// HIGH VOICE

function initHighVoice() {
  const { highVoice } = tunes
  const highVoiceSynth = new Tone.AMSynth(highVoice.synth)
  const highVoiceAutoFilter = new Tone.AutoFilter(highVoice.autoFilter).start()
  const highVoicePingPongDelay = new Tone.PingPongDelay(highVoice.pingPongDelay)
  const highVoiceJCReverb = new Tone.JCReverb(highVoice.jcReverb)
  const highVoiceChannel = new Tone.Channel(highVoice.channel).toDestination()

  highVoiceSynth.chain(
    highVoiceAutoFilter,
    highVoicePingPongDelay,
    highVoiceJCReverb,
    highVoiceChannel
  )

  highVoice.sequence.node = new Tone.Part((time, note) => {
    highVoiceSynth.triggerAttackRelease(
      note.noteName,
      note.duration,
      time,
      note.velocity
    )
  }, highVoice.sequence.part).start(0)

  highVoice.sequence.node.loopEnd = highVoice.sequence.loop
  highVoice.sequence.node.loop = true

  updateEffectsStoreItem('highVoiceSynth', highVoiceSynth)
  updateEffectsStoreItem('highVoiceJCReverb', highVoiceJCReverb)
  updateEffectsStoreItem('highVoicePingPongDelay', highVoicePingPongDelay)
  updateChannelsStoreItem('highVoiceChannel', highVoiceChannel)
}

function updateEffectParam(name, type, paramGroup, param, value) {
  const node = getEffectsStoreItem(name)

  if (type == 'synth') {
    if (paramGroup != null) {
      node.set({
        [`${paramGroup}`]: {
          [`${param}`]: value
        }
      })
    } else {
      node.set({
        [`${param}`]: value
      })
    }
  } else {
    node[paramGroup][param] = value
  }
}

function toggleMuteChannel(name) {
  const node = getChannelsStoreItem(name)
  node.mute = !node.mute
}

// WEB AUDIO AND TONE STUFF

function initWebAudio() {
  Tone.start()
}

function initTransport() {
  const transport = Tone.getTransport()
  transport.bpm.value = 112
  transport.start()
}

function init() {
  initWebAudio()

  initDrumsStack()
  initBassLow()
  initBassMid()
  initBassHigh()
  initHighVoice()

  setTimeout(() => {
    initTransport()
  }, 1000)
}

export { init, updateDrumSequence, updateEffectParam, toggleMuteChannel }
