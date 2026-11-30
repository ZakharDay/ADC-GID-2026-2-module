import React, { PureComponent } from 'react'

import { init } from '../javascript/sound.js'
import { getDrumsStore } from '../javascript/store.js'

import Button from '../components/Button/Button.jsx'
import ToggleButtonSet from '../components/ToggleButtonSet/ToggleButtonSet.jsx'
import LoginForm from '../components/LoginForm/LoginForm.jsx'
import Surface from '../components/Surface/Surface.jsx'

export default class Container extends PureComponent {
  constructor(props) {
    super(props)

    this.state = {
      room: 'start'
    }
  }

  componentDidMount() {
    const { drumsKick } = this.props
    const drums = [drumsKick]

    drums.forEach((drum) => {
      this.setState({
        [`${drum.name}`]: 0
      })
    })

    //   document.body.addEventListener('mouseup', () => {
    //     this.handleSurfacesInactive()
    //   })
  }

  // handleSurfaceActive = (name) => {
  //   const effects = structuredClone(this.state.effects)

  //   effects.forEach((effect) => {
  //     if (effect.name == name) {
  //       effect.active = true
  //     }
  //   })

  //   this.setState({
  //     effects
  //   })
  // }

  // handleSurfacesInactive = () => {
  //   const effects = structuredClone(this.state.effects)

  //   effects.forEach((effect) => {
  //     effect.active = false
  //   })

  //   this.setState({
  //     effects
  //   })
  // }

  // handleSurfaceValueChange = (name, position) => {
  //   const effects = structuredClone(this.state.effects)

  //   effects.forEach((effect) => {
  //     if (effect.name == name) {
  //       effect.position = position
  //     }
  //   })

  //   this.setState({
  //     effects
  //   })
  // }

  handleStartClick = () => {
    console.log('START')

    this.setState({
      room: 'synth'
    })

    init()
  }

  handleDrumChange = (property, value) => {
    this.setState({
      [`${property}`]: value
    })

    const node = getDrumsStore()[property]

    node.clear()

    this.props[property].sequence.parts[value].forEach((note) => {
      node.add(note)
    })
  }

  renderStartRoom = () => {
    return (
      <div className="startRoom">
        <Button text="Start" handleClick={this.handleStartClick} />
      </div>
    )
  }

  renderSynthRoom = () => {
    const { drumsKick, drumsSnare, drumsHat } = this.props
    const drums = [drumsKick, drumsSnare, drumsHat]
    const elements = []

    drums.forEach((drum) => {
      const options = []

      drum.sequence.parts.forEach((part, index) => {
        options.push(index)
      })

      elements.push(
        <ToggleButtonSet
          property={drum.name}
          value={this.state[drum.name]}
          options={options}
          handleClick={(value) => this.handleDrumChange(drum.name, value)}
        />
      )
    })

    return (
      <div className="synthRoom">
        <section className="DrumsRow"></section>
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
