import React, { useState, useRef, useEffect, useLayoutEffect } from "react";
import Swal from "sweetalert2";
import { BsVolumeUpFill, BsVolumeMuteFill } from "react-icons/bs";

import content from './content.js';
import LilyBackground from './LilyBackground.jsx';
import MouseStealing from './MouseStealer.jsx';
import lovesvg from "./assets/All You Need Is Love SVG Cut File.svg";
import Lovegif from "./assets/GifData/main_temp.gif";
import heartGif from "./assets/GifData/happy.gif";
import sadGif from "./assets/GifData/sad.gif";
import WordMareque from './MarqueeProposal.jsx';
import purposerose from './assets/GifData/RoseCute.gif';
import swalbg from './assets/Lovingbg2_main.jpg';
import loveu from './assets/GifData/cutieSwal4.gif';

//! yes - Gifs Importing
import yesgif0 from "./assets/GifData/Yes/lovecutie0.gif";
import yesgif1 from "./assets/GifData/Yes/love2.gif";
import yesgif2 from "./assets/GifData/Yes/love3.gif";
import yesgif3 from "./assets/GifData/Yes/love1.gif";
import yesgif4 from "./assets/GifData/Yes/lovecutie1.gif";
import yesgif5 from "./assets/GifData/Yes/lovecutie5.gif";
import yesgif6 from "./assets/GifData/Yes/lovecutie7.gif";
import yesgif7 from "./assets/GifData/Yes/lovecutie8.gif";
import yesgif8 from "./assets/GifData/Yes/lovecutie3.gif";
import yesgif9 from "./assets/GifData/Yes/lovecutie9.gif";
import yesgif10 from "./assets/GifData/Yes/lovecutie6.gif";
import yesgif11 from "./assets/GifData/Yes/lovecutie4.gif";
//! no - Gifs Importing
import nogif0 from "./assets/GifData/No/breakRej0.gif";
import nogif0_1 from "./assets/GifData/No/breakRej0_1.gif";
import nogif1 from "./assets/GifData/No/breakRej1.gif";
import nogif2 from "./assets/GifData/No/breakRej2.gif";
import nogif3 from "./assets/GifData/No/breakRej3.gif";
import nogif4 from "./assets/GifData/No/breakRej4.gif";
import nogif5 from "./assets/GifData/No/breakRej5.gif";
import nogif6 from "./assets/GifData/No/breakRej6.gif";
import nogif7 from "./assets/GifData/No/RejectNo.gif";
import nogif8 from "./assets/GifData/No/breakRej7.gif";

const YesGifs = [yesgif0, yesgif1, yesgif2, yesgif3, yesgif4, yesgif5, yesgif6, yesgif7, yesgif8, yesgif9, yesgif10, yesgif11];
const NoGifs = [nogif0, nogif0_1, nogif1, nogif2, nogif3, nogif4, nogif5, nogif6, nogif7, nogif8];

// Every audio file in the AudioTracks folder, looked up by file name
const trackUrls = import.meta.glob("./assets/AudioTracks/*.{mp3,m4a,ogg,wav}", {
  eager: true,
  query: "?url",
  import: "default",
});
const cleanName = (name) => name.normalize("NFC").toLowerCase();
const tracksByName = Object.fromEntries(
  Object.entries(trackUrls).map(([path, url]) => [cleanName(path.split("/").pop()), url])
);
const getSongs = (names) =>
  names.flatMap((name) => {
    const url = tracksByName[cleanName(name)];
    if (!url) console.error(`Song not found in src/assets/AudioTracks: ${name}`);
    return url ? [url] : [];
  });
const YesMusic = getSongs(content.yesSongs);
const NoMusic = getSongs(content.noSongs);

// Same condition as the phone styles in index.css
const isPhone = () => window.matchMedia("(max-width: 767px), (max-height: 500px)").matches;
const popupBackground = () =>
  isPhone()
    ? `linear-gradient(rgba(255,255,255,0.8), rgba(255,255,255,0.8)), #fff url(${swalbg})`
    : `#fff url(${swalbg})`;
// On phones the sticker sits at the bottom, below the popup text
const stickerPosition = () => (isPhone() ? "center bottom 8px / auto 96px" : "right");
const popupPosition = () => (isPhone() ? "top" : "center");

const STICKER_SIZE = 48;
const STICKER_GAP = 24; // Also covers the bounce animation
// True when a sticker at (left, top) would touch any text, button or picture
const coversContent = (left, top) =>
  [...document.querySelectorAll("[data-keep-clear]")].some((el) => {
    const box = el.getBoundingClientRect();
    return (
      left < box.right + STICKER_GAP &&
      left + STICKER_SIZE > box.left - STICKER_GAP &&
      top < box.bottom + STICKER_GAP &&
      top + STICKER_SIZE > box.top - STICKER_GAP
    );
  });

