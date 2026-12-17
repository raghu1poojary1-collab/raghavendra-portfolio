"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ChevronLeft, ChevronRight, ExternalLink, Grid2X2, Layers, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { recognitionItems, type RecognitionGroup, type RecognitionItem } from "@/data/recognition";
import { FadeIn } from "@/components/motion/fade-in";

type FilterOption = "All" | RecognitionGroup;
const FILTER_OPTIONS: FilterOption[] = ["All", "AI & Data", "Backend & Cloud", "Security & IT"];

function getCircularOffset(index: number, activeIndex: number, total: number) {
  let diff = index - activeIndex;
  if (total > 2) {
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
  }
  return diff;
}

function getCoverflowPose(offset: number) {
  const abs = Math.abs(offset);
  if (abs === 0) {
    return {
      x: "0%",
      y: "0%",
      scale: 1,
      rotate: 0,
      opacity: 1,
      zIndex: 30,
      visible: true,
    };
  }
  if (abs === 1) {
    return {
      x: `${offset * 78}%`,
      y: "4%",
      scale: 0.87,
      rotate: offset * 6,
      opacity: 0.92,
      zIndex: 20,
      visible: true,
    };
  }
  if (abs === 2) {
    return {
      x: `${offset * 72}%`,
      y: "9%",
      scale: 0.74,
      rotate: offset * 9,
      opacity: 0.62,
      zIndex: 10,
      visible: true,
    };
  }
  return {
    x: `${Math.sign(offset) * 145}%`,
    y: "14%",
    scale: 0.64,
    rotate: Math.sign(offset) * 12,
    opacity: 0,
    zIndex: 1,
    visible: false,
  };
}

function DeckCard({
  item,
  offset,
  isInView,
  onSelect,
  onOpen,
  onSwipe,
}: {
  item: RecognitionItem;
  offset: number;
  isInView: boolean;
  onSelect: () => void;
  onOpen: () => void;
  onSwipe: (dir: -1 | 1) => void;
}) {
  const reducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLButtonElement>(null);
  const isCenter = offset === 0;
  const pose = getCoverflowPose(offset);

  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(50);
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 240, damping: 24 });
  const tiltY = useSpring(rawTiltY, { stiffness: 240, damping: 24 });
  const sheen = useMotionTemplate`radial-gradient(circle at ${pointerX}% ${pointerY}%, rgba(255, 255, 255, 0.34), transparent 58%)`;
  const [hovered, setHovered] = useState(false);

  function handlePointerMove(event: React.PointerEvent<HTMLButtonElement>) {
    if (!isCenter || reducedMotion || event.pointerType !== "mouse") return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (event.clientX - rect.left) / rect.width;
    const ny = (event.clientY - rect.top) / rect.height;
    pointerX.set(nx * 100);
    pointerY.set(ny * 100);
    rawTiltY.set((nx - 0.5) * 11);
    rawTiltX.set((0.5 - ny) * 10);
  }

  function handlePointerLeave() {
    setHovered(false);
    rawTiltX.set(0);
    rawTiltY.set(0);
  }

  return (
    <motion.button
      ref={cardRef}
      type="button"
      className={`recognition-card${isCenter ? " is-center" : " is-side"}`}
      aria-label={isCenter ? `Open ${item.title}` : `Focus ${item.title}`}
      aria-hidden={!pose.visible || undefined}
      tabIndex={pose.visible ? 0 : -1}
      data-cursor={isCenter ? "OPEN" : "FOCUS"}
      onClick={() => {
        if (isCenter) onOpen();
        else onSelect();
      }}
      onPointerEnter={() => isCenter && setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      drag={isCenter && !reducedMotion ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.22}
      onDragEnd={(_, info) => {
        if (info.offset.x < -45 || info.velocity.x < -300) onSwipe(1);
        else if (info.offset.x > 45 || info.velocity.x > 300) onSwipe(-1);
      }}
      initial={false}
      animate={
        isInView
          ? {
              x: pose.x,
              y: pose.y,
              scale: isCenter && hovered ? 1.03 : pose.scale,
              rotate: pose.rotate,
              opacity: pose.opacity,
            }
          : { opacity: 0, y: 36, scale: 0.9 }
      }
      transition={{
        type: "spring",
        stiffness: 230,
        damping: 25,
        mass: 0.85,
      }}
      style={{
        zIndex: pose.zIndex,
        pointerEvents: pose.visible ? "auto" : "none",
        rotateX: isCenter && !reducedMotion ? tiltX : 0,
        rotateY: isCenter && !reducedMotion ? tiltY : 0,
        transformPerspective: 1100,
        boxShadow: isCenter
          ? "0 2.8rem 5.5rem rgba(13, 13, 13, 0.28)"
          : "0 1.4rem 3rem rgba(13, 13, 13, 0.14)",
      }}
    >
      <motion.span
        className="recognition-card-sheen"
        style={{ background: sheen, opacity: isCenter && hovered ? 1 : 0 }}
        aria-hidden="true"
      />
      <div className="recognition-card-top">
        <span>{item.category}</span>
        <span>{item.date}</span>
      </div>
      <h3>{item.shortTitle}</h3>
      <div className="recognition-image">
        <Image src={item.image} alt={`${item.title} certificate preview`} fill sizes="(max-width: 820px) 78vw, 24vw" />
      </div>
      <div className="recognition-card-bottom">
        <span>{item.institutionShort}</span>
        <span>{isCenter ? "Open ↗" : "Select →"}</span>
      </div>
    </motion.button>
  );
}

