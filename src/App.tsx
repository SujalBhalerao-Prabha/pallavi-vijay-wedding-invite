import React, { useCallback, useEffect, useRef, useState } from 'react';
import { GoldenBeam } from './components/GoldenBeam';
import { ScrollChrome } from './components/ScrollChrome';
import { weddingData } from './data/weddingData';
import { useSceneObserver } from './hooks/useSceneObserver';
import { useScrollProgress } from './hooks/useScrollProgress';
import { prefersReducedMotion } from './lib/utils';
import { CeremoniesSection } from './sections/CeremoniesSection';
import {
  CoverEnvelopeSection,
  type EnvelopePhase,
} from './sections/CoverEnvelopeSection';
import { DateCountdownSection } from './sections/DateCountdownSection';
import { DressCodeSection } from './sections/DressCodeSection';
import { EventTimelineSection } from './sections/EventTimelineSection';
import { HeroIntroductionSection } from './sections/HeroIntroductionSection';
import { LocationSection } from './sections/LocationSection';
import { PersonalizedInviteSection } from './sections/PersonalizedInviteSection';
import { RsvpSection } from './sections/RsvpSection';
import { ScratchCardSection } from './sections/ScratchCardSection';
import { WelcomeLetterSection } from './sections/WelcomeLetterSection';

export const App: React.FC = () => {
  const [envelopePhase, setEnvelopePhase] = useState<EnvelopePhase>('sealed');
  const [reducedMotion, setReducedMotion] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  const progressRef = useRef<HTMLDivElement | null>(null);
  const topbarRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);

  useSceneObserver(true);
  useScrollProgress({ progress: progressRef, topbar: topbarRef }, true);

  const clearSequenceTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = reducedMotion ? 'true' : 'false';
  }, [reducedMotion]);

  useEffect(() => clearSequenceTimers, [clearSequenceTimers]);

  const handleTriggerOpen = useCallback(() => {
    if (envelopePhase !== 'sealed') return;
    clearSequenceTimers();

    if (reducedMotion || prefersReducedMotion()) {
      setEnvelopePhase('illuminated');
      return;
    }

    // Scene 2a (0.0s - 0.75s): Wax seal ignites, radial golden light & sparks emerge
    setEnvelopePhase('igniting');

    // Scene 2b (0.75s - 1.55s): Wax seal fractures & releases; top flap unlatches
    timersRef.current.push(
      window.setTimeout(() => {
        setEnvelopePhase('releasing');
      }, 750),
    );

    // Scene 3 (1.55s - 2.8s): 3D envelope opens backward, side flaps flex, interior gold illuminates
    timersRef.current.push(
      window.setTimeout(() => {
        setEnvelopePhase('unfolding');
      }, 1550),
    );

    // Scene 4 (2.8s - 4.65s): Champagne card emerges smoothly showing PALLAVI & VIJAY
    timersRef.current.push(
      window.setTimeout(() => {
        setEnvelopePhase('emerging');
      }, 2800),
    );

    // Scene 5 (4.65s - 6.95s): Volumetric sunlight beams, card dissolves into gold particles, petals sweep camera
    timersRef.current.push(
      window.setTimeout(() => {
        setEnvelopePhase('sunburst');
      }, 4650),
    );

    // Scene 6 (6.95s+): Complete Golden Mandap reveal with gentle ambient motion & welcome text
    timersRef.current.push(
      window.setTimeout(() => {
        setEnvelopePhase('illuminated');
      }, 6950),
    );
  }, [envelopePhase, clearSequenceTimers, reducedMotion]);

  const handleReplayEnvelope = useCallback(() => {
    clearSequenceTimers();
    setEnvelopePhase('sealed');
  }, [clearSequenceTimers]);

  return (
    <div className="invitation-page">
      <GoldenBeam
        on
        dim={envelopePhase === 'sunburst' || envelopePhase === 'illuminated'}
      />

      <ScrollChrome
        progressRef={progressRef}
        topbarRef={topbarRef}
        monogram={weddingData.couple.monogram}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
        onReplayEnvelope={handleReplayEnvelope}
      />

      <main className="invitation-main">
        <CoverEnvelopeSection
          couple={weddingData.couple}
          weddingDateText={weddingData.weddingDate.formattedDate}
          phase={envelopePhase}
          onTriggerOpen={handleTriggerOpen}
          onReplay={handleReplayEnvelope}
          reducedMotion={reducedMotion}
        />

        <HeroIntroductionSection
          couple={weddingData.couple}
          weddingDateFormatted={weddingData.weddingDate.formattedDate}
          envelopeOpened={
            envelopePhase === 'sunburst' || envelopePhase === 'illuminated'
          }
          reducedMotion={reducedMotion}
        />

        <WelcomeLetterSection
          letter={weddingData.welcomeLetter}
          couple={weddingData.couple}
        />

        <ScratchCardSection
          weddingDate={weddingData.weddingDate}
          reducedMotion={reducedMotion}
        />

        <DateCountdownSection
          weddingDate={weddingData.weddingDate}
          reducedMotion={reducedMotion}
        />

        <EventTimelineSection ceremonies={weddingData.ceremonies} />

        <CeremoniesSection ceremonies={weddingData.ceremonies} />

        <LocationSection venue={weddingData.venue} />

        <DressCodeSection dressCode={weddingData.dressCode} />

        <PersonalizedInviteSection
          template={weddingData.personalInvitationTemplate}
          sampleGuest={weddingData.sampleGuestInvitation}
          ceremonies={weddingData.ceremonies}
        />

        <RsvpSection
          rsvp={weddingData.rsvp}
          couple={weddingData.couple}
          reducedMotion={reducedMotion}
        />
      </main>
    </div>
  );
};

export default App;
