import { createRoot } from 'react-dom/client'
import { drumsKick, drumsSnare, drumsHat } from './javascript/sound.js'

import Container from './containers/Container.jsx'

const root = createRoot(document.getElementById('root'))

root.render(
  <Container
    drumsKick={drumsKick}
    drumsSnare={drumsSnare}
    drumsHat={drumsHat}
  />
)
