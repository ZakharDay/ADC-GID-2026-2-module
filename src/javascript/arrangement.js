// Форма трека. Строка — инструмент, столбец — отрезок в 4 такта.
// В клетке номер партии из tunes.js или _ — инструмент молчит.
// Дошли до конца строки — играем её сначала.
//
// Строки могут быть разной длины: тогда они сдвигаются друг
// относительно друга, и узор повторяется не сразу

const _ = null

const barsPerSection = 4

// prettier-ignore
const arrangement = {
  //            вступление   тема    пик     спад
  drumsKick:  [ _, 0,        0, 0,   1, 1,   0, _ ],
  drumsSnare: [ _, _,        0, 0,   0, 0,   0, _ ],
  drumsHat:   [ _, _,        0, 0,   1, 1,   0, _ ],
  bassLow:    [ 0, 0,        0, 1,   1, 1,   0, 0 ],
  bassMid:    [ _, _,        0, 0,   1, 1,   0, _ ],
  bassHigh:   [ 0, 0,        0, 0,   1, 1,   0, 0 ],
  highVoice:  [ _, 0,        _, 0,   1, 1,   0, 0 ]
}

// Какая партия звучит в этот такт. Тоже функция времени, как изинг
// и LFO, только меняется скачком и отдаёт номер, а не громкость
function getScheduledPart(name, bar) {
  const row = arrangement[name]
  const section = Math.floor(bar / barsPerSection)

  return row[section % row.length]
}

export { getScheduledPart }
