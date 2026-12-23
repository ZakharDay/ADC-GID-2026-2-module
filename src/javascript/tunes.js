import { linear, easeInCirc, easeOutCirc } from './utilities.js'

const mute = false

// Общий выход: громкость всего микса (дБ) и потолок, выше которого
// лимитер не пускает
const master = {
  volume: 13,
  limiter: -1
}

const drumsBus = {
  tremolo: {
    wet: 0.5,
    frequency: 100,
    type: 'square',
    depth: 0.9,
    spread: 100
  },
  jcReverb: {
    wet: 0.1,
    roomSize: 0.05
  },
  channel: {
    volume: 0,
    pan: 0,
    mute: mute,
    solo: false
  }
}

const drumsKick = {
  name: 'drumsKick',
  sampler: {
    urls: {
      C2: 'BT7A0D0.WAV',
      D2: 'BT7A0D3.WAV',
      E2: 'BT7A0D7.WAV',
      F2: 'BT7A0DA.WAV',
      G2: 'BT7AAD0.WAV',
      A2: 'BT7AADA.WAV'
    },
    baseUrl: 'samples/'
    //
    //
    //
    // TODO
    // Добавить загрузку семлов
    //
    // onload: () => {
    //   sampler.triggerAttackRelease(["C1", "E1", "G1", "B1"], 0.5);
    // }
    //
    //
    //
  },
  channel: {
    volume: -24,
    pan: 0,
    mute: mute,
    solo: false
  },
  sequence: {
    parts: [
      [
        { time: '0:0:0', noteName: 'C2', duration: '4n', velocity: 1 },
        { time: '0:1:0', noteName: 'C2', duration: '4n', velocity: 1 },
        { time: '0:2:0', noteName: 'C2', duration: '4n', velocity: 1 },
        { time: '0:3:0', noteName: 'C2', duration: '4n', velocity: 1 }
      ],
      // Пик: лишний удар в конце такта
      [
        { time: '0:0:0', noteName: 'C2', duration: '4n', velocity: 1 },
        { time: '0:1:0', noteName: 'C2', duration: '4n', velocity: 1 },
        { time: '0:2:0', noteName: 'C2', duration: '4n', velocity: 1 },
        { time: '0:3:0', noteName: 'C2', duration: '4n', velocity: 1 },
        { time: '0:3:2', noteName: 'C2', duration: '4n', velocity: 1 }
      ]
    ],
    loop: '1m'
  }
}

const drumsSnare = {
  name: 'drumsSnare',
  sampler: {
    urls: {
      C2: 'ST0T3S3.WAV',
      D2: 'ST0T3S7.WAV',
      E2: 'ST0T0SA.WAV'
    },
    baseUrl: 'samples/',
    node: null
  },
  channel: {
    volume: -24,
    pan: 0,
    mute: mute,
    solo: false,
    node: null
  },
  sequence: {
    parts: [
      [
        { time: '0:1:0', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '0:3:0', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '0:3:3', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '1:1:0', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '1:3:0', noteName: 'D2', duration: '2n', velocity: 1 }
      ]
    ],
    loop: '2m',
    node: null
  }
}

const drumsHat = {
  name: 'drumsHat',
  sampler: {
    urls: {
      C2: 'HHCD0.WAV',
      D2: 'HHCD2.WAV',
      E2: 'HHCD4.WAV',
      F2: 'HHCD6.WAV',
      G2: 'HHCD8.WAV',
      A2: 'HHCDA.WAV'
    },
    baseUrl: 'samples/',
    node: null
  },
  channel: {
    volume: -34,
    pan: 0,
    mute: mute,
    solo: false,
    node: null
  },
  sequence: {
    parts: [
      [
        { time: '0:0:0', noteName: 'D2', duration: '4n', velocity: 1 },
        { time: '0:0:1', noteName: 'D2', duration: '4n', velocity: 1 },
        { time: '0:0:2', noteName: 'D2', duration: '4n', velocity: 1 },
        { time: '0:0:3', noteName: 'D2', duration: '4n', velocity: 1 },
        { time: '0:1:0', noteName: 'D2', duration: '4n', velocity: 1 },
        { time: '0:1:1', noteName: 'D2', duration: '4n', velocity: 1 },
        { time: '0:1:2', noteName: 'D2', duration: '4n', velocity: 1 },
        { time: '0:1:3', noteName: 'D2', duration: '4n', velocity: 1 },
        { time: '0:2:0', noteName: 'D2', duration: '4n', velocity: 1 },
        { time: '0:2:1', noteName: 'D2', duration: '4n', velocity: 1 },
        { time: '0:2:2', noteName: 'D2', duration: '4n', velocity: 1 },
        { time: '0:2:3', noteName: 'D2', duration: '4n', velocity: 1 },
        { time: '0:3:0', noteName: 'D2', duration: '4n', velocity: 1 },
        { time: '0:3:1', noteName: 'D2', duration: '4n', velocity: 1 },
        { time: '0:3:2', noteName: 'D2', duration: '4n', velocity: 1 },
        { time: '0:3:3', noteName: 'D2', duration: '4n', velocity: 1 }
      ],
      // Пик: только слабые доли, звук длиннее
      [
        { time: '0:0:2', noteName: 'A2', duration: '4n', velocity: 1 },
        { time: '0:1:2', noteName: 'A2', duration: '4n', velocity: 1 },
        { time: '0:2:2', noteName: 'A2', duration: '4n', velocity: 1 },
        { time: '0:3:2', noteName: 'A2', duration: '4n', velocity: 1 }
      ]
    ],
    loop: '1m',
    node: null
  }
}

