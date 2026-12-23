import * as Tone from 'tone'

import { tunes } from './tunes.js'
import { getScheduledPart } from './arrangement.js'
import { once, pingPong, mix, easeInOutSine } from './utilities.js'

import {
  getEffectsStoreItem,
  getChannelsStoreItem,
  updateDrumsBusStoreItem,
  updateEffectsStoreItem,
  updateChannelsStoreItem
} from './store.js'

let transport

// Такт, в котором нажали Q. Пока не нажали — null
let bassHighFadeStart = null

// Такт, в котором нажали W: с него ручка bassHigh едет сама
let bassHighEffectsStart = null

// Где рука оставила ручку bassHigh: { x, y, releasedAt }, x и y — 0–1.
// releasedAt — такт, в котором отпустили; пока держат — null
let bassHighHand = null

// Партии, закреплённые кнопкой: { drumsKick: 1 }. Остальные ведёт схема
const pinnedParts = {}

// PARTS

// На каждый вариант партии — свой Tone.Part. Играют все сразу, но каждая
// нота сначала спрашивает, очередь ли её варианта. Ничего не нужно
// перезаписывать на ходу, поэтому первая доля не теряется
function createParts(name, sequence, instrument) {
  sequence.parts.forEach((notes, index) => {
    const part = new Tone.Part((time, note) => {
      if (getCurrentPart(name, barAt(time)) !== index) return

      const { noteName, duration, velocity } = note
      instrument.triggerAttackRelease(noteName, duration, time, velocity)
    }, notes).start(0)

    part.loopEnd = sequence.loop
    part.loop = true
  })
}

// Закреплённая рукой партия главнее схемы
function getCurrentPart(name, bar) {
  if (name in pinnedParts) return pinnedParts[name]
  return getScheduledPart(name, bar)
}

function getCurrentPartNow(name) {
  return getCurrentPart(name, barAt(Tone.immediate()))
}

// Первое нажатие закрепляет партию, второе возвращает её схеме
function togglePinnedPart(name, index) {
  if (pinnedParts[name] === index) {
    delete pinnedParts[name]
  } else {
    pinnedParts[name] = index
  }
}

// MASTER

function initMaster() {
  const { master } = tunes
  const destination = Tone.getDestination()

  destination.volume.value = master.volume
  destination.chain(new Tone.Limiter(master.limiter))
}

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
  drumsKickSampler.chain(drumsKickChannel, drumsBusTremolo)

  createParts('drumsKick', drumsKick.sequence, drumsKickSampler)

  // SNARE

  const drumsSnareSampler = new Tone.Sampler(drumsSnare.sampler)
  const drumsSnareChannel = new Tone.Channel(drumsSnare.channel)
  drumsSnareSampler.chain(drumsSnareChannel, drumsBusTremolo)

  createParts('drumsSnare', drumsSnare.sequence, drumsSnareSampler)

  // HAT

  const drumsHatSampler = new Tone.Sampler(drumsHat.sampler)
  const drumsHatChannel = new Tone.Channel(drumsHat.channel)
  drumsHatSampler.chain(drumsHatChannel, drumsBusTremolo)

  createParts('drumsHat', drumsHat.sequence, drumsHatSampler)
}

// BASS LOW

function initBassLow() {
  const { bassLow } = tunes
  const bassLowSynth = new Tone.PolySynth(Tone.Synth, bassLow.synth)
  const bassLowDistortion = new Tone.Distortion(bassLow.distortion)
  const bassLowFilter = new Tone.Filter(bassLow.filter)
  const bassLowTremolo = new Tone.Tremolo(bassLow.tremolo).start()
  const bassLowStereoWidener = new Tone.StereoWidener(bassLow.stereoWidener)
  const bassLowChannel = new Tone.Channel({
    ...bassLow.channel,
    volume: bassLow.fade.from
  }).toDestination()

  bassLowSynth.chain(
    bassLowDistortion,
    bassLowFilter,
    bassLowTremolo,
    bassLowStereoWidener,
    bassLowChannel
  )

  updateEffectsStoreItem('bassLowSynth', bassLowSynth)
  updateEffectsStoreItem('bassLowTremolo', bassLowTremolo)
  updateEffectsStoreItem('bassLowStereoWidener', bassLowStereoWidener)
  updateChannelsStoreItem('bassLowChannel', bassLowChannel)

  createParts('bassLow', bassLow.sequence, bassLowSynth)
}

// BASS MID

