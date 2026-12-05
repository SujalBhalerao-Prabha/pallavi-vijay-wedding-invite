import React from 'react';
import { weddingData } from './data/weddingData';
import { CoverEnvelopeSection } from './sections/CoverEnvelopeSection';
import { HeroIntroductionSection } from './sections/HeroIntroductionSection';
import { ScratchCardSection } from './sections/ScratchCardSection';
import { DateCountdownSection } from './sections/DateCountdownSection';
import { EventTimelineSection } from './sections/EventTimelineSection';
import { CeremoniesSection } from './sections/CeremoniesSection';
import { LocationSection } from './sections/LocationSection';
import { DressCodeSection } from './sections/DressCodeSection';
import { PersonalizedInviteSection } from './sections/PersonalizedInviteSection';
import { RsvpSection } from './sections/RsvpSection';

export const App: React.FC = () => (
  <div className="invitation-page">
    <main className="invitation-main">
      <CoverEnvelopeSection couple={weddingData.couple} />
      <HeroIntroductionSection couple={weddingData.couple} />
      <ScratchCardSection weddingDate={weddingData.weddingDate} />
      <DateCountdownSection weddingDate={weddingData.weddingDate} />
      <EventTimelineSection ceremonies={weddingData.ceremonies} />
      <CeremoniesSection ceremonies={weddingData.ceremonies} />
      <LocationSection venue={weddingData.venue} />
      <DressCodeSection dressCode={weddingData.dressCode} />
      <PersonalizedInviteSection
        template={weddingData.personalInvitationTemplate}
        sampleGuest={weddingData.sampleGuestInvitation}
        ceremonies={weddingData.ceremonies}
      />
      <RsvpSection rsvp={weddingData.rsvp} couple={weddingData.couple} />
    </main>
  </div>
);

export default App;