const bassLow = {
  synth: {
    volume: -2,
    detune: 0.3,
    portamento: 0.05,
    envelope: {
      attack: 0.02,
      attackCurve: 'exponential',
      decay: 0.3,
      decayCurve: 'exponential',
      sustain: 0.8,
      release: 0.3,
      releaseCurve: 'exponential'
    },
    oscillator: {
      type: 'sawtooth',
      modulationType: 'sine',
      phase: 0,
      harmonicity: 0.5
    }
  },
  // Грязь: половина звука идёт через перегруз
  distortion: {
    wet: 0.5,
    distortion: 0.6
  },
  // Срезает верх, чтобы перегруз рычал, а не трещал
  filter: {
    type: 'lowpass',
    frequency: 900,
    rolloff: -12
  },
  // Плавная волна, а не square: прямоугольная рубит звук и щёлкает
  tremolo: {
    wet: 1,
    frequency: 7.5,
    type: 'sine',
    depth: 0.4,
    spread: 0
  },
  stereoWidener: {
    wet: 0.8,
    width: 0.5
  },
  channel: {
    volume: -18,
    pan: 0,
    mute: mute,
    solo: false
  },
  // Откуда (дБ), за сколько тактов и с каким характером громкость
  // приходит к channel.volume
  fade: {
    from: -40,
    length: 16,
    easing: linear
  },
  sequence: {
    parts: [
      // Тема: две ноты на такт
      [
        { time: '0:0:0', noteName: 'C2', duration: '2n', velocity: 1 },
        { time: '0:2:0', noteName: 'F2', duration: '2n', velocity: 1 },
        { time: '1:0:0', noteName: 'C2', duration: '2n', velocity: 1 },
        { time: '1:2:0', noteName: 'F2', duration: '2n', velocity: 1 },
        { time: '2:0:0', noteName: 'C2', duration: '2n', velocity: 1 },
        { time: '2:2:0', noteName: 'F2', duration: '2n', velocity: 1 },
        { time: '3:0:0', noteName: 'C2', duration: '2n', velocity: 1 },
        { time: '3:2:0', noteName: 'F2', duration: '2n', velocity: 1 }
      ],
      // Пик: вдвое чаще, идёт за аккордами Am, F, C, G
      [
        { time: '0:0:0', noteName: 'A1', duration: '8n.', velocity: 1 },
        { time: '0:1:0', noteName: 'A1', duration: '8n.', velocity: 0.8 },
        { time: '0:2:0', noteName: 'A1', duration: '8n.', velocity: 0.8 },
        { time: '0:3:0', noteName: 'E2', duration: '8n.', velocity: 1 },
        { time: '1:0:0', noteName: 'F2', duration: '8n.', velocity: 1 },
        { time: '1:1:0', noteName: 'F2', duration: '8n.', velocity: 0.8 },
        { time: '1:2:0', noteName: 'F2', duration: '8n.', velocity: 0.8 },
        { time: '1:3:0', noteName: 'C2', duration: '8n.', velocity: 1 },
        { time: '2:0:0', noteName: 'C2', duration: '8n.', velocity: 1 },
        { time: '2:1:0', noteName: 'C2', duration: '8n.', velocity: 0.8 },
        { time: '2:2:0', noteName: 'C2', duration: '8n.', velocity: 0.8 },
        { time: '2:3:0', noteName: 'G2', duration: '8n.', velocity: 1 },
        { time: '3:0:0', noteName: 'G2', duration: '8n.', velocity: 1 },
        { time: '3:1:0', noteName: 'G2', duration: '8n.', velocity: 0.8 },
        { time: '3:2:0', noteName: 'G2', duration: '8n.', velocity: 0.8 },
        { time: '3:3:0', noteName: 'D2', duration: '8n.', velocity: 1 }
      ]
    ],
    loop: '4m'
  }
}

