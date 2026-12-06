import { useCallback, useEffect, useRef, useState } from "react";

import { GoldenBeam } from "@/components/GoldenBeam";
import { Loader } from "@/components/Loader";
import { Menu } from "@/components/Menu";
import { MusicPlayer } from "@/components/MusicPlayer";
import { AiAssistant } from "@/components/AiAssistant";
import { Opening } from "@/components/Opening";
import { TopBar } from "@/components/TopBar";
import { Welcome } from "@/components/Welcome";

import { useSceneObserver } from "@/hooks/useSceneObserver";
import { useScrollProgress } from "@/hooks/useScrollProgress";

import { Hero } from "@/sections/Hero";
import { TwoFamilies } from "@/sections/TwoFamilies";
import { TwoHearts } from "@/sections/TwoHearts";
import { NewBeginning } from "@/sections/NewBeginning";
import { DateReveal } from "@/sections/DateReveal";
import { Bride } from "@/sections/Bride";
import { Groom } from "@/sections/Groom";
import { Together } from "@/sections/Together";
import { Blessings } from "@/sections/Blessings";
import { EventJourney } from "@/sections/EventJourney";
import { Venue } from "@/sections/Venue";
import { Countdown } from "@/sections/Countdown";
import { Gallery } from "@/sections/Gallery";
import { Invitation } from "@/sections/Invitation";
import { Rsvp } from "@/sections/Rsvp";
import { Wishes } from "@/sections/Wishes";
import { Share } from "@/sections/Share";
import { Final } from "@/sections/Final";

import { AdminDashboard } from "@/pages/AdminDashboard";
import { CheckinPortal } from "@/pages/CheckinPortal";

type ActiveView = "site" | "checkin" | "admin";

function detectInitialView(): ActiveView {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path.startsWith("/admin") || hash.startsWith("#/admin")) return "admin";
  if (path.startsWith("/checkin") || hash.startsWith("#/checkin")) return "checkin";
  return "site";
}

/**
 * The whole invitation is one scroll, enriched with the Floating AI Wedding
 * Assistant, Personalized Invitation Welcome (/invite/:token), Mobile QR
 * Check-In Portal (/checkin), and 15-Module Admin Control Panel (/admin).
 */
export function App() {
  const [view, setView] = useState<ActiveView>(detectInitialView);
  const [loaded, setLoaded] = useState(false);
  const [entered, setEntered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const progressRef = useRef<HTMLDivElement | null>(null);
  const topbarRef = useRef<HTMLDivElement | null>(null);
  const heroBgRef = useRef<HTMLDivElement>(null);

  useSceneObserver(entered && view === "site");
  useScrollProgress(
    { progress: progressRef, topbar: topbarRef, heroLayer: heroBgRef },
    entered && view === "site"
  );

  useEffect(() => {
    if (view !== "site") {
      document.body.classList.remove("locked");
    }
  }, [view]);

  const onEnter = useCallback(() => {
    document.body.classList.remove("locked");
    setEntered(true);
  }, []);

  const onLoaded = useCallback(() => {
    if (view === "site") {
      document.body.classList.add("locked");
    }
    setLoaded(true);
  }, [view]);

  if (view === "admin") {
    return (
      <AdminDashboard
        onBackToSite={() => {
          setEntered(true);
          setView("site");
        }}
        onOpenCheckin={() => setView("checkin")}
      />
    );
  }

  if (view === "checkin") {
    return (
      <CheckinPortal
        onBackToSite={() => {
          setEntered(true);
          setView("site");
        }}
      />
    );
  }

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <GoldenBeam on={loaded} dim={entered} />

      <Loader onDone={onLoaded} />
      <Opening start={loaded} onEnter={onEnter} />
      <Welcome />

      <main
        id="site"
        style={{
          opacity: entered ? 1 : 0,
          visibility: entered ? "visible" : "hidden",
          transition: "opacity 1.4s var(--ease) .35s"
        }}
      >
        <div className="progress" ref={progressRef} />
        <TopBar ref={topbarRef} onOpenMenu={() => setMenuOpen(true)} />
        <Menu
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
          onNavigateView={(nextView) => setView(nextView)}
        />

        <Hero bgRef={heroBgRef} />
        <TwoFamilies />
        <TwoHearts />
        <NewBeginning />
        <DateReveal />
        <Bride />
        <Groom />
        <Together />
        <Blessings />
        <EventJourney />
        <Venue />
        <Countdown />
        <Gallery />
        <Invitation />
        <Rsvp />
        <Wishes />
        <Share />
        <Final />
      </main>

      {entered ? (
        <>
          <AiAssistant />
          <MusicPlayer />
        </>
      ) : null}
    </>
  );
}
