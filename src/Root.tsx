import React from 'react';
import {Composition} from 'remotion';
import {AntikytheraFull} from './FullVideo';

export const VideoRoot: React.FC = () => (
  <Composition id="AntikytheraFull" component={AntikytheraFull} durationInFrames={19200} fps={60} width={1920} height={1080}/>
);
