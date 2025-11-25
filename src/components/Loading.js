import React, { Component } from "react";

class Loading extends Component {
  render() {
    return (
      <div className="loading">
        <div className="loading-content">
          <div className="loading-spinner"></div>
          <p>Processing video file...</p>
        </div>
      </div>
    );
  }
}

export default Loading;