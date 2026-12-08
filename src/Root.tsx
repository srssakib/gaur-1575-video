import React from 'react';
import {Composition} from 'remotion';
import {MahasthangarhShort} from './Short';

export const VideoRoot: React.FC = () => (
  <Composition
    id="MahasthangarhShort"
    component={MahasthangarhShort}
    durationInFrames={1200}
    fps={30}
    width={1080}
    height={1920}
  />
);