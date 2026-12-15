import React from 'react';
import {Composition} from 'remotion';
import {PmcJobShort} from './PmcJobShort';
export const PmcJobShortRoot:React.FC=()=> <Composition id="PmcJobShort" component={PmcJobShort} durationInFrames={1800} fps={30} width={1080} height={1920}/>;