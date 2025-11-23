"use client";

export default function Announcement() {
  return (
    <div className="sticky top-0 z-40 bg-black">
      <div className="overflow-hidden py-3.5">
        <div className="relative flex w-[200%] animate-slide-right">
          {/* First set */}
          <div className="flex gap-70 w-full">
            <h1 className="text-white md:text-lg text-sm">
              FREE SHIPPING Over Order Rs.4999
            </h1>
            <h1 className="text-white md:text-lg text-sm hidden sm:block">
              FREE SHIPPING Over Order Rs.4999
            </h1>
          </div>
          {/* Duplicate for seamless loop */}
          <div className="flex gap-70 w-full">
            <h1 className="text-white md:text-lg text-sm">
              FREE SHIPPING Over Order Rs.4999
            </h1>
            <h1 className="text-white md:text-lg text-sm hidden sm:block">
              FREE SHIPPING Over Order Rs.4999
            </h1>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        .animate-slide-right {
          animation: slide-right 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
