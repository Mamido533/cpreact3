import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "Lionel Messi",
        bio: "Professional football player, 8-time Ballon d'Or winner.",
        imgSrc: "https://www.aljazeera.com/wp-content/uploads/2022/12/SSS10784_1.jpg?resize=1800%2C1800",
        profession: "Footballer",
      },
      shows: false,
      mountedTime: 0,
    };
  }

  componentDidMount() {
    // Track how long the component has been mounted
    this.interval = setInterval(() => {
      this.setState((prev) => ({
        mountedTime: prev.mountedTime + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  };

  render() {
    const { fullName, bio, imgSrc, profession } = this.state.Person;

    return (
      <div className="App">
        <h1>React Class Component Checkpoint</h1>

        <button onClick={this.toggleShow}>
          {this.state.shows ? "Hide Profile" : "Show Profile"}
        </button>

        {this.state.shows && (
          <div className="profile-card">
            <h2>{fullName}</h2>
            <img src={imgSrc} alt="profile" />
            <p><strong>Bio:</strong> {bio}</p>
            <p><strong>Profession:</strong> {profession}</p>
          </div>
        )}

        <h3>⏱ Component mounted since: {this.state.mountedTime} seconds</h3>
      </div>
    );
  }
}

export default App;
