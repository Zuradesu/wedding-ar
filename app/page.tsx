
"use client";

import { useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";

import { MusicToggle } from "@/components/MusicToggle";
import { Cover } from "@/components/Cover";
import { Save } from "@/components/Save";
import { Couple } from "@/components/Couple";
import { Schedule } from "@/components/Schedule";
import { Gift } from "@/components/Gift";
import { Story } from "@/components/Story";
import { End } from "@/components/End";

export default function Page() {
  const audio = useRef<HTMLAudioElement>(null);

  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  function onOpen() {
    const player = audio.current;

    // Unlock invitation
    setOpen(true);
    document.body.classList.remove("lock");
    window.scrollTo(0, 0);

    // Play music directly from the button click
    if (player) {
      player.volume = 0.7;

      player.play()
        .then(() => {
          console.log("Music started successfully");
        })
        .catch((error) => {
          console.error("Music playback failed:", error);
        });
    }

    // Show invitation content
    setTimeout(() => {
      setReady(true);
    }, 500);
  }

  function toggle() {
    const player = audio.current;

    if (!player) return;

    if (player.paused) {
      player.play().catch((error) => {
        console.error("Music toggle failed:", error);
      });
    } else {
      player.pause();
    }
  }

  return (
    <MotionConfig reducedMotion="user">

      {/* Background Music */}
      <audio
        ref={audio}
        src="/audio/lagu.mp3"
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => {
          console.error(
            "Audio file could not be loaded:",
            audio.current?.error
          );
        }}
      />

      {/* Opening Cover */}
      <AnimatePresence>
        {!open && (
          <Cover
            key="cover"
            onOpen={onOpen}
          />
        )}
      </AnimatePresence>

      {/* Invitation Content */}
      {ready && (
        <>
          <main>
            <Save />
            <Couple />
            <Schedule />
            <Gift />
            <Story />
            <End />
          </main>

          <MusicToggle
            playing={playing}
            onToggle={toggle}
          />
        </>
      )}

    </MotionConfig>
  );
}
