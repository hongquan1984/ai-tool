/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, {useState} from 'react';
import {VideoCameraIcon} from './components/icons';
import {VideoGrid} from './components/VideoGrid';
import {VideoPlayer} from './components/VideoPlayer';
import {MOCK_VIDEOS} from './constants';
import {Video} from './types';

/**
 * Main component for the Veo Gallery app.
 * It manages the state of videos and playing videos.
 */
export const App: React.FC = () => {
  const [videos] = useState<Video[]>(MOCK_VIDEOS);
  const [playingVideo, setPlayingVideo] = useState<Video | null>(null);

  const handlePlayVideo = (video: Video) => {
    setPlayingVideo(video);
  };

  const handleClosePlayer = () => {
    setPlayingVideo(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      <div className="mx-auto max-w-[1080px]">
        <header className="p-6 md:p-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent bg-clip-text inline-flex items-center gap-4">
            <VideoCameraIcon className="w-10 h-10 md:w-12 md:h-12" />
            <span>Veo Gallery</span>
          </h1>
          <p className="text-gray-400 mt-2 text-lg">
            A gallery of generated videos and their prompts
          </p>
        </header>
        <main className="px-4 md:px-8 pb-8">
          <VideoGrid videos={videos} onPlayVideo={handlePlayVideo} />
        </main>
      </div>

      {playingVideo && (
        <VideoPlayer video={playingVideo} onClose={handleClosePlayer} />
      )}
    </div>
  );
};
