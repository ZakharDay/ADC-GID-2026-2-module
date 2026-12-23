import React, { PureComponent } from 'react'

import { init } from '../javascript/controller.js'

import Button from '../components/Button/Button.jsx'
import ProgressBar from '../components/ProgressBar/ProgressBar.jsx'
import ToggleButtonSet from '../components/ToggleButtonSet/ToggleButtonSet.jsx'
import Surface from '../components/Surface/Surface.jsx'
import ToggleButton from '../components/ToggleButton/ToggleButton.jsx'

export default class Container extends PureComponent {
  constructor(props) {
    super(props)

    const { parts, effects, controls } = props

    const partsState = []
    const effectsState = []
    const controlsState = []

    parts.forEach((part) => {
      partsState.push({
        sequences: part.sequences,
        current: null
      })
    })

    effects.forEach((effect) => {
      effectsState.push({
        active: false,
        x: effect.x,
        y: effect.y
      })
    })

    controls.forEach(() => {
      controlsState.push({
        muted: false
      })
    })

    this.state = {
      room: 'start',
      progress: 0,
      parts: partsState,
      effects: effectsState,
      controls: controlsState
    }
  }

  componentDidMount() {
    document.body.addEventListener('mouseup', () => {
      this.handleSurfacesInactive()
    })
  }

  handleSurfaceActive = (index) => {
    const { hold } = this.props.effects[index]
    const effects = structuredClone(this.state.effects)

    effects.forEach((effect, i) => {
      if (i == index) {
        effect.active = true
      }
    })

    this.setState({ effects })
    if (hold) hold()
  }

  handleSurfacesInactive = () => {
    const effects = structuredClone(this.state.effects)

    effects.forEach((effect, i) => {
      const { release } = this.props.effects[i]
      if (effect.active && release) release()

      effect.active = false
    })

    this.setState({ effects })
  }

  handleSurfaceValueChange = (index, x, y) => {
    const { update } = this.props.effects[index]
    const effects = structuredClone(this.state.effects)

    effects.forEach((effect, i) => {
      if (i == index) {
        effect.x = x
        effect.y = y
      }
    })

    this.setState({ effects })
    update(x, y)
  }

  handleStartClick = () => {
    this.setState({
      room: 'synth'
    })

    init()
    this.updateScreen()
  }

  // На каждом кадре спрашиваем у автоматизации, где сейчас ручки
  // и какие партии звучат. Только рисуем: звук автоматизация ведёт сама
  updateScreen = () => {
    this.setState((state) => ({
      progress: this.props.form.getProgress(),
      parts: state.parts.map((part, index) => ({
        ...part,
        current: this.props.parts[index].getCurrent()
      })),
      effects: state.effects.map((effect, index) => {
        const { getPosition } = this.props.effects[index]
        const position = getPosition ? getPosition() : null

        if (!position) return effect

        return { ...effect, x: position.x * 100, y: position.y * 100 }
      })
    }))

    requestAnimationFrame(this.updateScreen)
  }

  handleSegmentClick = (segment) => {
    const { update } = this.props.form
    update(segment)
  }

  // Активную кнопку здесь не меняем: её на следующем кадре обновит updateScreen
  handlePartChange = (index, sequence) => {
    this.props.parts[index].update(sequence)
  }

  handleChannelToggleMute = (index) => {
    const { toggleMute } = this.props.controls[index]
    const controls = structuredClone(this.state.controls)
    controls[index].muted = !controls[index].muted

    this.setState({ controls })
    toggleMute(index)
  }

  renderStartRoom = () => {
    return (
      <div className="startRoom">
        <Button text="Start" handleClick={this.handleStartClick} />
      </div>
    )
  }

  renderPartsRow = () => {
    const { parts } = this.state
    const elements = []

    parts.forEach((part, index) => {
      const options = []

      part.sequences.forEach((s, index) => {
        options.push(index)
      })

      elements.push(
        <ToggleButtonSet
          value={part.current}
          options={options}
          handleClick={(sequence) => {
            this.handlePartChange(index, sequence)
          }}
          key={`part_${index}`}
        />
      )
    })

    return elements
  }

  renderEffectsZone = () => {
    const { effects } = this.state
    const elements = []

    effects.forEach((effect, index) => {
      const { active, x, y } = effect

      elements.push(
        <Surface
          active={active}
          x={x}
          y={y}
          handleSurfaceActive={() => {
            this.handleSurfaceActive(index)
          }}
          handleSurfaceValueChange={(x, y) => {
            this.handleSurfaceValueChange(index, x, y)
          }}
          key={`effect_${index}`}
        />
      )
    })

    return elements
  }

  renderControlsRow = () => {
    const { controls } = this.state
    const elements = []

    controls.forEach((control, index) => {
      elements.push(
        <section key={`channel_${index}`}>
          <ToggleButton
            active={!control.muted}
            handleClick={() => {
              this.handleChannelToggleMute(index)
            }}
          />
        </section>
      )
    })

    return <section className="ControlsRow">{elements}</section>
  }

  renderSynthRoom = () => {
    const { segments } = this.props.form
    const { progress } = this.state

    return (
      <div className="synthRoom">
        <ProgressBar
          progress={progress}
          segments={segments}
          handleClick={this.handleSegmentClick}
        />
        <section className="DrumsRow">{this.renderPartsRow()}</section>
        <section className="EffectsZone">{this.renderEffectsZone()}</section>
        <section className="ControlsRow">{this.renderControlsRow()}</section>
      </div>
    )
  }

  render() {
    const { room } = this.state

    return (
      <div className="Container">
        {room == 'synth' ? this.renderSynthRoom() : this.renderStartRoom()}
      </div>
    )
  }
}
