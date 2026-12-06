import React, { useCallback, useEffect, useRef, useState } from 'react';
import { GoldenBeam } from './components/GoldenBeam';
import { ScrollChrome } from './components/ScrollChrome';
import { weddingData, type GuestInvitationRecord } from './data/weddingData';
import { useSceneObserver } from './hooks/useSceneObserver';
import { useScrollProgress } from './hooks/useScrollProgress';
import { fetchGuestByToken, resolveGuestFromUrl } from './lib/guestInvite';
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

  const [initialResolved] = useState(() =>
    resolveGuestFromUrl(weddingData.sampleGuestInvitation),
  );
  const [activeGuest, setActiveGuest] = useState<GuestInvitationRecord>(
    initialResolved.guest,
  );
  const [isPersonalizedFromUrl, setIsPersonalizedFromUrl] = useState<boolean>(
    initialResolved.isPersonalizedFromUrl,
  );
  const [showAllCeremonies, setShowAllCeremonies] = useState<boolean>(false);

  const progressRef = useRef<HTMLDivElement | null>(null);
  const topbarRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const openingLockRef = useRef(false);

  useSceneObserver(true);
  useScrollProgress({ progress: progressRef, topbar: topbarRef }, true);

  // Sync system prefers-reduced-motion changes dynamically
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Optional backend guest resolution when VITE_GUEST_API_URL is configured
  useEffect(() => {
    if (!initialResolved.isPersonalizedFromUrl) return;
    let active = true;
    fetchGuestByToken(
      initialResolved.guest.inviteToken,
      initialResolved.guest,
    ).then((remote) => {
      if (active && remote) {
        setActiveGuest(remote);
        setIsPersonalizedFromUrl(true);
      }
    });
    return () => {
      active = false;
    };
  }, [initialResolved]);

  const clearSequenceTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    document.documentElement.dataset.reducedMotion = reducedMotion ? 'true' : 'false';
  }, [reducedMotion]);

  useEffect(() => clearSequenceTimers, [clearSequenceTimers]);

  const handleTriggerOpen = useCallback(() => {
    if (envelopePhase !== 'sealed' || openingLockRef.current) return;
    openingLockRef.current = true;
    clearSequenceTimers();

    if (reducedMotion || prefersReducedMotion()) {
      setEnvelopePhase('illuminated');
      return;
    }

    setEnvelopePhase('igniting');

    timersRef.current.push(
      window.setTimeout(() => setEnvelopePhase('releasing'), 750),
      window.setTimeout(() => setEnvelopePhase('unfolding'), 1550),
      window.setTimeout(() => setEnvelopePhase('emerging'), 2800),
      window.setTimeout(() => setEnvelopePhase('sunburst'), 4650),
      window.setTimeout(() => setEnvelopePhase('illuminated'), 6950),
    );
  }, [envelopePhase, clearSequenceTimers, reducedMotion]);

  const handleReplayEnvelope = useCallback(() => {
    clearSequenceTimers();
    openingLockRef.current = false;
    setEnvelopePhase('sealed');
  }, [clearSequenceTimers]);

  const visibleCeremonies =
    isPersonalizedFromUrl && !showAllCeremonies
      ? weddingData.ceremonies.filter((c) =>
          activeGuest.invitedCeremonyIds.includes(c.id),
        )
      : weddingData.ceremonies;

  return (
    <div className="invitation-page">
      <GoldenBeam
        on
        dim={envelopePhase === 'sunburst' || envelopePhase === 'illuminated'}
      />

      <ScrollChrome
        progressRef={progressRef}
        topbarRef={topbarRef}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion((prev) => !prev)}
        onReplayEnvelope={handleReplayEnvelope}
      />

      <main className="invitation-main">
        <CoverEnvelopeSection
          couple={weddingData.couple}
          phase={envelopePhase}
          onTriggerOpen={handleTriggerOpen}
          onReplay={handleReplayEnvelope}
          reducedMotion={reducedMotion}
        />

        <HeroIntroductionSection
          couple={weddingData.couple}
          envelopeOpened={
            envelopePhase === 'sunburst' || envelopePhase === 'illuminated'
          }
          reducedMotion={reducedMotion}
        />

        <WelcomeLetterSection />

        <ScratchCardSection
          weddingDate={weddingData.weddingDate}
          reducedMotion={reducedMotion}
        />

        <DateCountdownSection
          weddingDate={weddingData.weddingDate}
          reducedMotion={reducedMotion}
        />

        <EventTimelineSection ceremonies={visibleCeremonies} />

        <CeremoniesSection
          ceremonies={visibleCeremonies}
          isFilteredByGuest={isPersonalizedFromUrl && !showAllCeremonies}
          hasMoreCeremonies={
            isPersonalizedFromUrl &&
            visibleCeremonies.length < weddingData.ceremonies.length
          }
          onShowAllCeremonies={() => setShowAllCeremonies(true)}
        />

        <LocationSection venue={weddingData.venue} weddingDate={weddingData.weddingDate} />

        <DressCodeSection dressCode={weddingData.dressCode} />

        <PersonalizedInviteSection
          template={weddingData.personalInvitationTemplate}
          activeGuest={activeGuest}
          isPersonalizedFromUrl={isPersonalizedFromUrl}
          inviteUrl={initialResolved.inviteUrl}
          ceremonies={weddingData.ceremonies}
        />

        <RsvpSection
          activeGuest={activeGuest}
          reducedMotion={reducedMotion}
        />
      </main>
    </div>
  );
};

export default App;
