import React, { useRef, useEffect } from "react";

const VideoPlayer = ({ src, onReset }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      // Ensure volume is set to maximum
      video.volume = 1.0;
      
      // Attempt to play with sound
      const playPromise = video.play();
      
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          // Autoplay was prevented, which is expected
          // User will need to click play button
          console.log("Autoplay prevented:", error);
        });
      }
    }
  }, [src]);

  return (
    <div className="video-container">
      <video 
        ref={videoRef}
        className="native-video" 
        controls 
        playsInline
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {onReset && (
        <button type="button" className="back-button" onClick={onReset}>
          Load another link
        </button>
      )}
    </div>
  );
};

export default VideoPlayer;