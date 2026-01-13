import { useEffect, useRef, useState } from "react";
import { hightlightsSlides } from "../constants/index";
import gsap from "gsap";
import { pauseImg, playImg, replayImg } from "../utils/helper";
import { useGSAP } from "@gsap/react";
function VideoCarousel() {
  const videoRef = useRef([]);
  const videoSpanRef = useRef([]);
  const videoDivRef = useRef([]);
  const [loadedData, setLoadedData] = useState([]);

  const [video, setVideo] = useState({
    isEnd: false,
    startPlay: false,
    videoId: 0,
    isLastVideo: false,
    isPlaying: false,
  });

  const { isEnd, isLastVideo, startPlay, videoId, isPlaying } = video;

  useGSAP(() => {
    gsap.to("#slider", {
      transform: `translateX(${-100 * videoId}%)`,
      duration: 2,
      ease: "power2.inOut",
    });

    gsap.to("#video", {
      scrollTrigger: {
        trigger: "#video",
        toggleActions: "restart none none none",
      },
      onComplete: () =>
        setVideo((prev) => ({ ...prev, startPlay: true, isPlaying: true })),
    });
  }, [isEnd, videoId]);

  const handleLoadingMetaData = (i, e) => {
    setLoadedData((pre) => [...pre, e]);
  };

  useEffect(() => {
    if (loadedData.length > 3) {
      if (!isPlaying) {
        videoRef.current[videoId].pause();
      } else {
        startPlay && videoRef.current[videoId].play();
      }
    }
  }, [startPlay, videoId, isPlaying, loadedData]);

  useEffect(() => {
    let currentProgress = 0;
    let span = videoSpanRef.current;

    if (span[videoId]) {
      let anim = gsap.to(span[videoId], {
        onUpdate: () => {
          const progress = Math.ceil(anim.progress() * 100);

          if (progress != currentProgress) {
            currentProgress = progress;

            gsap.to(videoDivRef.current[videoId], {
              width:
                window.innerWidth < 760
                  ? "10vw"
                  : window.innerWidth < 1200
                    ? "10vw"
                    : "4vw",
            });

            gsap.to(span[videoId], {
              width: `${currentProgress}%`,
              backgroundColor: "white",
            });
          }
        },
        onComplete: () => {
          if (isPlaying) {
            gsap.to(videoDivRef.current[videoId], {
              width: "12px",
            });
            gsap.to(span[videoId], {
              backgroundColor: "#afafaf",
            });
          }
        },
      });
      if (videoId === 0) {
        anim.restart();
      }
      const animUpdate = () => {
        anim.progress(
          videoRef.current[videoId].currentTime /
            hightlightsSlides[videoId].videoDuration,
        );
      };

      if (isPlaying) {
        gsap.ticker.add(animUpdate);
      } else {
        gsap.ticker.remove(animUpdate);
      }
    }
  }, [videoId, isPlaying, startPlay]);

  function handleProcess(type, i) {
    switch (type) {
      case "video-end":
        setVideo((prevVideo) => ({
          ...prevVideo,
          isEnd: true,
          videoId: i + 1,
        }));
        break;
      case "video-last":
        setVideo((prevVideo) => ({ ...prevVideo, isLastVideo: true }));
        break;
      case "video-reset":
        setVideo((prevVideo) => ({
          ...prevVideo,
          isLastVideo: false,
          videoId: 0,
        }));
        break;
      case "play":
        setVideo((prevVideo) => ({
          ...prevVideo,
          isPlaying: true,
        }));
        break;
      case "pause":
        setVideo((prevVideo) => ({
          ...prevVideo,
          isPlaying: false,
        }));
        break;
      default:
        return video;
    }
  }

  return (
    <>
      <ul className="flex items-center">
        {hightlightsSlides.map((list, i) => (
          <li id="slider" className="pr-10 sm:pr-20" key={i}>
            <div className="video-carousel_container">
              <div className="flex-center flex h-full w-full overflow-hidden rounded-3xl bg-black">
                <video
                  onLoadedMetadata={(e) => handleLoadingMetaData(i, e)}
                  playsInline={true}
                  preload="auto"
                  className={`pointer-events-none ${list.id === 2 && "translate-x-44"}`}
                  onPlay={() => {
                    setVideo((prevVideo) => ({
                      ...prevVideo,
                      isPlaying: true,
                    }));
                  }}
                  muted
                  ref={(el) => (videoRef.current[i] = el)}
                  onEnded={() =>
                    i !== 3
                      ? handleProcess("video-end", i)
                      : handleProcess("video-last")
                  }
                >
                  <source src={list.video} type="video/mp4" />
                </video>
              </div>
              <div className="absolute left-[5%] top-12 z-10">
                {list.textLists.map((text) => (
                  <p className="text-sl font-medium md:text-2xl" key={text}>
                    {text}
                  </p>
                ))}
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="flex-center relative mt-10">
        <div className="flex-center rounded-full bg-gray-300 px-7 py-5 backdrop-blur">
          {videoRef.current.map((_, i) => (
            <span
              className="relative mx-2 h-3 w-3 cursor-pointer rounded-full bg-gray-200"
              ref={(el) => {
                videoDivRef.current[i] = el;
              }}
              key={i}
            >
              <span
                ref={(el) => {
                  videoSpanRef.current[i] = el;
                }}
                className="absolute h-full w-full rounded-full"
              ></span>
            </span>
          ))}
        </div>
        <button className="control-btn">
          <img
            onClick={
              isLastVideo
                ? () => handleProcess("video-reset")
                : !isPlaying
                  ? () => handleProcess("play")
                  : () => handleProcess("pause")
            }
            src={isLastVideo ? replayImg : !isPlaying ? playImg : pauseImg}
            alt="contrl_btn"
          />
        </button>
      </div>
    </>
  );
}

export default VideoCarousel;
