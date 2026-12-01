"use client";

import PopupVideo from "../../Common/PopupVideo/PopupVideo";
import { useState } from "react";
import { DEFAULT_LANDING_DATA } from "@/lib/landingContent";

function InfographicStepIcon({ icon, index }) {
  const stroke = "#15161C";

  switch (icon) {
    case "infographic-chat":
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
          <path
            d="M11 26c0-7.73 7.16-14 16-14s16 6.27 16 14-7.16 14-16 14c-2.64 0-5.13-.56-7.33-1.56L12 41l2.18-6.06C12.17 32.54 11 29.42 11 26Z"
            fill="#fff"
            stroke={stroke}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="21" cy="26" r="1.9" fill={stroke} />
          <circle cx="27" cy="26" r="1.9" fill={stroke} />
          <circle cx="33" cy="26" r="1.9" fill={stroke} />
          <path
            d="M42.8 25.5c5.78.95 10.2 5.44 10.2 10.85 0 2.66-1.06 5.08-2.8 6.95L52 49l-6.68-2.2c-1.8.65-3.78 1-5.85 1-6.9 0-12.64-4.2-13.8-9.78"
            stroke={stroke}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "infographic-eye":
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
          <path
            d="M6 32s9.5-15 26-15 26 15 26 15-9.5 15-26 15S6 32 6 32Z"
            fill={stroke}
          />
          <circle cx="32" cy="32" r="11" fill="#fff" />
          <circle cx="32" cy="32" r="5.5" fill={stroke} />
          <circle cx="29" cy="29" r="1.8" fill="#fff" />
        </svg>
      );

    case "infographic-puzzle":
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
          {/* Top-left floating piece */}
          <path
            d="M14 14h10.5v3.2a3.2 3.2 0 1 1 0 6.4V27H20a3.2 3.2 0 1 0-6 0h-3V17a3 3 0 0 1 3-3Z"
            transform="rotate(-14 20 20)"
            fill="#fff"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Top-right piece */}
          <path
            d="M35 16h12a2 2 0 0 1 2 2v12h-3.5a3 3 0 1 0-6 0H35v-4.5a3 3 0 1 1 0-6V16Z"
            fill="#fff"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Bottom-left piece */}
          <path
            d="M18 33h14v4.5a3 3 0 1 1 0 6V49H20a2 2 0 0 1-2-2V33Z"
            fill="#fff"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Bottom-right piece */}
          <path
            d="M35 33h4.5a3 3 0 1 1 6 0H49v14a2 2 0 0 1-2 2H35v-5.5a3 3 0 1 0 0-6V33Z"
            fill="#fff"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "infographic-discuss":
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
          {/* Speech bubble */}
          <path
            d="M20 15c0-3.87 5.37-7 12-7s12 3.13 12 7-5.37 7-12 7c-1.8 0-3.5-.23-5.04-.64L22 24l1.15-3.44C21.2 19.2 20 17.22 20 15Z"
            fill="#fff"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="27.5" cy="15" r="1.4" fill={stroke} />
          <circle cx="32" cy="15" r="1.4" fill={stroke} />
          <circle cx="36.5" cy="15" r="1.4" fill={stroke} />
          {/* Left person (filled) */}
          <circle cx="19" cy="32" r="5" fill={stroke} />
          <path
            d="M10 50c0-5.2 3.8-9 9-9s9 3.8 9 9H10Z"
            fill={stroke}
          />
          {/* Right person (outline) */}
          <circle cx="45" cy="32" r="5" fill="#fff" stroke={stroke} strokeWidth="2.2" />
          <path
            d="M36 50c0-5.2 3.8-9 9-9s9 3.8 9 9H36Z"
            fill="#fff"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "infographic-contract":
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
          <rect x="14" y="10" width="26" height="36" rx="2.5" fill="#fff" stroke={stroke} strokeWidth="2.2" />
          <path d="M20 18h14M20 24h14M20 30h8" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <path
            d="M27 40.5l6.2-5.5c1.5-1.3 3.7-1.2 5 .2l7.8 7.6c1.2 1.2 1.1 3.2-.2 4.3l-1.5 1.2c-1.1.9-2.7.8-3.7-.2l-4.6-4.5-4.4 3.8c-1.3 1.1-3.2 1-4.3-.2l-2.3-2.5c-1-1.1-.9-2.8.2-3.8l1.8-.4Z"
            fill="#fff"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M46 33l6 6-4 5-6-6" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
      );

    case "infographic-build":
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
          {/* Growth arrow */}
          <path
            d="M15 26l9-9 5 4 9-9"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M33 12h5v5"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Buildings */}
          <rect x="18" y="30" width="7" height="12" fill="#fff" stroke={stroke} strokeWidth="2" />
          <rect x="27" y="25" width="8" height="17" fill="#fff" stroke={stroke} strokeWidth="2" />
          <rect x="37" y="19" width="9" height="23" fill="#fff" stroke={stroke} strokeWidth="2" />
          <path d="M40 24h3M40 29h3M40 34h3M30 30h2M30 35h2" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          {/* Gear arc */}
          <path
            d="M15 44h34M20 44a12 12 0 0 0 24 0"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M32 54v3M22 51l-2 2M42 51l2 2"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "infographic-handover":
      return (
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" aria-hidden="true">
          {/* House */}
          <path
            d="M27 21l12-10 12 10v13H27V21Z"
            fill="#fff"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M24 23l15-12 15 12" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="36" y="25" width="6" height="9" fill="#fff" stroke={stroke} strokeWidth="2" />
          {/* Hand */}
          <rect x="10" y="36" width="7" height="14" rx="1.5" fill="#fff" stroke={stroke} strokeWidth="2.2" />
          <path
            d="M17 38h10.5c2 0 3.7 1.2 4.3 3l.4 1.2h8.3c2 0 3.5 1.4 3.5 3.2 0 1.4-1 2.7-2.4 3l-12.5 2.7c-1.8.4-3.7.2-5.4-.5L17 48"
            fill="#fff"
            stroke={stroke}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    default:
      if (icon && icon.startsWith("ri-")) {
        return <i className={icon} style={{ fontSize: "34px", color: stroke }} />;
      }
      return (
        <span style={{ fontSize: "24px", fontWeight: 800, color: stroke }}>
          0{index + 1}
        </span>
      );
  }
}

