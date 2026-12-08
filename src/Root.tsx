import React from 'react';
import {Composition} from 'remotion';
import {MahasthangarhShort} from './Short';
import {AntikytheraFull} from './FullVideo';

export const VideoRoot: React.FC = () => (
  <>
    <Composition id="MahasthangarhShort" component={MahasthangarhShort} durationInFrames={1200} fps={30} width={1080} height={1920}/>
    <Composition id="AntikytheraFull" component={AntikytheraFull} durationInFrames={19200} fps={60} width={1920} height={1080}/>
  </>
);
