function getRectWithoutBorder(element) {
  const rect = element.getBoundingClientRect()

  // clientTop и clientLeft равны толщине верхней и левой рамок в пикселях
  const top = rect.top + element.clientTop
  const left = rect.left + element.clientLeft

  // clientWidth и clientHeight равны ширине и высоте внутри рамок (включая padding)
  const width = element.clientWidth
  const height = element.clientHeight

  return {
    top,
    left,
    width,
    height,
    right: left + width,
    bottom: top + height
  }
}

function shuffle(array) {
  let currentIndex = array.length,
    randomIndex

  // While there remain elements to shuffle.
  while (currentIndex != 0) {
    // Pick a remaining element.
    randomIndex = Math.floor(Math.random() * currentIndex)
    currentIndex--

    // And swap it with the current element.
    // prettier-ignore
    ;[array[currentIndex], array[randomIndex]] = [
      array[randomIndex],
      array[currentIndex]
    ]
  }

  return array
}

// ВРЕМЯ: такт → путь от 0 до 1

// Дошёл до конца и стоит
function once(bar, length) {
  return Math.max(0, Math.min(bar / length, 1))
}

// Туда и обратно без конца. length — весь круг: путь туда и путь назад
function pingPong(bar, length) {
  const position = (Math.max(0, bar) / length) % 1

  return position < 0.5 ? position * 2 : 2 - position * 2
}

// Точка на пути между from и to
function mix(from, to, progress) {
  return from + (to - from) * progress
}

// ИЗИНГ: путь от 0 до 1 → тот же путь с другим характером

function linear(x) {
  return x
}

// Долго раскачивается, резко приходит
function easeInCirc(x) {
  return 1 - Math.sqrt(1 - x ** 2)
}

// Резко стартует, мягко приходит
function easeOutCirc(x) {
  return Math.sqrt(1 - (x - 1) ** 2)
}

// Мягко стартует и мягко приходит. Вместе с pingPong даёт
// синусоидальный LFO
function easeInOutSine(x) {
  return (1 - Math.cos(Math.PI * x)) / 2
}

export {
  getRectWithoutBorder,
  shuffle,
  //
  once,
  pingPong,
  mix,
  //
  linear,
  easeInCirc,
  easeOutCirc,
  easeInOutSine
}
