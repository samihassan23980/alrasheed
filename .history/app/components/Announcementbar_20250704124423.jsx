"use client";

export default function Announcement() {
  return (
    <div className="bg-black overflow-hidden py-2.5">
      <div className="relative flex w-[200%] animate-slide-right">
        {/* First set */}
        <div className="flex gap-32 w-full">
          <h1 className="text-white text-base sm:text-lg">
            FREE SHIPPING Over Order Rs.4999
          </h1>
          <h1 className="text-white text-base sm:text-lg hidden sm:block">
            FREE SHIPPING Over Order Rs.4999
          </h1>
        </div>
        {/* Duplicate for seamless loop */}
        <div className="flex gap-32 w-full">
          <h1 className="text-white text-base sm:text-lg">
            FREE SHIPPING Over Order Rs.4999
          </h1>
          <h1 className="text-white text-base sm:text-lg hidden sm:block">
            FREE SHIPPING Over Order Rs.4999
          </h1>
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
          animation: slide-right 10s linear infinite;
        }
      `}</style>
    </div>
  );
}
