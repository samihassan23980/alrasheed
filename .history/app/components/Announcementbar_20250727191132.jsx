"use client";

export default function Announcement() {
  return (
    <div className="sticky top-0 z-50 bg-black">
      <div className="overflow-hidden py-2">
        <div className="animate-marquee whitespace-nowrap flex gap-16 w-max">
          <p className="text-white text-sm sm:text-base font-medium">
            🚚 FREE SHIPPING on Orders Over Rs.4999
          </p>
          <p className="text-white text-sm sm:text-base font-medium">
            🎁 Get 10% OFF on your first purchase
          </p>
          <p className="text-white text-sm sm:text-base font-medium">
            🛍️ New Arrivals Just Dropped!
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </div>
  );
}
"use client";

export default function Announcement() {
  return (
    <div className="sticky top-0 z-50 bg-black">
      <div className="overflow-hidden py-2">
        <div className="animate-marquee whitespace-nowrap flex gap-16 w-max">
          <p className="text-white text-sm sm:text-base font-medium">
            🚚 FREE SHIPPING on Orders Over Rs.4999
          </p>
          <p className="text-white text-sm sm:text-base font-medium">
            🎁 Get 10% OFF on your first purchase
          </p>
          <p className="text-white text-sm sm:text-base font-medium">
            🛍️ New Arrivals Just Dropped!
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>
    </div>
  );
}
