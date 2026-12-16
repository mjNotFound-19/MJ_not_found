import { MotionConfig } from "framer-motion";
import useSmoothScroll from "../hooks/useSmoothScroll";
import useMediaQuery from "../hooks/useMediaQuery";
import EffectBoundary from "../components/EffectBoundary";
import Hero from "./components/Hero";
import Overview from "./components/Overview";
import Summits from "./components/Summits";
import Nordschleife from "./components/Nordschleife";
import Ironman from "./components/Ironman";
import Album from "./components/Album";
import Outro from "./components/Outro";
import ChapterRail from "./components/ChapterRail";
import { useLenisScrollTrigger } from "./lib/gsap";

// The dock, the footer and the start-lights transition between pages come from the site's shared frame
// (public/frame/, loaded in bucket-list/index.html). Arriving through the lights, the frame marks
// html[data-mj-arrived] and lifts its cover; the hero waits so its entrance plays as the cover lifts.
const ARRIVAL_HERO_DELAY = 0.7;

export default function BucketApp() {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  useSmoothScroll(!reduceMotion);
  useLenisScrollTrigger(!reduceMotion);
  const arrived = document.documentElement.dataset.mjArrived === "1";

  return (
    <MotionConfig reducedMotion="user">
      <div className="b-grain" aria-hidden="true" />
      <main>
        <Hero introDelay={arrived ? ARRIVAL_HERO_DELAY : 0} />
        <Overview />
        <EffectBoundary>
          <Summits />
        </EffectBoundary>
        <EffectBoundary>
          <Nordschleife />
        </EffectBoundary>
        <EffectBoundary>
          <Ironman />
        </EffectBoundary>
        <EffectBoundary>
          <Album />
        </EffectBoundary>
        <Outro />
      </main>
      <ChapterRail />
    </MotionConfig>
  );
}
