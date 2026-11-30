import * as Tone from 'tone'
import { updateDrumsBusStoreItem, updateDrumsStoreItem } from './store.js'

const mute = false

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
      // [0] Оригинальный
      [
        { time: '0:0:0', noteName: 'C2', duration: '2n', velocity: 1 },
        { time: '0:1:2', noteName: 'C2', duration: '8n', velocity: 1 },
        { time: '0:2:0', noteName: 'C2', duration: '8n', velocity: 1 },
        { time: '1:0:0', noteName: 'C2', duration: '2n', velocity: 1 },
        { time: '1:2:2', noteName: 'C2', duration: '2n', velocity: 1 }
      ],
      // [1] Вариант: Плотный «four-on-the-floor» с двойными ударами для кача
      [
        { time: '0:0:0', noteName: 'C2', duration: '8n', velocity: 1 },
        { time: '0:1:0', noteName: 'C2', duration: '8n', velocity: 0.9 },
        { time: '0:2:0', noteName: 'C2', duration: '8n', velocity: 1 },
        { time: '0:3:0', noteName: 'C2', duration: '8n', velocity: 0.8 },
        { time: '0:3:2', noteName: 'C2', duration: '16n', velocity: 0.6 }, // быстрый подбивочный удар
        { time: '1:0:0', noteName: 'C2', duration: '8n', velocity: 1 },
        { time: '1:1:0', noteName: 'C2', duration: '8n', velocity: 0.9 },
        { time: '1:2:0', noteName: 'C2', duration: '8n', velocity: 1 },
        { time: '1:2:3', noteName: 'C2', duration: '16n', velocity: 0.7 }, // синкопа перед последней долей
        { time: '1:3:0', noteName: 'C2', duration: '8n', velocity: 0.9 }
      ],
      // [2] Вариант: Ломаный синкопированный хип-хоп / гэридж грув
      [
        { time: '0:0:0', noteName: 'C2', duration: '8n', velocity: 1 },
        { time: '0:0:3', noteName: 'C2', duration: '16n', velocity: 0.6 }, // легкий «призрачный» удар
        { time: '0:2:1', noteName: 'C2', duration: '8n', velocity: 0.95 }, // смещение с сильной доли
        { time: '1:0:0', noteName: 'C2', duration: '8n', velocity: 1 },
        { time: '1:1:2', noteName: 'C2', duration: '8n', velocity: 0.85 },
        { time: '1:2:2', noteName: 'C2', duration: '8n', velocity: 0.9 }
      ],
      // [3] Вариант: Дрилл / Трэп сбивка с акцентом на вторую половину квадрата
      [
        { time: '0:0:0', noteName: 'C2', duration: '8n', velocity: 1 },
        { time: '0:2:2', noteName: 'C2', duration: '8n', velocity: 0.9 },
        { time: '1:0:0', noteName: 'C2', duration: '8n', velocity: 1 },
        { time: '1:1:3', noteName: 'C2', duration: '16n', velocity: 0.7 },
        { time: '1:2:0', noteName: 'C2', duration: '8n', velocity: 0.95 },
        { time: '1:3:1', noteName: 'C2', duration: '16n', velocity: 0.8 }
      ]
    ],
    loop: '2m'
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
      // [0] Оригинальный
      [
        { time: '0:1:0', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '0:3:0', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '0:3:3', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '1:1:0', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '1:3:0', noteName: 'D2', duration: '2n', velocity: 1 }
      ],
      // [1] Вариант: Классический бэкбит с тихими Ghost Notes (призрачными нотами)
      [
        { time: '0:1:0', noteName: 'D2', duration: '8n', velocity: 1 }, // Основной сильный удар
        { time: '0:2:2', noteName: 'D2', duration: '16n', velocity: 0.3 }, // Ghost note для текстуры
        { time: '0:3:0', noteName: 'D2', duration: '8n', velocity: 1 },
        { time: '0:3:3', noteName: 'D2', duration: '16n', velocity: 0.4 }, // Ghost note
        { time: '1:1:0', noteName: 'D2', duration: '8n', velocity: 1 },
        { time: '1:2:1', noteName: 'D2', duration: '16n', velocity: 0.3 },
        { time: '1:3:0', noteName: 'D2', duration: '8n', velocity: 1 },
        { time: '1:3:2', noteName: 'D2', duration: '16n', velocity: 0.5 } // Заполнение в конце
      ],
      // [2] Вариант: Нелинейный сдвоенный снейр (Reggaeton / UK Garage вайб)
      [
        { time: '0:1:0', noteName: 'D2', duration: '8n', velocity: 1 },
        { time: '0:2:3', noteName: 'D2', duration: '8n', velocity: 0.9 }, // Синкопированный снейр
        { time: '0:3:2', noteName: 'D2', duration: '8n', velocity: 0.7 },
        { time: '1:1:0', noteName: 'D2', duration: '8n', velocity: 1 },
        { time: '1:2:3', noteName: 'D2', duration: '8n', velocity: 0.95 },
        { time: '1:3:3', noteName: 'D2', duration: '16n', velocity: 0.6 }
      ],
      // [3] Вариант: Сбивка в конце фразы (Милитари/Драм-н-бейс элемент)
      [
        { time: '0:1:0', noteName: 'D2', duration: '8n', velocity: 1 },
        { time: '0:3:0', noteName: 'D2', duration: '8n', velocity: 1 },
        { time: '1:1:0', noteName: 'D2', duration: '8n', velocity: 1 },
        // Быстрая пробежка 16-ми нотами на последней доле:
        { time: '1:3:0', noteName: 'D2', duration: '16n', velocity: 0.9 },
        { time: '1:3:1', noteName: 'D2', duration: '16n', velocity: 0.7 },
        { time: '1:3:2', noteName: 'D2', duration: '16n', velocity: 0.8 },
        { time: '1:3:3', noteName: 'D2', duration: '16n', velocity: 1 }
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
      // [0] Оригинальный (Прямые 8-е ноты)
      [
        { time: '0:0:0', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '0:0:2', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '0:1:0', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '0:1:2', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '0:2:0', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '0:2:2', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '0:3:0', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '0:3:2', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '1:0:0', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '1:0:2', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '1:1:0', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '1:1:2', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '1:2:0', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '1:2:2', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '1:3:0', noteName: 'D2', duration: '2n', velocity: 1 },
        { time: '1:3:2', noteName: 'D2', duration: '2n', velocity: 1 }
      ],
      // [1] Вариант: Грувовый хэт с динамическими волнами (акцент на сильную долю, слабая тише)
      [
        { time: '0:0:0', noteName: 'D2', duration: '8n', velocity: 1 },
        { time: '0:0:2', noteName: 'D2', duration: '8n', velocity: 0.4 },
        { time: '0:1:0', noteName: 'D2', duration: '8n', velocity: 0.8 },
        { time: '0:1:2', noteName: 'D2', duration: '8n', velocity: 0.5 },
        { time: '0:2:0', noteName: 'D2', duration: '8n', velocity: 0.95 },
        { time: '0:2:2', noteName: 'D2', duration: '8n', velocity: 0.4 },
        { time: '0:3:0', noteName: 'D2', duration: '8n', velocity: 0.85 },
        { time: '0:3:2', noteName: 'D2', duration: '8n', velocity: 0.6 },
        { time: '1:0:0', noteName: 'D2', duration: '8n', velocity: 1 },
        { time: '1:0:2', noteName: 'D2', duration: '8n', velocity: 0.4 },
        { time: '1:1:0', noteName: 'D2', duration: '8n', velocity: 0.8 },
        { time: '1:1:2', noteName: 'D2', duration: '8n', velocity: 0.5 },
        { time: '1:2:0', noteName: 'D2', duration: '8n', velocity: 0.95 },
        { time: '1:2:2', noteName: 'D2', duration: '8n', velocity: 0.4 },
        { time: '1:3:0', noteName: 'D2', duration: '8n', velocity: 0.85 },
        { time: '1:3:2', noteName: 'D2', duration: '8n', velocity: 0.6 }
      ],
      // [2] Вариант: Трэп-роллы (Быстрые перебежки 16-ми и триолями)
      [
        { time: '0:0:0', noteName: 'D2', duration: '8n', velocity: 1 },
        { time: '0:0:2', noteName: 'D2', duration: '8n', velocity: 0.6 },
        // Перебежка 16-ми:
        { time: '0:1:0', noteName: 'D2', duration: '16n', velocity: 0.9 },
        { time: '0:1:1', noteName: 'D2', duration: '16n', velocity: 0.7 },
        { time: '0:1:2', noteName: 'D2', duration: '16n', velocity: 0.8 },
        { time: '0:1:3', noteName: 'D2', duration: '16n', velocity: 0.6 },

        { time: '0:2:0', noteName: 'D2', duration: '8n', velocity: 0.95 },
        { time: '0:2:2', noteName: 'D2', duration: '8n', velocity: 0.6 },
        { time: '0:3:0', noteName: 'D2', duration: '8n', velocity: 0.9 },
        { time: '0:3:2', noteName: 'D2', duration: '8n', velocity: 0.7 },

        { time: '1:0:0', noteName: 'D2', duration: '8n', velocity: 1 },
        { time: '1:0:2', noteName: 'D2', duration: '8n', velocity: 0.5 },
        { time: '1:1:0', noteName: 'D2', duration: '8n', velocity: 0.9 },
        { time: '1:1:2', noteName: 'D2', duration: '8n', velocity: 0.6 },
        { time: '1:2:0', noteName: 'D2', duration: '8n', velocity: 0.95 },

        // Финальный ролл в конце такта:
        { time: '1:3:0', noteName: 'D2', duration: '16n', velocity: 0.9 },
        { time: '1:3:1', noteName: 'D2', duration: '16n', velocity: 0.8 },
        { time: '1:3:2', noteName: 'D2', duration: '16n', velocity: 0.7 },
        { time: '1:3:3', noteName: 'D2', duration: '16n', velocity: 0.5 }
      ],
      // [3] Вариант: Офф-бит (Off-beat) / Синкопированный «пляшущий» хэт
      [
        { time: '0:0:2', noteName: 'D2', duration: '8n', velocity: 0.9 }, // Только на слабые доли
        { time: '0:1:2', noteName: 'D2', duration: '8n', velocity: 1 },
        { time: '0:2:2', noteName: 'D2', duration: '8n', velocity: 0.9 },
        { time: '0:3:1', noteName: 'D2', duration: '16n', velocity: 0.6 },
        { time: '0:3:2', noteName: 'D2', duration: '8n', velocity: 1 },

        { time: '1:0:2', noteName: 'D2', duration: '8n', velocity: 0.9 },
        { time: '1:1:2', noteName: 'D2', duration: '8n', velocity: 1 },
        { time: '1:2:2', noteName: 'D2', duration: '8n', velocity: 0.9 },
        { time: '1:3:1', noteName: 'D2', duration: '16n', velocity: 0.7 },
        { time: '1:3:2', noteName: 'D2', duration: '8n', velocity: 1 }
      ]
    ],
    loop: '2m',
    node: null
  }
}