const createStickers = (name, src) => {
  const stickers = [];
  // Limited tries: a small screen may not have room for all 10
  for (let tries = 0; tries < 300 && stickers.length < 10; tries++) {
    const left = Math.random() * (window.innerWidth - STICKER_SIZE);
    const top = 20 + Math.random() * (window.innerHeight - STICKER_SIZE - 20);
    const tooClose = stickers.some((s) => Math.hypot(s.left - left, s.top - top) < 70);
    if (tooClose || coversContent(left, top)) continue;
    stickers.push({ id: `${name}-${stickers.length}`, src, left, top, duration: Math.random() * 2 + 1 });
  }
  return stickers;
};

export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [accepted, setAccepted] = useState(false); // True once the final page is open
  const [currentAudio, setCurrentAudio] = useState(null); // Tracks the currently playing song
  const [currentGifIndex, setCurrentGifIndex] = useState(0); // Track the current gif index
  const [isMuted, setIsMuted] = useState(false);
  const [popupShown, setPopupShown] = useState(false);
  const [yespopupShown, setYesPopupShown] = useState(false);

  const gifRef = useRef(null); // Ref to ensure gif plays infinitely
  const yesButtonSize = noCount * 16 + 16;

  const [floatingGifs, setFloatingGifs] = useState([]); // Array to store active floating GIFs
  const handleMouseEnterYes = () => setFloatingGifs(createStickers("heart", heartGif));
  const handleMouseEnterNo = () => setFloatingGifs(createStickers("sad", sadGif));

  // Buttons, fonts and images can change size, so hide stickers that end up in the way.
  // Done directly on the elements, so it never triggers another render.
  useLayoutEffect(() => {
    const hideBlocking = () =>
      floatingGifs.forEach((gif) => {
        const el = document.getElementById(gif.id);
        if (el) el.style.visibility = coversContent(gif.left, gif.top) ? "hidden" : "visible";
      });
    hideBlocking();
    const observer = new ResizeObserver(hideBlocking);
    document.querySelectorAll("[data-keep-clear]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [noCount, floatingGifs]);

  const handleMouseLeave = () => {
    setFloatingGifs([]); // floating GIFs on mouse leave
  };

  // This ensures the "Yes" gif keeps restarting and playing infinitely
  useEffect(() => {
    if (gifRef.current && accepted) {
      gifRef.current.src = YesGifs[currentGifIndex];
    }
  }, [accepted, currentGifIndex]);

  // Use effect to change the Yes gif every 5 seconds
  useEffect(() => {
    if (accepted) {
      const intervalId = setInterval(() => {
        setCurrentGifIndex((prevIndex) => (prevIndex + 1) % YesGifs.length);
      }, 5000); // Change gif every 5 seconds

      // Clear the interval
      return () => clearInterval(intervalId);
    }
  }, [accepted]);

  useEffect(() => {
    if (gifRef.current) {
      gifRef.current.src = gifRef.current.src; // Reset gif to ensure it loops infinitely
    }
  }, [noCount]);

  const handleNoClick = () => {
    const nextCount = noCount + 1;
    setNoCount(nextCount);

    if (nextCount >= 4) {
      const nextGifIndex = (nextCount - 4) % NoGifs.length; // Start cycling through NoGifs
      if (gifRef.current) {
        gifRef.current.src = NoGifs[nextGifIndex];
      }
    }

    // Play song on first press or every 7th press after
    if (nextCount === 1 || (nextCount - 1) % 7 === 0) {
      const nextSongIndex = Math.floor(nextCount / 7) % NoMusic.length;
      playMusic(NoMusic[nextSongIndex], NoMusic);
    }
  };
  
  const handleYesClick = () => {
    // The first "Yes" shows a popup, every "Yes" after that opens the final page
    if (popupShown || noCount > 3) {
      setFloatingGifs([]);
      setAccepted(true);
      playMusic(YesMusic[0], YesMusic); // Play the first "Yes" music by default
    } else {
      setYesPressed(true);
    }
  };
  
  const playMusic = (url, musicArray) => {
    if (!url) return; // No songs in the list
    if (currentAudio) {
      currentAudio.pause(); // Stop the currently playing song
      currentAudio.currentTime = 0; // Reset to the start
    }
    const audio = new Audio(url);
    audio.muted = isMuted;
    setCurrentAudio(audio); // Set the new audio as the current one
    audio.addEventListener('ended', () => {
      const currentIndex = musicArray.indexOf(url);
      const nextIndex = (currentIndex + 1) % musicArray.length;
      playMusic(musicArray[nextIndex], musicArray); // Play the next song in the correct array
    });
    audio.play();
  };

  const toggleMute = () => {
    if (currentAudio) {
      currentAudio.muted = !isMuted;
    }
    setIsMuted(!isMuted);
  };

  const getNoButtonText = () => {
    return content.noButtonTexts[Math.min(noCount, content.noButtonTexts.length - 1)];
  };

  useEffect(() => {
    if (yesPressed && !popupShown) {
      Swal.fire({
        title: content.firstYesPopup,
        showClass: {
          popup: `
            animate__animated
            animate__fadeInUp
            animate__faster
          `
        },
        width: 700,
        padding: "2em",
        color: "#b82a64",
        confirmButtonColor: "#e0437f",
        background: popupBackground(),
        position: popupPosition(),
        backdrop: `
          rgba(255,150,190,0.4)
          url(${loveu})
          ${stickerPosition()}
          no-repeat
        `,
      });
      setPopupShown(true);
      setYesPressed(false);
    }
  }, [yesPressed, popupShown]);
  
  useEffect(() => {
    if (accepted && !yespopupShown) {
      Swal.fire({
        title: content.finalYesPopup,
        width: 800,
        padding: "2em",
        color: "#b82a64",
        confirmButtonColor: "#e0437f",
        background: popupBackground(),
        position: popupPosition(),
        backdrop: `
          rgba(230,90,145,0.6)
          url(${purposerose})
          ${stickerPosition()}
          no-repeat
        `,
      });
      setYesPopupShown(true);
    }
  }, [accepted, yespopupShown]);

  useEffect(() => {
    if (noCount == 25) {
      Swal.fire({
        title: content.manyNoPopup,
        width: 850,
        padding: "2em",
        color: "#b82a64",
        confirmButtonColor: "#e0437f",
        background: popupBackground(),
        position: popupPosition(),
        backdrop: `
          rgba(230,90,145,0.6)
          url(${nogif1})
          ${stickerPosition()}
          no-repeat
        `,
      });
    }
  }, [noCount]);

  return (
    <>
      <LilyBackground />

      {noCount > 16 && noCount < 25 && !accepted && !isPhone() && <MouseStealing />}

      <div className="page overflow-hidden flex flex-col items-center justify-center pt-4 h-screen -mt-16 selection:bg-rose-600 selection:text-white text-pink-950">
        {accepted ? (
          <>
            <img
              ref={gifRef}
              data-keep-clear
              className="main-gif h-[230px] rounded-lg"
              src={YesGifs[currentGifIndex]}
              alt="Yes Response"
            />
            <div className="text-4xl md:text-6xl font-bold my-2 text-center" style={{ fontFamily: "Charm, serif", fontWeight: "700", fontStyle: "normal" }}>{content.finalTitle}</div>
            <div  className="text-4xl md:text-4xl font-bold my-1 text-center" style={{ fontFamily: "Beau Rivage, serif", fontWeight: "500", fontStyle: "normal" }}>{content.finalSubtitle}</div> 
            <WordMareque />
          </>
        ) : (
          <>
            <img
              src={lovesvg}
              data-keep-clear
              className="love-logo fixed animate-pulse top-10 md:left-15 left-6 md:w-40 w-28"
              alt="Love SVG"
            />
            <img
              ref={gifRef}
              data-keep-clear
              className="main-gif h-[230px] rounded-lg"
              src={Lovegif}
              alt="Love Animation"
            />
            <h1 data-keep-clear className="text-4xl md:text-6xl my-4 text-center">
              {content.question}
            </h1>
            <div data-keep-clear className="flex flex-wrap justify-center gap-2 items-center">
              <button
                onMouseEnter={handleMouseEnterYes}
                onMouseLeave={handleMouseLeave}
                className="yes-button bg-pink-600 hover:bg-pink-700 text-white shadow-md font-bold py-2 px-4 rounded-lg md:mr-4"
                style={{ "--yes-size": `${yesButtonSize}px` }}
                onClick={handleYesClick}
              >
                {content.yesButton}
              </button>
              <button
                onMouseEnter={handleMouseEnterNo}
                onMouseLeave={handleMouseLeave}
                onClick={handleNoClick}
                className="bg-white hover:bg-pink-50 border-2 border-pink-400 rounded-lg text-pink-700 shadow-md font-bold py-2 px-4"
              >
                {getNoButtonText()}
              </button>
            </div>
            {floatingGifs.map((gif) => (
              <img
                key={gif.id}
                id={gif.id}
                src={gif.src}
                alt="Floating Animation"
                className="fixed w-12 h-12 animate-bounce pointer-events-none"
                style={{ left: gif.left, top: gif.top, animationDuration: `${gif.duration}s` }}
              />
            ))}
          </>
        )}
        <button
          data-keep-clear
          className="fixed bottom-10 right-10 bg-pink-100 text-pink-700 p-1 mb-2 rounded-full hover:bg-pink-200"
          onClick={toggleMute}
        >
          {isMuted ? <BsVolumeMuteFill size={26} /> : <BsVolumeUpFill size={26} />}
        </button>
        <Footer />
      </div>
    </>
  );
}

const Footer = () => {
  return (
    <a
      data-keep-clear
      className="fixed bottom-2 right-2 bg-pink-50/90 border p-1 rounded border-rose-300"
      target="_blank"
      rel="noopener noreferrer"
    >
      Made with{" "}
      <span role="img" aria-label="heart">
        ❤️
      </span>
      {" "}by {content.madeBy}
    </a>
  );
};
