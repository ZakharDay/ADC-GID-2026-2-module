import { getFormTransition } from './arrangement.js'
import { pingPong, mix, easeInCirc, easeInOutSine } from './utilities.js'

// Как едут ручки эффектов. У каждой две оси, x и y, а у оси — эффект,
// чей wet она ведёт, и кривая: такт → значение от 0 до 1.
//
// Кривая собирается из знакомых деталей:
// pingPong — как идёт время, изинг — характер, mix — откуда и куда

// Одна дуга на всю форму (32 такта): 0 в такте 4, вершина в такте 20,
// посередине пика. После перехода по форме ручка не прыгает, а плавно
// переезжает на новое место дуги
function formArc(bar) {
  const { from, to, progress } = getFormTransition(bar)
  const getArc = (formBar) => easeInOutSine(pingPong(formBar - 4, 32))

  return mix(getArc(from), getArc(to), easeInOutSine(progress))
}

const automation = {
  // Качание то почти пропадает, то возвращается; к пику бас грязнее
  bassLow: {
    x: {
      effect: 'bassLowTremolo',
      curve: (bar) => mix(0.1, 1, easeInOutSine(pingPong(bar, 8)))
    },
    y: {
      effect: 'bassLowDistortion',
      curve: (bar) => mix(0.2, 0.8, formArc(bar))
    }
  },

  // Чем шире стерео, тем звук дальше и тише. Круг в 12 тактов не совпадает
  // с формой, поэтому каждый раз выходит чуть иначе
  bassMid: {
    x: {
      effect: 'bassMidStereoWidener',
      curve: (bar) => mix(0.4, 1, easeInOutSine(pingPong(bar, 12)))
    },
    y: {
      effect: 'bassMidJCReverb',
      curve: (bar) => mix(0.1, 0.6, formArc(bar))
    }
  },

  // То же движение, что запускала клавиша W
  bassHigh: {
    x: {
      effect: 'bassHighVibrato',
      curve: (bar) => pingPong(bar, 8)
    },
    y: {
      effect: 'bassHighJCReverb',
      curve: (bar) => easeInOutSine(pingPong(bar, 8))
    }
  },

  // Издалека подходит ближе к пику и уходит обратно. Задержка
  // разрастается к началу вступления и к началу пика
  highVoice: {
    x: {
      effect: 'highVoiceJCReverb',
      curve: (bar) => mix(0.8, 0.2, formArc(bar))
    },
    y: {
      effect: 'highVoicePingPongDelay',
      curve: (bar) => mix(0.1, 0.6, easeInCirc(pingPong(bar + 8, 16)))
    }
  }
}

// Где была бы ручка в этот такт, если её не трогать
function getScheduledPosition(name, bar) {
  const { x, y } = automation[name]
  return { x: x.curve(bar), y: y.curve(bar) }
}

export { automation, getScheduledPosition }