const bassLow = {
  synth: {
    volume: 0.8,
    detune: 0.3,
    portamento: 0.05,
    envelope: {
      attack: 0.05,
      attackCurve: 'exponential',
      decay: 0.2,
      decayCurve: 'exponential',
      sustain: 0.2,
      release: 1,
      releaseCurve: 'exponential'
    },
    oscillator: {
      type: 'sawtooth',
      modulationType: 'sine',
      phase: 0,
      harmonicity: 0.5
    },
    node: null
  },
  tremolo: {
    wet: 1,
    frequency: 30,
    type: 'square',
    depth: 0.9,
    spread: 100,
    node: null
  },
  stereoWidener: {
    wet: 0.8,
    width: 0.9,
    node: null
  },
  channel: {
    volume: -24,
    pan: 0,
    mute: mute,
    solo: false,
    node: null
  },
  sequence: [
    {
      time: '0:0:0',
      noteName: 'C2',
      duration: '1m',
      velocity: 1
    },
    {
      time: '1:0:0',
      noteName: 'F2',
      duration: '1m',
      velocity: 1
    }
  ],
  loop: '2m'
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
    },
    node: null
  },
  stereoWidener: {
    wet: 0.8,
    width: 0.9,
    node: null
  },
  jcReverb: {
    wet: 0.4,
    roomSize: 0.1,
    node: null
  },
  channel: {
    volume: -8,
    pan: 0,
    mute: mute,
    solo: false,
    node: null
  },
  sequence: [
    {
      time: '1:2:2',
      noteName: 'D2',
      duration: '4n',
      velocity: 1
    },
    {
      time: '1:3:0',
      noteName: 'F2',
      duration: '4n',
      velocity: 1
    },
    {
      time: '1:3:2',
      noteName: 'G2',
      duration: '4n',
      velocity: 1
    },
    {
      time: '3:2:2',
      noteName: 'C3',
      duration: '4n',
      velocity: 1
    },
    {
      time: '3:3:2',
      noteName: 'A2',
      duration: '4n',
      velocity: 1
    },
    {
      time: '6:2:2',
      noteName: 'F2',
      duration: '4n',
      velocity: 1
    },
    {
      time: '6:3:0',
      noteName: 'A2',
      duration: '4n',
      velocity: 1
    },
    {
      time: '6:3:2',
      noteName: 'F2',
      duration: '4n',
      velocity: 1
    },
    {
      time: '7:0:0',
      noteName: 'G2',
      duration: '4n',
      velocity: 1
    }
  ],
  loop: '8m'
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
    },
    node: null
  },
  vibrato: {
    wet: 0.6,
    maxDelay: 0.005,
    frequency: 5,
    depth: 0.1,
    type: 'sine',
    node: null
  },
  jcReverb: {
    wet: 0.4,
    roomSize: 0.1,
    node: null
  },
  channel: {
    volume: -24,
    pan: 0,
    mute: mute,
    solo: false,
    node: null
  },
  sequence: [
    {
      time: '0:0:0',
      noteName: ['C4', 'E4', 'A4'],
      duration: '2n',
      velocity: 1
    },
    {
      time: '3:0:0',
      noteName: ['E4', 'G4'],
      duration: '4n',
      velocity: 1
    },
    {
      time: '4:0:0',
      noteName: ['C4', 'E4', 'A4'],
      duration: '2n',
      velocity: 1
    }
  ],
  loop: '8m'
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
    },
    node: null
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
    },
    node: null
  },
  pingPongDelay: {
    wet: 0.2,
    delayTime: 0.25,
    maxDelayTime: 1,
    node: null
  },
  jcReverb: {
    wet: 0.4,
    roomSize: 0.1,
    node: null
  },
  channel: {
    volume: -20,
    pan: 0,
    mute: mute,
    solo: false,
    node: null
  },
  sequence: {
    part: [
      {
        time: '0:0:0',
        noteName: 'A6',
        duration: '16n',
        velocity: 1
      },
      {
        time: '0:0:1',
        noteName: 'F6',
        duration: '16n',
        velocity: 1
      },
      {
        time: '0:0:2',
        noteName: 'C6',
        duration: '16n',
        velocity: 1
      },
      {
        time: '0:0:3',
        noteName: 'F6',
        duration: '16n',
        velocity: 1
      },
      {
        time: '0:1:0',
        noteName: 'A6',
        duration: '16n',
        velocity: 1
      },
      {
        time: '0:1:2',
        noteName: 'C6',
        duration: '16n',
        velocity: 1
      },
      {
        time: '0:1:3',
        noteName: 'F6',
        duration: '16n',
        velocity: 1
      },
      {
        time: '0:2:1',
        noteName: 'C6',
        duration: '16n',
        velocity: 1
      },
      {
        time: '0:2:3',
        noteName: 'F6',
        duration: '16n',
        velocity: 1
      },
      {
        time: '0:3:2',
        noteName: 'A6',
        duration: '16n',
        velocity: 1
      },
      {
        time: '1:0:0',
        noteName: 'A#5',
        duration: '16n',
        velocity: 1
      },
      {
        time: '1:0:1',
        noteName: 'C6',
        duration: '16n',
        velocity: 1
      },
      {
        time: '1:0:3',
        noteName: 'F6',
        duration: '16n',
        velocity: 1
      },
      {
        time: '1:1:1',
        noteName: 'A6',
        duration: '16n',
        velocity: 1
      },
      {
        time: '1:1:3',
        noteName: 'F6',
        duration: '16n',
        velocity: 1
      },
      {
        time: '1:2:3',
        noteName: 'C6',
        duration: '16n',
        velocity: 1
      },
      {
        time: '1:3:1',
        noteName: 'F6',
        duration: '16n',
        velocity: 1
      },
      {
        time: '1:3:3',
        noteName: 'A6',
        duration: '16n',
        velocity: 1
      }
    ],
    loop: '2m',
    node: null
  }
}

