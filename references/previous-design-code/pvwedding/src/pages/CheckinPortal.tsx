import { useEffect, useRef, useState } from "react";
import { fetchGuestsList, performCheckinApi } from "@/lib/api";
import type { GuestItem } from "@/lib/api";

interface Props {
  onBackToSite: () => void;
}

/**
 * Part 8 — Mobile-first QR Code & Digital Guest Check-in Portal (/checkin).
 * Supports mobile camera scanning (BarcodeDetector API where supported) +
 * instant Guest ID / QR payload verification, duplicate check-in prevention,
 * and real-time event-wise attendance statistics.
 */
export function CheckinPortal({ onBackToSite }: Props) {
  const [guests, setGuests] = useState<GuestItem[]>([]);
  const [eventKey, setEventKey] = useState("vivah");
  const [staffName, setStaffName] = useState("Royal Gate Desk");
  const [lookupInput, setLookupInput] = useState("");
  const [searchFilter, setSearchFilter] = useState("");
  const [banner, setBanner] = useState<{ kind: "ok" | "warn" | "err"; text: string } | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const refresh = async () => {
    const list = await fetchGuestsList();
    setGuests(list);
  };

  useEffect(() => {
    void refresh();
  }, []);

  useEffect(() => {
    if (!cameraActive) return;
    let stream: MediaStream | null = null;
    let timer = 0;

    navigator.mediaDevices
      ?.getUserMedia({ video: { facingMode: "environment" } })
      .then((s) => {
        stream = s;
        if (videoRef.current) {
          videoRef.current.srcObject = s;
          void videoRef.current.play();
        }
        const DetectorCtor = (window as unknown as { BarcodeDetector?: new (opts: { formats: string[] }) => { detect: (el: HTMLVideoElement) => Promise<{ rawValue: string }[]> } }).BarcodeDetector;
        if (DetectorCtor) {
          const detector = new DetectorCtor({ formats: ["qr_code"] });
          timer = window.setInterval(async () => {
            if (!videoRef.current) return;
            try {
              const codes = await detector.detect(videoRef.current);
              if (codes[0]?.rawValue) {
                setCameraActive(false);
                void handleVerify(codes[0].rawValue);
              }
            } catch {
              /* ignore frame error */
            }
          }, 500);
        }
      })
      .catch(() => {
        setBanner({
          kind: "warn",
          text: "Camera access unavailable in this browser environment. Use instant QR/Guest ID lookup below."
        });
        setCameraActive(false);
      });

    return () => {
      if (timer) window.clearInterval(timer);
      stream?.getTracks().forEach((tr) => tr.stop());
    };
  }, [cameraActive]);

  const handleVerify = async (codeOrQr: string) => {
    const cleanCode = codeOrQr.trim();
    if (!cleanCode) return;

    const res = await performCheckinApi({
      qrPayload: cleanCode.includes("|") ? cleanCode : undefined,
      guestCode: !cleanCode.includes("|") ? cleanCode : undefined,
      eventKey,
      verifiedBy: staffName
    });

    setBanner({
      kind: res.ok ? "ok" : res.status === "duplicate_checkin" ? "warn" : "err",
      text: res.message
    });
    setLookupInput("");
    await refresh();
  };

  const totalExpected = guests
    .filter((g) => g.rsvpStatus === "confirmed" || g.rsvpStatus === "maybe")
    .reduce((s, g) => s + Math.max(1, g.accompanyingGuests), 0);
  const checkedInGuests = guests.filter((g) => g.checkedIn);
  const notCheckedInCount = Math.max(0, guests.filter((g) => g.rsvpStatus === "confirmed").length - checkedInGuests.length);

  const filteredGuests = guests.filter((g) => {
    const q = searchFilter.trim().toLowerCase();
    if (!q) return true;
    return (
      g.fullName.toLowerCase().includes(q) ||
      g.familyName.toLowerCase().includes(q) ||
      g.guestCode.toLowerCase().includes(q)
    );
  });

  return (
    <div style={{ minHeight: "100svh", background: "var(--royal-black)", padding: "28px 18px" }}>
      <div className="wrap">
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 14,
            marginBottom: 28
          }}
        >
          <div>
            <p className="kicker">PALLAVI &amp; VIJAY · 10 FEBRUARY 2027</p>
            <h1 className="scene-title" style={{ fontSize: "clamp(1.4rem, 5vw, 2.2rem)" }}>
              QR CODE &amp; DIGITAL GUEST CHECK-IN
            </h1>
          </div>
          <button type="button" className="ghost-btn" onClick={onBackToSite}>
            ← Back to Invitation
          </button>
        </div>

        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="k-lbl">Total Expected Attendees</div>
            <div className="k-val">{totalExpected}</div>
          </div>
          <div className="kpi-card">
            <div className="k-lbl">Guests Checked In</div>
            <div className="k-val" style={{ color: "#9AE6B4" }}>
              {checkedInGuests.length}
            </div>
          </div>
          <div className="kpi-card">
            <div className="k-lbl">Confirmed Pending Arrival</div>
            <div className="k-val" style={{ color: "#FBD38D" }}>
              {notCheckedInCount}
            </div>
          </div>
          <div className="kpi-card">
            <div className="k-lbl">Active Ceremony</div>
            <div className="k-val" style={{ fontSize: "1.3rem", textTransform: "uppercase" }}>
              {eventKey}
            </div>
          </div>
        </div>

        <div className="palace-card" style={{ marginBottom: 28 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16
            }}
          >
            <div className="field" style={{ marginBottom: 0 }}>
              <label>Ceremony Check-In Gate</label>
              <select value={eventKey} onChange={(e) => setEventKey(e.target.value)}>
                <option value="haldi">01 · Haldi (हळद)</option>
                <option value="mehndi">02 · Mehndi (मेहंदी)</option>
                <option value="sangeet">03 · Sangeet (संगीत)</option>
                <option value="reception">04 · Reception (स्वागत समारंभ)</option>
                <option value="vivah">05 · Vivah Sohala (विवाह सोहळा)</option>
              </select>
            </div>
            <div className="field" style={{ marginBottom: 0 }}>
              <label>Authorized Staff Name</label>
              <input value={staffName} onChange={(e) => setStaffName(e.target.value)} />
            </div>
            <div className="field" style={{ marginBottom: 0 }}>
              <label>Scan / Enter QR Payload or Guest ID</label>
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  value={lookupInput}
                  placeholder="e.g. GUEST-1024 or PV2027|GUEST-1024|..."
                  onChange={(e) => setLookupInput(e.target.value)}
                />
                <button
                  type="button"
                  className="gold-btn"
                  style={{ padding: "0 20px" }}
                  onClick={() => void handleVerify(lookupInput)}
                >
                  Verify
                </button>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 18, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button
              type="button"
              className="ghost-btn"
              onClick={() => setCameraActive((c) => !c)}
            >
              {cameraActive ? "Stop Mobile Camera Scanner" : "Open Mobile Camera QR Scanner"}
            </button>
          </div>

          {cameraActive ? (
            <div style={{ marginTop: 16, maxWidth: 360 }}>
              <video
                ref={videoRef}
                style={{ width: "100%", border: "1px solid var(--champagne-gold)" }}
                muted
                playsInline
              />
            </div>
          ) : null}

          {banner ? (
            <div
              className={`badge ${banner.kind}`}
              style={{ marginTop: 16, padding: "10px 14px", fontSize: "0.75rem" }}
            >
              {banner.text}
            </div>
          ) : null}
        </div>

        <div className="palace-card">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              marginBottom: 16
            }}
          >
            <h2 className="kicker" style={{ margin: 0 }}>
              MANUAL GUEST VERIFICATION &amp; REAL-TIME ATTENDANCE FEED
            </h2>
            <input
              style={{
                padding: "8px 12px",
                background: "rgba(8,7,6,0.8)",
                border: "1px solid rgba(214,184,117,0.3)",
                color: "var(--ivory-bright)"
              }}
              placeholder="Search guest or family…"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
            />
          </div>

          <table className="luxury-table">
            <thead>
              <tr>
                <th>Guest ID</th>
                <th>Guest &amp; Family</th>
                <th>Category</th>
                <th>Guests</th>
                <th>RSVP</th>
                <th>Check-In Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredGuests.map((g) => (
                <tr key={g.id}>
                  <td>{g.guestCode}</td>
                  <td>
                    <strong>{g.fullName}</strong> ({g.familyName} Family)
                  </td>
                  <td>{g.category}</td>
                  <td>{g.accompanyingGuests}</td>
                  <td>
                    <span className={`badge ${g.rsvpStatus === "confirmed" ? "ok" : "warn"}`}>
                      {g.rsvpStatus}
                    </span>
                  </td>
                  <td>
                    {g.checkedIn ? (
                      <span className="badge ok">
                        Checked In ({g.checkedInEvent ?? "vivah"})
                      </span>
                    ) : (
                      <span className="badge warn">Not Checked In</span>
                    )}
                  </td>
                  <td>
                    <button
                      type="button"
                      className="ghost-btn"
                      style={{ padding: "6px 12px" }}
                      disabled={g.checkedIn && g.checkedInEvent === eventKey}
                      onClick={() => void handleVerify(g.guestCode)}
                    >
                      {g.checkedIn && g.checkedInEvent === eventKey ? "Verified" : "Check In Now"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
