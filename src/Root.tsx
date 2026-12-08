import React from 'react';
import {Composition} from 'remotion';
import {ShackletonFull} from './FullVideo';

export const VideoRoot: React.FC = () => (
  <Composition id="Shackleton15" component={ShackletonFull} durationInFrames={54000} fps={60} width={1920} height={1080}/>
);
