import React, { Component } from "react";
import VideoPlayer from "./components/VideoPlayer";
import "./App.css";

class App extends Component {
  state = {
    videoUrl: "",
    activeVideo: null
  };

  handleInputChange = (e) => {
    this.setState({ videoUrl: e.target.value });
  };

  handleLoadFromUrl = () => {
    const { videoUrl } = this.state;
    if (!videoUrl) {
      return;
    }

    this.setState({ activeVideo: videoUrl.trim() });
  };

  render() {
    if (this.state.activeVideo) {
      return (
        <VideoPlayer
          src={this.state.activeVideo}
          onReset={() => this.setState({ activeVideo: null })}
        />
      );
    } else {
      return (
        <div className="App">
          <div className="app-header">
            <h1>MKV Player</h1>
            <p>Stream MKV files directly via HTTP range requests</p>
          </div>
          <div className="url-input-container">
            <input
              type="text"
              className="url-input"
              placeholder="Paste MKV stream URL (supports HTTP range requests)"
              value={this.state.videoUrl}
              onChange={this.handleInputChange}
            />
            <button
              type="button"
              className="load-button"
              onClick={this.handleLoadFromUrl}
              disabled={!this.state.videoUrl}
            >
              Stream
            </button>
          </div>
          <div className="note">
          </div>
        </div>
      );
    }
  }
}

export default App;
