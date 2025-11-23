import { Rating } from "@mui/material";

export default function CustomerReviews() {
  const list = [
    {
      name: "Bashir Ahmed",
      message:
        "I highly recommend it to anyone looking for a traditional yet stylish, i have received numerous compliment on this outfit. ",
      rating: 4.5,
    },
    {
      name: "Aqeel Nawaz",
      message:
        " I am impressed with the quality and craftsmanship of this product, i highly recommend it.",
      rating: 4.5,
    },
    {
      name: "Ammad Farooqi",
      message:
        "I am absolutely delighted with the product! the Fabric is exceptionally comfortable, and the stitching is top notch.",
      rating: 5,
    },
  ];

  return (
    <section className="flex justify-center">
      <div className="w-full max-w-[1200px] px-4 md:px-10 py-8 flex flex-col gap-6">
        <h1 className="text-center font-bold text-2xl text-gray-800">
          Our Customers Love
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {list?.map((item, index) => (
            <div
              key={item.name + index}
              className="flex flex-col gap-3 p-6 rounded-2xl justify-between items-center shadow-md bg-white transition transform hover:scale-[1.03] duration-300 ease-in-out"
            >
              <h2 className="text-[15px] font-semibold text-center text-gray-900">
                {item?.name}
              </h2>

              <Rating
                size="small"
                name={`customer-rating-${index}`}
                defaultValue={item?.rating}
                precision={0.5}
                readOnly
              />

              <p className="text-[13px] text-gray-600 text-center leading-5 line-clamp-3">
                {item?.message}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
