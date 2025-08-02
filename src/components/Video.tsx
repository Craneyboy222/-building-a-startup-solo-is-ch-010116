import React, { useState } from 'react';
import { Player } from 'video-react';
import 'video-react/dist/video-react.css';

interface VideoProps {
  url: string;
  title: string;
}

const Video: React.FC<VideoProps> = ({ url, title }) => {
  const [loading, setLoading] = useState(true);

  return (
    <div className="video-container" aria-label={title}>
      {loading && <div className="loader">Loading...</div>}
      <Player
        src={url}
        onReady={() => setLoading(false)}
        className="w-full"
      />
    </div>
  );
};

export default Video;