const highVoiceNotes = highVoice.sequence.part.map((s) => s.noteName)

// DRUMS

function initDrumsStack() {
  const drumsBusTremolo = new Tone.Tremolo(drumsBus.tremolo).start()
  const drumsBusJCReverb = new Tone.JCReverb(drumsBus.jcReverb)
  const drumsBusChannel = new Tone.Channel(drumsBus.channel).toDestination()
  drumsBusTremolo.chain(drumsBusJCReverb, drumsBusChannel)

  updateDrumsBusStoreItem('tremolo', drumsBusTremolo)
  updateDrumsBusStoreItem('jcReverb', drumsBusJCReverb)
  updateDrumsBusStoreItem('channel', drumsBusChannel)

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

  const drumsKickStoreData = {
    sampler: drumsKickSampler,
    channel: drumsKickChannel,
    sequence: drumsKickSequence
  }

  updateDrumsStoreItem('drumsKick', drumsKickStoreData)

  // drumsSnare.sampler.node = new Tone.Sampler(drumsSnare.sampler)
  // drumsSnare.channel.node = new Tone.Channel(drumsSnare.channel)
  // drumsSnare.sampler.node.chain(drumsSnare.channel.node, drumsBus.tremolo.node)

  // drumsHat.sampler.node = new Tone.Sampler(drumsHat.sampler)
  // drumsHat.channel.node = new Tone.Channel(drumsHat.channel)
  // drumsHat.sampler.node.chain(drumsHat.channel.node, drumsBus.tremolo.node)

  // drumsSnare.sequence.node = new Tone.Part((time, note) => {
  //   drumsSnare.sampler.node.triggerAttackRelease(
  //     note.noteName,
  //     note.duration,
  //     time,
  //     note.velocity
  //   )
  // }, drumsSnare.sequence.parts[0]).start(0)

  // drumsSnare.sequence.node.loopEnd = drumsSnare.sequence.loop
  // drumsSnare.sequence.node.loop = true

  // drumsHat.sequence.node = new Tone.Part((time, note) => {
  //   drumsHat.sampler.node.triggerAttackRelease(
  //     note.noteName,
  //     note.duration,
  //     time,
  //     note.velocity
  //   )
  // }, drumsHat.sequence.parts[0]).start(0)

  // drumsHat.sequence.node.loopEnd = drumsHat.sequence.loop
  // drumsHat.sequence.node.loop = true
}

