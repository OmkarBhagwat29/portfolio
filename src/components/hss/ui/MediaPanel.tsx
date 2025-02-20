import React from "react";
import Image from "next/image";

const photos = [
  "/images/hss/hss_1.jpg",
  "/images/hss/hss_2.jpg",
  "/images/hss/hss_3.jpg",
  "/images/hss/hss_4.jpg",
  "/images/hss/hss_5.jpg",
  "/images/hss/hss_6.png",
  "/images/hss/hss_7.png",
];

const MediaPanel = () => {
  const handleWheelScroll = (e: React.WheelEvent<HTMLDivElement>) => {
    e.stopPropagation();
    //e.preventDefault();
    e.currentTarget.scrollLeft += e.deltaY;
  };

  return (
    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-row w-2/3 h-28  z-50 gap-3">
      {/* Left: Video Section (2 Videos) */}
      <div
        id="video-pane"
        className="z-50 flex flex-row gap-2 h-full w-1/4 bg-slate-500 p-2 rounded-xl"
      >
        <div className="h-full shadow-xl">
          <video
            src="/videos/R2R.mp4"
            className="cursor-pointer w-full h-full object-cover"
            autoPlay
            muted
            loop
            onDoubleClick={(e) => {
              e.stopPropagation();
              const video = e.currentTarget as HTMLVideoElement;
              if (video.requestFullscreen) video.requestFullscreen();
              else if (video.webkitRequestFullscreen)
                video.webkitRequestFullscreen();
              else if (video.mozRequestFullScreen) video.mozRequestFullScreen();
              else if (video.msRequestFullscreen) video.msRequestFullscreen();
            }}
          />
        </div>

        <div className="h-full shadow-xl">
          <video
            src="/videos/hss_status.mp4"
            className="cursor-pointer w-full h-full object-cover"
            autoPlay
            muted
            loop
            onDoubleClick={(e) => {
              e.stopPropagation();
              const video = e.currentTarget as HTMLVideoElement;
              if (video.requestFullscreen) video.requestFullscreen();
              else if (video.webkitRequestFullscreen)
                video.webkitRequestFullscreen();
              else if (video.mozRequestFullScreen) video.mozRequestFullScreen();
              else if (video.msRequestFullscreen) video.msRequestFullscreen();
            }}
          />
        </div>
      </div>

      {/* Right: Image Section (Horizontally Scrollable) */}
      <div
        id="photo-pane"
        className="z-50 flex flex-row items-center gap-3 w-3/4 h-full first-letter:whitespace-nowrap bg-slate-500 p-2 rounded-xl overflow-hidden no-scrollbar cursor-grab active:cursor-grabbing"
        onWheel={handleWheelScroll}
      >
        {photos.map((src, index) => (
          <div
            key={index}
            className="min-w-[200px] shadow-xl flex items-center justify-center overflow-hidden w-auto h-full"
          >
            <Image
              src={src}
              alt={`Photo ${index + 1}`}
              width={200} // You can adjust the width here
              height={200} // You can adjust the height here
              className="object-contain w-auto h-auto"
              onDoubleClick={(e: React.MouseEvent) => {
                e.stopPropagation();

                const image = e.currentTarget as HTMLImageElement;

                if (image.requestFullscreen) image.requestFullscreen();
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MediaPanel;