const bassMid = {
  synth: {
    volume: 1,
    detune: 0,
    portamento: 0.01,
    harmonicity: 0.5,
    modulationIndex: 4,
    modulation: {
      type: 'square',
      modulationType: 'triangle',
      phase: 0,
      harmonicity: 0
    },
    modulationEnvelope: {
      attack: 0.5,
      attackCurve: 'exponential',
      decay: 0.8,
      decayCurve: 'exponential',
      sustain: 0.3,
      release: 0.1,
      releaseCurve: 'exponential'
    },
    oscillator: {
      type: 'triangle',
      modulationType: 'sawtooth',
      phase: 0,
      harmonicity: 0
    },
    envelope: {
      attack: 0.1,
      attackCurve: 'exponential',
      decay: 0.9,
      decayCurve: 'exponential',
      sustain: 0.9,
      release: 0.7,
      releaseCurve: 'exponential'
    }
  },
  stereoWidener: {
    wet: 0.8,
    width: 0.9
  },
  jcReverb: {
    wet: 0.4,
    roomSize: 0.1
  },
  channel: {
    volume: -13,
    pan: 0,
    mute: mute,
    solo: false
  },
  sequence: {
    parts: [
      // Тема: одна долгая нота на такт
      [
        { time: '0:0:0', noteName: 'E3', duration: '2n.', velocity: 0.8 },
        { time: '1:0:0', noteName: 'A3', duration: '2n.', velocity: 0.7 },
        { time: '2:0:0', noteName: 'G3', duration: '2n.', velocity: 0.8 },
        { time: '3:0:0', noteName: 'E3', duration: '2n.', velocity: 0.7 }
      ],
      // Пик: отвечает на слабые доли
      [
        { time: '0:0:2', noteName: 'E3', duration: '4n', velocity: 0.8 },
        { time: '0:2:2', noteName: 'A3', duration: '4n', velocity: 0.8 },
        { time: '1:0:2', noteName: 'F3', duration: '4n', velocity: 0.8 },
        { time: '1:2:2', noteName: 'A3', duration: '4n', velocity: 0.8 },
        { time: '2:0:2', noteName: 'E3', duration: '4n', velocity: 0.8 },
        { time: '2:2:2', noteName: 'G3', duration: '4n', velocity: 0.8 },
        { time: '3:0:2', noteName: 'D3', duration: '4n', velocity: 0.8 },
        { time: '3:2:2', noteName: 'G3', duration: '4n', velocity: 0.8 }
      ]
    ],
    loop: '4m'
  }
}

const bassHigh = {
  synth: {
    volume: 1,
    detune: 0,
    portamento: 0.01,
    harmonicity: 0.5,
    modulationIndex: 4,
    modulation: {
      type: 'triangle',
      modulationType: 'square',
      phase: 100,
      harmonicity: 100
    },
    modulationEnvelope: {
      attack: 0.9,
      attackCurve: 'linear',
      decay: 0.4,
      decayCurve: 'linear',
      sustain: 0.2,
      release: 0.01,
      releaseCurve: 'linear'
    },
    oscillator: {
      type: 'triangle',
      modulationType: 'sawtooth',
      phase: 0,
      harmonicity: 0
    },
    envelope: {
      attack: 0.9,
      attackCurve: 'linear',
      decay: 0.4,
      decayCurve: 'linear',
      sustain: 0.1,
      release: 0.4,
      releaseCurve: 'linear'
    }
  },
  vibrato: {
    wet: 0.6,
    maxDelay: 0.005,
    frequency: 5,
    depth: 0.1,
    type: 'sine'
  },
  jcReverb: {
    wet: 0.4,
    roomSize: 0.1
  },
  channel: {
    volume: -24,
    pan: 0,
    mute: mute,
    solo: false
  },
  fade: {
    from: -60,
    length: 4,
    // Сравнить на слух: linear, easeInCirc, easeOutCirc
    easing: easeOutCirc
  },
  sequence: {
    parts: [
      [
        {
          time: '0:0:0',
          noteName: ['C4', 'E4', 'A4'],
          duration: '1m',
          velocity: 1
        },
        {
          time: '1:0:0',
          noteName: ['C4', 'E4', 'A4'],
          duration: '1m',
          velocity: 1
        },
        {
          time: '2:0:0',
          noteName: ['C4', 'E4', 'A4'],
          duration: '1m',
          velocity: 1
        },
        {
          time: '3:0:0',
          noteName: ['C4', 'E4', 'A4'],
          duration: '1m',
          velocity: 1
        }
      ],
      // Пик: аккорды меняются каждый такт — Am, F, C, G
      [
        {
          time: '0:0:0',
          noteName: ['C4', 'E4', 'A4'],
          duration: '1m',
          velocity: 1
        },
        {
          time: '1:0:0',
          noteName: ['C4', 'F4', 'A4'],
          duration: '1m',
          velocity: 1
        },
        {
          time: '2:0:0',
          noteName: ['C4', 'E4', 'G4'],
          duration: '1m',
          velocity: 1
        },
        {
          time: '3:0:0',
          noteName: ['B3', 'D4', 'G4'],
          duration: '1m',
          velocity: 1
        }
      ]
    ],
    loop: '4m'
  }
}