// BASS LOW

function initBassLow() {
  bassLow.synth.node = new Tone.PolySynth(bassLow.synth)
  bassLow.tremolo.node = new Tone.Tremolo(bassLow.tremolo).start()
  bassLow.stereoWidener.node = new Tone.StereoWidener(bassLow.stereoWidener)
  bassLow.channel.node = new Tone.Channel(bassLow.channel).toDestination()

  bassLow.synth.node.chain(
    bassLow.tremolo.node,
    bassLow.stereoWidener.node,
    bassLow.channel.node
  )

  const part = new Tone.Part((time, note) => {
    bassLow.synth.node.triggerAttackRelease(
      [note.noteName, note.noteName, note.noteName],
      note.duration,
      time,
      note.velocity
    )
  }, bassLow.sequence).start(0)

  part.loopEnd = bassLow.loop
  part.loop = true
}

// BASS MID

function initBassMid() {
  bassMid.synth.node = new Tone.FMSynth(bassMid.synth)
  bassMid.stereoWidener.node = new Tone.StereoWidener(bassMid.stereoWidener)
  bassMid.jcReverb.node = new Tone.JCReverb(bassMid.jcReverb)
  bassMid.channel.node = new Tone.Channel(bassMid.channel).toDestination()

  bassMid.synth.node.chain(
    bassMid.stereoWidener.node,
    bassMid.jcReverb.node,
    bassMid.channel.node
  )

  const part = new Tone.Part((time, note) => {
    bassMid.synth.node.triggerAttackRelease(
      note.noteName,
      note.duration,
      time,
      note.velocity
    )
  }, bassMid.sequence).start(0)

  part.loopEnd = bassMid.loop
  part.loop = true
}