const Process = ({ data }) => {
  const [popup, setPopup] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const processData = data || DEFAULT_LANDING_DATA.process;
  const steps =
    Array.isArray(processData.steps) && processData.steps.length > 0
      ? processData.steps
      : DEFAULT_LANDING_DATA.process.steps;

  const startLabel = processData.startLabel || "Tahap Pemesanan";
  const endLabel = processData.endLabel || "Masa Pemeliharaan / Retensi";

  const openPopup = () => {
    setPopup(true);
    const iframe = document.getElementById("youtube-video");
    if (iframe) {
      iframe.src =
        "https://www.youtube.com/embed/Mp8IXI1kzvQ?si=UQVMsmBriHPfD6Vf";
    }
    setIsActive(true);
    document.body.style.overflow = "hidden";
  };

  // Use classic 3x3 serpentine infographic when we have 7 steps (or first 7 steps + extra)
  const primarySteps = steps.slice(0, 7);
  const extraSteps = steps.slice(7);
  const activeStep = steps[activeStepIdx] || steps[0];

  const renderDesktopStepNode = (stepIdx) => {
    const step = steps[stepIdx];
    if (!step) return <div />;
    const isSelected = activeStepIdx === stepIdx;
    const stepLabel = step.step || `Tahap ${stepIdx + 1}`;
    const numStr = stepIdx + 1 < 10 ? `0${stepIdx + 1}` : `${stepIdx + 1}`;
    return (
      <div
        className={`hb-info-node ${isSelected ? "is-active" : ""}`}
        onMouseEnter={() => setActiveStepIdx(stepIdx)}
        onClick={() => setActiveStepIdx(stepIdx)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") setActiveStepIdx(stepIdx);
        }}
      >
        <div className="hb-info-step-tag">
          <span className="hb-info-tag-pill">{stepLabel}</span>
        </div>
        <div className="hb-info-circle">
          <span className="hb-info-num-badge">{numStr}</span>
          <InfographicStepIcon icon={step.icon} index={stepIdx} />
        </div>
        <div className="hb-info-step-title">{step.title}</div>
      </div>
    );
  };

  return (
    <>
      <section
        className="hb-process-infographic-sec space shape-mockup-wrap background-image"
        data-overlay="title"
        data-opacity="8"
        style={{ backgroundImage: "url('/main-assets/img/bg/process-bg1-1.png')" }}
      >
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          {/* Header Row */}
          <div className="row justify-content-between align-items-center mb-40 gy-3">
            <div className="col-lg-7 col-md-8">
              <div className="title-area content-text-extra-style mb-0">
                <span className="sub-title text-white">
                  <img src="/main-assets/img/icon/section-subtitle-icon.svg" alt="img" />
                  {processData.badge || "ALUR PEMESANAN"}
                </span>
                <h2 className="sec-title text-white">
                  {processData.title || "Tahap Pemesanan & Alur Kerja Halo Bangun"}
                </h2>
                {processData.subtitle && (
                  <p className="text-white mb-0" style={{ opacity: 0.85, marginTop: "8px" }}>
                    {processData.subtitle}
                  </p>
                )}
              </div>
            </div>
            <div className="col-md-auto">
              <div className="sec-btn text-center">
                <a onClick={openPopup} className="play-btn-wrap" style={{ cursor: "pointer" }}>
                  Video Profil
                  <span className="play-btn style2">
                    <i className="ri-play-fill"></i>
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Infographic Board */}
          <div className="hb-infographic-card">
            <div
              className="hb-infographic-bg"
              style={{ backgroundImage: "url('/main-assets/img/bg/process-bg1-1.png')" }}
            />
            <div className="hb-infographic-pattern" aria-hidden="true" />
            <div className="hb-infographic-inner">
              {/* Top Legend Bar */}
              <div className="hb-info-card-topbar">
                <div className="hb-info-card-badge">
                  <span className="hb-info-pulse-dot" />
                  STANDAR ALUR KERJA HALO BANGUN • {steps.length} TAHAP
                </div>
                <div className="hb-info-card-hint">
                  <i className="ri-cursor-line"></i>
                  Klik atau arahkan kursor ke setiap tahap untuk detail
                </div>
              </div>

              {/* Desktop 3x3 Serpentine Flowchart */}
              <div className="d-none d-lg-block">
                <div className="hb-info-desktop-wrap">
                  {/* Connector SVG Overlay */}
                  {primarySteps.length === 7 && (
                    <svg
                      className="hb-info-connectors"
                      viewBox="0 0 900 660"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <marker
                          id="hb-info-arrow"
                          markerWidth="8"
                          markerHeight="8"
                          refX="6.5"
                          refY="4"
                          orient="auto"
                        >
                          <path d="M1,1 L7,4 L1,7 Z" fill="#15161C" />
                        </marker>
                      </defs>

                      {/* Soft light halo paths for clean contrast */}
                      <g stroke="rgba(255,255,255,0.65)" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M 232 92 L 382 92" />
                        <path d="M 516 92 L 682 92" />
                        <path d="M 814 92 L 850 92 Q 868 92 868 110 L 868 294 Q 868 312 850 312 L 818 312" />
                        <path d="M 684 312 L 518 312" />
                        <path d="M 384 312 L 218 312" />
                        <path d="M 86 312 L 50 312 Q 32 312 32 330 L 32 514 Q 32 532 50 532 L 82 532" />
                        <path d="M 216 532 L 382 532" />
                        <path d="M 516 532 L 610 532" />
                      </g>

                      {/* Start -> Tahap 1 */}
                      <path
                        d="M 232 92 L 382 92"
                        stroke="#15161C"
                        strokeWidth="2.4"
                        fill="none"
                        markerEnd="url(#hb-info-arrow)"
                      />
                      {/* Tahap 1 -> Tahap 2 */}
                      <path
                        d="M 516 92 L 682 92"
                        stroke="#15161C"
                        strokeWidth="2.4"
                        fill="none"
                        markerEnd="url(#hb-info-arrow)"
                      />
                      {/* Tahap 2 -> down -> Tahap 3 */}
                      <path
                        d="M 814 92 L 850 92 Q 868 92 868 110 L 868 294 Q 868 312 850 312 L 818 312"
                        stroke="#15161C"
                        strokeWidth="2.4"
                        fill="none"
                        markerEnd="url(#hb-info-arrow)"
                      />
                      {/* Tahap 3 -> Tahap 4 */}
                      <path
                        d="M 684 312 L 518 312"
                        stroke="#15161C"
                        strokeWidth="2.4"
                        fill="none"
                        markerEnd="url(#hb-info-arrow)"
                      />
                      {/* Tahap 4 -> Tahap 5 */}
                      <path
                        d="M 384 312 L 218 312"
                        stroke="#15161C"
                        strokeWidth="2.4"
                        fill="none"
                        markerEnd="url(#hb-info-arrow)"
                      />
                      {/* Tahap 5 -> down -> Tahap 6 */}
                      <path
                        d="M 86 312 L 50 312 Q 32 312 32 330 L 32 514 Q 32 532 50 532 L 82 532"
                        stroke="#15161C"
                        strokeWidth="2.4"
                        fill="none"
                        markerEnd="url(#hb-info-arrow)"
                      />
                      {/* Tahap 6 -> Tahap 7 */}
                      <path
                        d="M 216 532 L 382 532"
                        stroke="#15161C"
                        strokeWidth="2.4"
                        fill="none"
                        markerEnd="url(#hb-info-arrow)"
                      />
                      {/* Tahap 7 -> End */}
                      <path
                        d="M 516 532 L 610 532"
                        stroke="#15161C"
                        strokeWidth="2.4"
                        fill="none"
                        markerEnd="url(#hb-info-arrow)"
                      />
                    </svg>
                  )}

                  {/* 3x3 Serpentine Grid */}
                  <div className="hb-info-grid">
                    {/* Row 1: Start -> Tahap 1 -> Tahap 2 */}
                    <div className="hb-info-milestone hb-info-milestone-start">
                      <div className="hb-info-step-tag" />
                      <div className="hb-info-milestone-pill hb-info-milestone-start-pill">
                        <span className="hb-info-milestone-kicker">
                          <i className="ri-play-circle-fill"></i> MULAI PROSES
                        </span>
                        <span className="hb-info-milestone-label">{startLabel}</span>
                      </div>
                      <div className="hb-info-step-title" />
                    </div>
                    {renderDesktopStepNode(0)}
                    {renderDesktopStepNode(1)}

                    {/* Row 2 (Right to Left): Tahap 5 <- Tahap 4 <- Tahap 3 */}
                    {renderDesktopStepNode(4)}
                    {renderDesktopStepNode(3)}
                    {renderDesktopStepNode(2)}

                    {/* Row 3: Tahap 6 -> Tahap 7 -> End */}
                    {renderDesktopStepNode(5)}
                    {renderDesktopStepNode(6)}
                    <div className="hb-info-milestone hb-info-milestone-end">
                      <div className="hb-info-step-tag" />
                      <div className="hb-info-milestone-pill hb-info-milestone-end-pill">
                        <span className="hb-info-milestone-kicker">
                          <i className="ri-shield-check-fill"></i> GARANSI RESMI
                        </span>
                        <span className="hb-info-milestone-label">{endLabel}</span>
                      </div>
                      <div className="hb-info-step-title" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile & Tablet Sequential Flowchart */}
              <div className="d-lg-none">
                <div className="hb-info-mobile-wrap">
                  <div className="hb-info-mobile-badge">{startLabel}</div>
                  <div className="hb-info-mobile-arrow">
                    <i className="ri-arrow-down-line"></i>
                  </div>

                  {steps.map((step, idx) => {
                    const isSelected = activeStepIdx === idx;
                    const stepLabel = step.step || `Tahap ${idx + 1}`;
                    return (
                      <div key={idx} className="hb-info-mobile-item">
                        <div
                          className={`hb-info-mobile-card ${isSelected ? "is-active" : ""}`}
                          onClick={() => setActiveStepIdx(idx)}
                        >
                          <div className="hb-info-circle hb-info-circle-sm">
                            <InfographicStepIcon icon={step.icon} index={idx} />
                          </div>
                          <div className="hb-info-mobile-meta">
                            <span className="hb-info-mobile-tag">{stepLabel}</span>
                            <h4 className="hb-info-mobile-title">{step.title}</h4>
                            {step.description && (
                              <p className="hb-info-mobile-desc">{step.description}</p>
                            )}
                          </div>
                        </div>
                        <div className="hb-info-mobile-arrow">
                          <i className="ri-arrow-down-line"></i>
                        </div>
                      </div>
                    );
                  })}

                  <div className="hb-info-mobile-badge hb-info-mobile-badge-end">
                    <i className="ri-shield-check-line me-1"></i>
                    {endLabel}
                  </div>
                </div>
              </div>

              {/* Extra Steps if >7 configured in CMS */}
              {extraSteps.length > 0 && (
                <div className="d-none d-lg-flex flex-wrap justify-content-center gap-4 mt-4 pt-3 border-top border-dark border-opacity-10">
                  {extraSteps.map((_, offset) => (
                    <div key={7 + offset} style={{ width: "220px" }}>
                      {renderDesktopStepNode(7 + offset)}
                    </div>
                  ))}
                </div>
              )}

              {/* Active Step Spotlight Panel (Desktop) */}
              {activeStep && (
                <div className="d-none d-lg-flex hb-info-spotlight">
                  <div className="hb-info-spotlight-icon">
                    <InfographicStepIcon icon={activeStep.icon} index={activeStepIdx} />
                  </div>
                  <div className="hb-info-spotlight-body">
                    <div className="hb-info-spotlight-head">
                      <span className="hb-info-detail-pill">
                        {activeStep.step || `Tahap ${activeStepIdx + 1}`} dari {steps.length}
                      </span>
                      <strong className="hb-info-detail-name">{activeStep.title}</strong>
                    </div>
                    <p className="hb-info-detail-desc mb-0">{activeStep.description}</p>
                    <div className="hb-info-spotlight-dots">
                      {steps.map((s, dotIdx) => (
                        <button
                          key={dotIdx}
                          type="button"
                          onClick={() => setActiveStepIdx(dotIdx)}
                          className={`hb-info-dot ${dotIdx === activeStepIdx ? "is-active" : ""}`}
                          aria-label={s.title || `Tahap ${dotIdx + 1}`}
                          title={s.title}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="hb-info-spotlight-actions">
                    <button
                      type="button"
                      className="hb-info-nav-btn"
                      onClick={() =>
                        setActiveStepIdx((prev) => (prev - 1 + steps.length) % steps.length)
                      }
                      aria-label="Tahap Sebelumnya"
                    >
                      <i className="ri-arrow-left-s-line"></i>
                    </button>
                    <button
                      type="button"
                      className="hb-info-nav-btn"
                      onClick={() => setActiveStepIdx((prev) => (prev + 1) % steps.length)}
                      aria-label="Tahap Selanjutnya"
                    >
                      <i className="ri-arrow-right-s-line"></i>
                    </button>
                    <a
                      href="https://wa.me/6282135450404"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hb-info-cta-pill"
                    >
                      <i className="ri-whatsapp-line"></i> Konsultasi
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <PopupVideo
        popup={popup}
        setPopup={setPopup}
        isActive={isActive}
        setIsActive={setIsActive}
      />
    </>
  );
};

export default Process;
