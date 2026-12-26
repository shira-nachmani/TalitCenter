import { useRef, useState } from 'react';
import type { HeroVideo } from '../config';
import { Icon } from './Icon';

/** הסרטת רקע שקטה עם כפתור עצירה. כשהמשתמש ביקש להפחית תנועה היא אינה מתחילה לבד. */
export function HeroVideoPlayer({ video }: { video: HeroVideo }) {
  const element = useRef<HTMLVideoElement>(null);
  const [autoPlay] = useState(() => !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const [playing, setPlaying] = useState(autoPlay);

  function toggle() {
    if (playing) element.current?.pause();
    else void element.current?.play();
  }

  return (
    <>
      <video
        ref={element} className="hero-video" src={video.src} poster={video.poster} autoPlay={autoPlay} muted loop playsInline
        aria-hidden="true" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
      />
      <button type="button" className="hero-toggle" aria-label={playing ? 'עצירת ההסרטה' : 'הפעלת ההסרטה'} onClick={toggle}>
        <Icon name={playing ? 'pause' : 'play'} />
      </button>
    </>
  );
}