// BASS HIGH

function initBassHigh() {
  bassHigh.synth.node = new Tone.PolySynth(Tone.FMSynth, bassHigh.synth)
  bassHigh.vibrato.node = new Tone.Vibrato(bassHigh.vibrato)
  bassHigh.jcReverb.node = new Tone.JCReverb(bassHigh.jcReverb)
  bassHigh.channel.node = new Tone.Channel(bassHigh.channel).toDestination()

  bassHigh.synth.node.chain(
    bassHigh.vibrato.node,
    bassHigh.jcReverb.node,
    bassHigh.channel.node
  )

  const part = new Tone.Part((time, note) => {
    bassHigh.synth.node.triggerAttackRelease(
      note.noteName,
      note.duration,
      time,
      note.velocity
    )
  }, bassHigh.sequence).start(0)

  part.loopEnd = bassHigh.loop
  part.loop = true
}

// HIGH VOICE

function initHighVoice() {
  highVoice.synth.node = new Tone.AMSynth(highVoice.synth)
  highVoice.autoFilter.node = new Tone.AutoFilter(highVoice.autoFilter).start()
  highVoice.pingPongDelay.node = new Tone.PingPongDelay(highVoice.pingPongDelay)
  highVoice.jcReverb.node = new Tone.JCReverb(highVoice.jcReverb)
  highVoice.channel.node = new Tone.Channel(highVoice.channel).toDestination()

  highVoice.synth.node.chain(
    highVoice.autoFilter.node,
    highVoice.pingPongDelay.node,
    highVoice.jcReverb.node,
    highVoice.channel.node
  )

  highVoice.sequence.node = new Tone.Part((time, note) => {
    highVoice.synth.node.triggerAttackRelease(
      note.noteName,
      note.duration,
      time,
      note.velocity
    )
  }, highVoice.sequence.part).start(0)

  highVoice.sequence.node.loopEnd = highVoice.sequence.loop
  highVoice.sequence.node.loop = true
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
  initTransport()
  initDrumsStack()
  initBassLow()
  initBassMid()
  initBassHigh()
  initHighVoice()
}

export { drumsKick, drumsSnare, drumsHat, init }