function initBassMid() {
  const { bassMid } = tunes
  const bassMidSynth = new Tone.FMSynth(bassMid.synth)
  const bassMidStereoWidener = new Tone.StereoWidener(bassMid.stereoWidener)
  const bassMidJCReverb = new Tone.JCReverb(bassMid.jcReverb)
  const bassMidChannel = new Tone.Channel(bassMid.channel).toDestination()
  bassMidSynth.chain(bassMidStereoWidener, bassMidJCReverb, bassMidChannel)

  createParts('bassMid', bassMid.sequence, bassMidSynth)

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
  const bassHighChannel = new Tone.Channel({
    ...bassHigh.channel,
    volume: bassHigh.fade.from
  }).toDestination()
  bassHighSynth.chain(bassHighVibrato, bassHighJCReverb, bassHighChannel)

  createParts('bassHigh', bassHigh.sequence, bassHighSynth)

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

  createParts('highVoice', highVoice.sequence, highVoiceSynth)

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

// Плавно ведёт параметр к значению за одну шестнадцатую — до следующего тика
function updateChannelParam(name, param, value, time) {
  const node = getChannelsStoreItem(name)

  // Tone выключает канал через громкость, поэтому выключенный не трогаем
  if (node.mute) return

  node[param].rampTo(value, '16n', time)
}

// То же для wet эффекта: ручка руками ставит значение сразу,
// автоматизация ведёт плавно от тика к тику
function rampEffectWet(name, value, time) {
  const node = getEffectsStoreItem(name)
  node.wet.rampTo(value, '16n', time)
}

function toggleMuteChannel(name) {
  const node = getChannelsStoreItem(name)
  node.mute = !node.mute
}

// WEB AUDIO AND TONE STUFF

function initWebAudio() {
  Tone.start()
  transport = Tone.getTransport()
}

// Такт в момент time, дробное число: 2.5 — середина третьего такта
function barAt(time) {
  return Math.round(transport.getTicksAtTime(time)) / (transport.PPQ * 4)
}

function initTransport() {
  transport.bpm.value = 112
  transport.scheduleRepeat(nextMeasure, '16n')
  transport.start()
}

function initKeyboard() {
  document.addEventListener('keydown', handleKeydown)
}

function handleKeydown(e) {
  // Клавишу держат — браузер повторяет событие, это не новое нажатие
  if (e.repeat) return

  // code — место клавиши, он не зависит от раскладки
  switch (e.code) {
    case 'KeyQ':
      bassHighFadeStart = barAt(Tone.now())
      break

    case 'KeyW':
      bassHighEffectsStart = barAt(Tone.now())
      break
  }
}

// AUTOMATION

function updateFades(bar, time) {
  const { bassLow, bassHigh } = tunes

  // Где мы на пути: 0 — в начале, 1 — в конце
  const bassLowProgress = once(bar, bassLow.fade.length)

  const bassHighProgress =
    bassHighFadeStart === null
      ? 0
      : once(bar - bassHighFadeStart, bassHigh.fade.length)

  updateChannelParam(
    'bassLowChannel',
    'volume',
    mix(
      bassLow.fade.from,
      bassLow.channel.volume,
      bassLow.fade.easing(bassLowProgress)
    ),
    time
  )

  updateChannelParam(
    'bassHighChannel',
    'volume',
    mix(
      bassHigh.fade.from,
      bassHigh.channel.volume,
      bassHigh.fade.easing(bassHighProgress)
    ),
    time
  )
}

// Где была бы ручка без руки
function getBassHighEffectsCurve(bar) {
  // once(…, 4) доезжал и стоял, pingPong(…, 8) ездит 4 такта туда
  // и 4 обратно: изинг стал LFO
  const progress = pingPong(bar - bassHighEffectsStart, 8)

  return {
    x: progress,
    y: easeInOutSine(progress)
  }
}

// Где ручка эффектов bassHigh в этот такт, 0–1. null — сама не едет.
// Одну и ту же функцию спрашивают и звук, и экран
function getBassHighEffects(bar) {
  if (bassHighEffectsStart === null) return null

  const curve = getBassHighEffectsCurve(bar)
  const hand = bassHighHand

  // Руки не было
  if (hand === null) return curve

  // Держат: рука главнее
  if (hand.releasedAt === null) return hand

  // Отпустили: за 2 такта плавно переходим от руки к кривой.
  // Кривая всё это время едет дальше, и мы догоняем её на ходу
  const progress = easeInOutSine(once(bar - hand.releasedAt, 2))

  return {
    x: mix(hand.x, curve.x, progress),
    y: mix(hand.y, curve.y, progress)
  }
}

function holdBassHighEffects() {
  const position = getBassHighEffectsNow()
  if (position) moveBassHighEffects(position.x, position.y)
}

function moveBassHighEffects(x, y) {
  bassHighHand = { x, y, releasedAt: null }
}

function releaseBassHighEffects() {
  if (bassHighHand) bassHighHand.releasedAt = barAt(Tone.immediate())
}

// Звук: спрашивает на каждой шестнадцатой
function updateEffects(bar, time) {
  const position = getBassHighEffects(bar)

  if (position) {
    rampEffectWet('bassHighVibrato', position.x, time)
    rampEffectWet('bassHighJCReverb', position.y, time)
  }
}

// Экран: спрашивает на каждом кадре. Tone планирует звук чуть заранее,
// поэтому берём immediate — то, что слышно прямо сейчас
function getBassHighEffectsNow() {
  return getBassHighEffects(barAt(Tone.immediate()))
}

function nextMeasure(time) {
  const bar = barAt(time)

  updateFades(bar, time)
  updateEffects(bar, time)
}

function init() {
  initWebAudio()

  initMaster()
  initDrumsStack()
  initBassLow()
  initBassMid()
  initBassHigh()
  initHighVoice()

  initKeyboard()

  setTimeout(() => {
    initTransport()
  }, 1000)
}

export {
  init,
  getCurrentPartNow,
  togglePinnedPart,
  updateEffectParam,
  toggleMuteChannel,
  getBassHighEffectsNow,
  holdBassHighEffects,
  moveBassHighEffects,
  releaseBassHighEffects
}