function GridCard({
  item,
  index,
  onOpen,
}: {
  item: RecognitionItem;
  index: number;
  onOpen: () => void;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.button
      layout
      type="button"
      className="recognition-card recognition-card-grid"
      onClick={onOpen}
      data-cursor="OPEN"
      aria-label={`Open ${item.title}`}
      initial={reducedMotion ? false : { opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={reducedMotion ? undefined : { y: -6, scale: 1.015 }}
      transition={{ duration: 0.28, delay: index * 0.03 }}
    >
      <div className="recognition-card-top">
        <span>{item.category}</span>
        <span>{item.date}</span>
      </div>
      <h3>{item.shortTitle}</h3>
      <div className="recognition-image">
        <Image src={item.image} alt={`${item.title} certificate preview`} fill sizes="(max-width: 820px) 78vw, 24vw" />
      </div>
      <div className="recognition-card-bottom">
        <span>{item.institutionShort}</span>
        <span>View ↗</span>
      </div>
    </motion.button>
  );
}

function RecognitionDialog({
  item,
  currentIndex,
  total,
  onPrev,
  onNext,
  onClose,
}: {
  item: RecognitionItem;
  currentIndex: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onPrev();
      if (event.key === "ArrowRight") onNext();
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])'),
        ).filter((element) => !element.hasAttribute("disabled"));
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      className="recognition-dialog-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) onClose();
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        ref={dialogRef}
        className="recognition-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="recognition-dialog-title"
        initial={{ opacity: 0, y: 28, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.97 }}
        transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.42 }}
      >
        <button ref={closeRef} type="button" className="dialog-close" onClick={onClose} aria-label="Close recognition viewer">
          <X />
        </button>
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            className="dialog-visual"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.24 }}
          >
            <Image src={item.image} alt={`${item.title} certificate`} fill sizes="(max-width: 820px) 94vw, 58vw" priority />
          </motion.div>
        </AnimatePresence>
        <div className="dialog-copy">
          <div className="dialog-meta-bar">
            <p className="label">
              Credential {String(currentIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </p>
            <div className="dialog-nav-buttons">
              <button type="button" onClick={onPrev} aria-label="Previous certificate">
                <ChevronLeft size={16} />
              </button>
              <button type="button" onClick={onNext} aria-label="Next certificate">
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
          <h3 id="recognition-dialog-title">{item.title}</h3>
          <dl>
            <div>
              <dt>Achievement</dt>
              <dd>{item.achievement}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{item.category}</dd>
            </div>
            <div>
              <dt>Institution</dt>
              <dd>{item.institution}</dd>
            </div>
            <div>
              <dt>Date</dt>
              <dd>{item.date}</dd>
            </div>
          </dl>
          <p>{item.event}</p>
          {item.credentialUrl && (
            <a href={item.credentialUrl} target="_blank" rel="noreferrer">
              View credential <ExternalLink size={15} />
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function RecognitionSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const [filter, setFilter] = useState<FilterOption>("All");
  const [viewMode, setViewMode] = useState<"deck" | "grid">("deck");
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stageRef, { once: true, amount: 0.2 });

  const filteredItems = useMemo(
    () => (filter === "All" ? recognitionItems : recognitionItems.filter((item) => item.group === filter)),
    [filter],
  );

  const safeFocusedIndex = filteredItems.length ? focusedIndex % filteredItems.length : 0;
  const activeItem = filteredItems[safeFocusedIndex] ?? null;

  const selectedIndex = useMemo(
    () => (selectedId ? filteredItems.findIndex((item) => item.id === selectedId) : -1),
    [filteredItems, selectedId],
  );
  const selectedItem = selectedIndex >= 0 ? filteredItems[selectedIndex] : null;

  const stepDeck = useCallback(
    (direction: -1 | 1) => {
      if (!filteredItems.length) return;
      setFocusedIndex((prev) => (prev + direction + filteredItems.length) % filteredItems.length);
    },
    [filteredItems.length],
  );

  const handleModalPrev = useCallback(() => {
    if (selectedIndex < 0 || !filteredItems.length) return;
    const prevIdx = (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
    setSelectedId(filteredItems[prevIdx].id);
    setFocusedIndex(prevIdx);
  }, [filteredItems, selectedIndex]);

  const handleModalNext = useCallback(() => {
    if (selectedIndex < 0 || !filteredItems.length) return;
    const nextIdx = (selectedIndex + 1) % filteredItems.length;
    setSelectedId(filteredItems[nextIdx].id);
    setFocusedIndex(nextIdx);
  }, [filteredItems, selectedIndex]);

  return (
    <section id="certificates" className="recognition-section">
      <div className="section-kicker">
        <span>06</span>
        <span>Verified credentials</span>
      </div>
      <FadeIn className="recognition-heading">
        <p className="label">{recognitionItems.length} verified certificates &amp; simulations</p>
        <h2>
          CERTIFICATE
          <br />
          COLLECTION
        </h2>
        <p>Click any side card, use the arrows or quick selector below, or switch to Grid view.</p>
      </FadeIn>

      <div className="recognition-toolbar" role="toolbar" aria-label="Certificate filters and layout controls">
        <div className="recognition-filters">
          {FILTER_OPTIONS.map((option) => {
            const count =
              option === "All"
                ? recognitionItems.length
                : recognitionItems.filter((item) => item.group === option).length;
            const isSelected = filter === option;
            return (
              <button
                key={option}
                type="button"
                className={`recognition-filter-btn${isSelected ? " is-active" : ""}`}
                onClick={() => {
                  setFilter(option);
                  setFocusedIndex(0);
                }}
              >
                {isSelected && (
                  <motion.span
                    layoutId="cert-filter-pill"
                    className="recognition-pill-bg"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="recognition-filter-label">
                  {option} <small>{count}</small>
                </span>
              </button>
            );
          })}
        </div>

        <div className="recognition-actions">
          <div className="recognition-view-toggle" role="group" aria-label="Certificate layout mode">
            <button
              type="button"
              className={viewMode === "deck" ? "is-active" : ""}
              onClick={() => setViewMode("deck")}
              aria-label="Carousel deck view"
            >
              <Layers size={14} />
              <span>Deck</span>
            </button>
            <button
              type="button"
              className={viewMode === "grid" ? "is-active" : ""}
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
            >
              <Grid2X2 size={14} />
              <span>Grid</span>
            </button>
          </div>
        </div>
      </div>

      {viewMode === "deck" ? (
        <div ref={stageRef} className="recognition-deck-shell">
          <button
            type="button"
            className="recognition-stage-arrow is-prev"
            onClick={() => stepDeck(-1)}
            aria-label="Previous certificate"
          >
            <ChevronLeft size={22} />
          </button>

          <div className="recognition-stage recognition-stage-coverflow">
            {filteredItems.map((item, index) => (
              <DeckCard
                key={item.id}
                item={item}
                offset={getCircularOffset(index, safeFocusedIndex, filteredItems.length)}
                isInView={isInView}
                onSelect={() => setFocusedIndex(index)}
                onOpen={() => setSelectedId(item.id)}
                onSwipe={stepDeck}
              />
            ))}
          </div>

          <button
            type="button"
            className="recognition-stage-arrow is-next"
            onClick={() => stepDeck(1)}
            aria-label="Next certificate"
          >
            <ChevronRight size={22} />
          </button>

          {activeItem && (
            <div className="recognition-deck-bar">
              <div className="recognition-deck-status">
                <span>
                  {String(safeFocusedIndex + 1).padStart(2, "0")} / {String(filteredItems.length).padStart(2, "0")}
                </span>
                <strong>{activeItem.title}</strong>
                <button type="button" className="recognition-open-pill" onClick={() => setSelectedId(activeItem.id)}>
                  Inspect ↗
                </button>
              </div>
              <div className="recognition-quick-strip" role="tablist" aria-label="Jump to certificate">
                {filteredItems.map((item, index) => {
                  const isActive = index === safeFocusedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`recognition-quick-chip${isActive ? " is-active" : ""}`}
                      onClick={() => setFocusedIndex(index)}
                    >
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <span>{item.shortTitle}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div ref={stageRef} className="recognition-stage is-grid">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <GridCard
                key={item.id}
                item={item}
                index={index}
                onOpen={() => {
                  setFocusedIndex(index);
                  setSelectedId(item.id);
                }}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {selectedItem && (
          <RecognitionDialog
            item={selectedItem}
            currentIndex={selectedIndex}
            total={filteredItems.length}
            onPrev={handleModalPrev}
            onNext={handleModalNext}
            onClose={() => setSelectedId(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
