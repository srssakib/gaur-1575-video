import React from 'react';
import {Composition} from 'remotion';
import {ShackletonFull} from './FullVideo';
import {AngkorProof} from './AngkorProof';
import {AngkorCinematic} from './AngkorCinematic';
import {IsraelPalestine, ISRAEL_PALESTINE_DURATION} from './IsraelPalestine';
export const VideoRoot: React.FC = () => (
 <>
  <Composition id="Shackleton15" component={ShackletonFull} durationInFrames={54000} fps={60} width={1920} height={1080}/>
  <Composition id="AngkorProof20" component={AngkorProof} durationInFrames={1200} fps={60} width={1920} height={1080}/>
  <Composition id="AngkorCinematic20" component={AngkorCinematic} durationInFrames={1200} fps={60} width={1920} height={1080}/>
  <Composition id="IsraelPalestine" component={IsraelPalestine} durationInFrames={ISRAEL_PALESTINE_DURATION} fps={60} width={1920} height={1080}/>
 </>
);