const highVoice = {
  synth: {
    volume: 0.8,
    detune: 4,
    portamento: 0.01,
    harmonicity: 0,
    modulation: {
      type: 'triangle',
      phase: 0,
      harmonicity: 0
    },
    modulationEnvelope: {
      attack: 0.01,
      attackCurve: 'exponential',
      decay: 0.9,
      decayCurve: 'exponential',
      sustain: 0.8,
      release: 0.01,
      releaseCurve: 'exponential'
    },
    oscillator: {
      type: 'sawtooth',
      modulationType: 'sine',
      phase: 0,
      harmonicity: 0
    },
    envelope: {
      attack: 0.01,
      attackCurve: 'exponential',
      decay: 0.9,
      decayCurve: 'exponential',
      sustain: 0.1,
      release: 0.9,
      releaseCurve: 'exponential'
    }
  },
  autoFilter: {
    wet: 1,
    frequency: '1m',
    type: 'sine',
    depth: 0.8,
    baseFrequency: 200,
    octaves: 3.0,
    filter: {
      type: 'lowpass',
      rolloff: -12
    }
  },
  pingPongDelay: {
    wet: 0.2,
    delayTime: 0.25,
    maxDelayTime: 1
  },
  jcReverb: {
    wet: 0.4,
    roomSize: 0.1
  },
  channel: {
    volume: -4,
    pan: 0,
    mute: mute,
    solo: false
  },
  sequence: {
    parts: [
      // Тема: редкие капли, остальное доигрывает задержка
      [
        { time: '0:2:0', noteName: 'E5', duration: '4n', velocity: 0.7 },
        { time: '1:2:0', noteName: 'A5', duration: '4n', velocity: 0.6 },
        { time: '3:0:0', noteName: 'G5', duration: '4n', velocity: 0.7 },
        { time: '3:2:0', noteName: 'E5', duration: '4n', velocity: 0.5 }
      ],
      // Пик: мелодия по нотам аккордов
      [
        { time: '0:0:0', noteName: 'E5', duration: '8n', velocity: 0.8 },
        { time: '0:1:2', noteName: 'A5', duration: '8n', velocity: 0.6 },
        { time: '0:3:0', noteName: 'C6', duration: '8n', velocity: 0.7 },
        { time: '1:0:0', noteName: 'C6', duration: '8n', velocity: 0.8 },
        { time: '1:1:2', noteName: 'A5', duration: '8n', velocity: 0.6 },
        { time: '1:3:0', noteName: 'F5', duration: '8n', velocity: 0.7 },
        { time: '2:0:0', noteName: 'G5', duration: '8n', velocity: 0.8 },
        { time: '2:1:2', noteName: 'E5', duration: '8n', velocity: 0.6 },
        { time: '2:3:0', noteName: 'G5', duration: '8n', velocity: 0.7 },
        { time: '3:0:0', noteName: 'D5', duration: '8n', velocity: 0.8 },
        { time: '3:1:2', noteName: 'G5', duration: '8n', velocity: 0.6 },
        { time: '3:3:0', noteName: 'B5', duration: '8n', velocity: 0.7 }
      ]
    ],
    loop: '4m'
  }
}

const tunes = {
  master,
  drumsBus,
  drumsKick,
  drumsSnare,
  drumsHat,
  bassLow,
  bassMid,
  bassHigh,
  highVoice
}

export { tunes }
