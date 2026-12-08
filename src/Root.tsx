import React from 'react';
import {Composition} from 'remotion';
import {MahasthangarhShort} from './Short';
import {MahasthangarhFull} from './FullVideo';

export const VideoRoot: React.FC = () => (
  <>
    <Composition id="MahasthangarhShort" component={MahasthangarhShort} durationInFrames={1200} fps={30} width={1080} height={1920}/>
    <Composition id="MahasthangarhFull" component={MahasthangarhFull} durationInFrames={12000} fps={30} width={1920} height={1080}/>
  </>
);
