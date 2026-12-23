import { once } from './utilities.js'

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

const sectionsCount = Math.max(
  ...Object.values(arrangement).map((row) => row.length)
)

// Переходы по форме: с такта bar играем с отрезка section и идём дальше.
// Само время назад не двигаем, иначе собьются фейды и ручки
const jumps = [{ bar: 0, section: 0 }]

function addJump(bar, section) {
  // Ткнули дважды за такт — остаётся последний выбор
  if (jumps.at(-1).bar === bar) jumps.pop()

  jumps.push({ bar, section })
}

// Последний переход к этому такту
function getJump(bar) {
  return jumps.findLast((jump) => jump.bar <= bar)
}

// Такт формы, если считать от этого перехода
function getBarFromJump(jump, bar) {
  return jump.section * barsPerSection + bar - jump.bar
}

// Такт трека → такт формы. Без переходов это одно и то же число
function getFormBar(bar) {
  return getBarFromJump(getJump(bar), bar)
}

// Для плавных кривых: где форма была бы без последнего перехода, где она
// сейчас и насколько мы уже перешли, 0–1. Переход занимает 2 такта
function getFormTransition(bar) {
  const index = jumps.findLastIndex((jump) => jump.bar <= bar)
  const jump = jumps[index]
  const previous = jumps[index - 1] ?? jump

  return {
    from: getBarFromJump(previous, bar),
    to: getBarFromJump(jump, bar),
    progress: once(bar - jump.bar, 2)
  }
}

// Где мы в форме, 0–1
function getFormProgress(bar) {
  const formLength = sectionsCount * barsPerSection
  return (getFormBar(bar) % formLength) / formLength
}

// Какая партия звучит в этот такт. Тоже функция времени, как изинг
// и LFO, только меняется скачком и отдаёт номер, а не громкость
function getScheduledPart(name, bar) {
  const row = arrangement[name]
  const section = Math.floor(getFormBar(bar) / barsPerSection)

  return row[section % row.length]
}

export {
  sectionsCount,
  addJump,
  getJump,
  getFormTransition,
  getFormProgress,
  getScheduledPart
}
