import React from 'react';
import {AbsoluteFill, Composition, Sequence, staticFile} from 'remotion';
import {Audio} from '@remotion/media';
import {D, FPS, H, Subtitles, W, seg} from './lib';
import {S1} from './S1';
import {S2} from './S2';
import {S3} from './S3';
import {S4} from './S4';
import {S5} from './S5';
import {S6} from './S6';
import {S7} from './S7';

const SCENES: Record<number, React.FC> = {1: S1, 2: S2, 3: S3, 4: S4, 5: S5, 6: S6, 7: S7};

const Main: React.FC<{only: number[]}> = ({only}) => {
	let offset = 0;
	const first = seg(only[0]).start;
	return (
		<AbsoluteFill style={{background: '#201D31'}}>
			{only.map((n) => {
				const s = seg(n);
				const from = Math.round((s.start - first) * FPS);
				const len = Math.round((s.dur + s.gap) * FPS);
				const Scene = SCENES[n];
				offset = from + len;
				return (
					<Sequence key={n} from={from} durationInFrames={len} name={`第${n}段`}>
						<Scene />
						<Subtitles n={n} />
						<Audio src={staticFile(`audio/0${n}.mp3`)} />
					</Sequence>
				);
			})}
		</AbsoluteFill>
	);
};

const framesFor = (only: number[]) => only.reduce((a, n) => a + Math.round((seg(n).dur + seg(n).gap) * FPS), 0);

export const RemotionRoot: React.FC = () => (
	<>
		<Composition id="Full" component={Main} durationInFrames={framesFor([1, 2, 3, 4, 5, 6, 7])} fps={FPS} width={W} height={H} defaultProps={{only: [1, 2, 3, 4, 5, 6, 7]}} />
		<Composition id="Part1-3" component={Main} durationInFrames={framesFor([1, 2, 3])} fps={FPS} width={W} height={H} defaultProps={{only: [1, 2, 3]}} />
		{[1, 2, 3, 4, 5, 6, 7].map((n) => (
			<Composition key={n} id={`S${n}`} component={Main} durationInFrames={framesFor([n])} fps={FPS} width={W} height={H} defaultProps={{only: [n]}} />
		))}
	</>
);
