import React, { PureComponent } from 'react'

export default class ProgressBar extends PureComponent {
  constructor(props) {
    super(props)
  }

  render() {
    const { progress, segments, handleClick } = this.props
    const segmentElements = []

    for (let i = 0; i < segments; i++) {
      segmentElements.push(
        <div className="segment" onClick={() => handleClick(i)} key={i} />
      )
    }

    const styles = {
      width: progress * 100 + '%'
    }

    return (
      <div className="ProgressBar">
        <div className="fill" style={styles} />
        {segmentElements}
      </div>
    )
  }
}
