"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getContent } from "../content";
import type { Locale } from "../lib/i18n/config";

// Single H.264 High@L3.1 720p MP4 (2.6 MB, faststart moov-first, yuv420p 8-bit, AAC 48kHz).
// Universally decodable on iPhone Safari and Instagram/YouTube WKWebViews.
const VIDEO = {
  src: "/video/cvsapiens-demo-720.mp4",
  captions: "/video/cvsapiens-demo.en.vtt",
  poster: "/video/cvsapiens-demo-poster-match.jpg",
};

/**
 * Simple click-to-play demo player. Starts paused with a single Play button so playback is
 * always triggered by a real tap (reliable on iOS Safari, Low Power Mode, Instagram and YouTube
 * in-app browsers). Once playing, visitors can mute/unmute or pause/resume.
 */
export function HeroVideo({ locale = "en" }: { locale?: Locale }) {
  const { demo } = getContent(locale);
  const frameRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const attachVideoRef = useCallback((node: HTMLVideoElement | null) => {
    videoRef.current = node;
    if (!node) return;
    node.setAttribute("playsinline", "");
    node.setAttribute("webkit-playsinline", "true");
    node.setAttribute("x-webkit-airplay", "deny");
  }, []);

  // Pause automatically if the visitor scrolls the video out of view so audio never lingers.
  useEffect(() => {
    const frame = frameRef.current;
    const video = videoRef.current;
    if (!frame || !video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !video.paused) {
          video.pause();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  const startPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.defaultMuted = false;
    setMuted(false);
    setStarted(true);

    const attempt = video.play();
    if (attempt) {
      attempt
        .then(() => setPlaying(true))
        .catch(() => {
          // If an embedded WebView rejects unmuted playback on the first tap, play muted instead.
          video.muted = true;
          setMuted(true);
          video
            .play()
            .then(() => setPlaying(true))
            .catch(() => setPlaying(false));
        });
    }
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!started) {
      startPlayback();
      return;
    }
    if (video.paused) {
      video
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    video.defaultMuted = nextMuted;
    setMuted(nextMuted);
  };

  return (
    <div className="demo" ref={frameRef}>
      <span className="anchor demo__anchor" data-thread-pin="scene" aria-hidden />
      <video
        ref={attachVideoRef}
        src={VIDEO.src}
        className="demo__video"
        aria-label={demo.label}
        poster={VIDEO.poster}
        playsInline
        disableRemotePlayback
        preload="auto"
        onClick={togglePlay}
        onPlay={() => {
          setStarted(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          setStarted(false);
        }}
      >
        <track kind="captions" src={VIDEO.captions} srcLang="en" label={demo.captions} />
      </video>

      {!started ? (
        <button
          type="button"
          className="demo__play-overlay"
          onClick={startPlayback}
          aria-label={demo.play}
        >
          <span className="demo__play-pill">
            <PlayIcon />
            <span>{demo.watch}</span>
            <span className="demo__length">{demo.length}</span>
          </span>
        </button>
      ) : (
        <div className="demo__controls">
          <button
            type="button"
            className="demo__sound"
            onClick={toggleMute}
            aria-pressed={muted}
            aria-label={muted ? demo.unmute : demo.mute}
          >
            {muted ? <MutedIcon /> : <SoundIcon />}
            <span>{muted ? demo.unmute : demo.mute}</span>
          </button>
          <button
            type="button"
            className="demo__toggle"
            onClick={togglePlay}
            aria-label={playing ? demo.pause : demo.play}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
        </div>
      )}
    </div>
  );
}

function SoundIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden>
      <path d="M3 8v4h3l4 3.5v-11L6 8H3Z" fill="currentColor" />
      <path
        d="M13 7.5a3.5 3.5 0 0 1 0 5M15.2 5.3a6.6 6.6 0 0 1 0 9.4"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MutedIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden>
      <path d="M3 8v4h3l4 3.5v-11L6 8H3Z" fill="currentColor" />
      <path
        d="M13 7.5l4 5M17 7.5l-4 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden>
      <path
        d="M6 4.2v11.6c0 .6.7 1 1.2.7l9-5.8a.8.8 0 0 0 0-1.4l-9-5.8C6.7 3.2 6 3.6 6 4.2Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden>
      <rect x="5" y="4" width="3.5" height="12" rx="1" fill="currentColor" />
      <rect x="11.5" y="4" width="3.5" height="12" rx="1" fill="currentColor" />
    </svg>
  );
}
