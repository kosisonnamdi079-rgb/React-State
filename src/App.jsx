import React from 'react'
import './App.css'

class App extends React.Component {
  constructor(props) {
    super(props)
    this.state = {
      show: false,
      elapsedTime: 0,
      person: {
        fullName: 'John Doe',
        bio: 'A passionate web developer with expertise in React and JavaScript.',
        imgSrc: 'https://via.placeholder.com/150',
        profession: 'Full Stack Developer'
      }
    }
    this.intervalId = null
  }

  componentDidMount() {
    // Set up interval to update elapsed time every second
    this.intervalId = setInterval(() => {
      this.setState(prevState => ({
        elapsedTime: prevState.elapsedTime + 1
      }))
    }, 1000)
  }

  componentWillUnmount() {
    // Clean up the interval when component unmounts
    if (this.intervalId) {
      clearInterval(this.intervalId)
    }
  }

  toggleShow = () => {
    this.setState(prevState => ({
      show: !prevState.show
    }))
  }

  formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}m ${secs}s`
  }

  render() {
    const { show, person, elapsedTime } = this.state

    return (
      <div className="app-container">
        <header>
          <h1>React Class Component with State</h1>
        </header>

        <section className="main-content">
          <div className="timer-section">
            <h2>Time Since Mount</h2>
            <p className="timer">{this.formatTime(elapsedTime)}</p>
          </div>

          <div className="toggle-section">
            <button
              type="button"
              className="toggle-btn"
              onClick={this.toggleShow}
            >
              {show ? 'Hide Profile' : 'Show Profile'}
            </button>
          </div>

          {show && (
            <section className="profile-section">
              <div className="profile-card">
                <img 
                  src={person.imgSrc} 
                  alt={person.fullName}
                  className="profile-image"
                />
                <h2>{person.fullName}</h2>
                <p className="profession">{person.profession}</p>
                <p className="bio">{person.bio}</p>
              </div>
            </section>
          )}
        </section>
      </div>
    )
  }
}

export default App
