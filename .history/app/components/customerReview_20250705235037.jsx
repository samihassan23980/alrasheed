import { Rating } from "@mui/material";

export default function CustomerReviews() {
  const list = [
    {
      name: "Penny Albritoon",
      message:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt",
      rating: 4.5,
      imageLink:
        "https://emilly-store1.myshopify.com/cdn/shop/files/bakery-testi-1.jpg?v=1721992196&width=512",
    },
    {
      name: "Oscar Nommanee",
      message:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt",
      rating: 5,
      imageLink:
        "https://emilly-store1.myshopify.com/cdn/shop/files/bakery-testi-5.jpg?v=1721992196&width=512",
    },
    {
      name: "Emma Watsom",
      message:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt",
      rating: 4.5,
      imageLink:
        "https://emilly-store1.myshopify.com/cdn/shop/files/bakery-testi-6.jpg?v=1721992197&width=512",
    },
  ];

  return (
    <section className="flex justify-center">
      <div className="w-full p-5 md:max-w-[900px] flex flex-col gap-3">
        <h1 className="text-center font-semibold text-xl">
          Our customers love
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {list?.map((item, index) => (
            <div
              key={item.name + index}
              className="flex flex-col gap-2 p-4 rounded-lg justify-center items-center border bg-[#f8f8f8] h-[300px] transition transform hover:scale-[1.03] duration-300 ease-in-out"
            >
              <img
                src={
                  item?.imageLink ||
                  "https://via.placeholder.com/150?text=No+Image"
                }
                className="h-[9rem] w-[9rem] rounded-full object-cover"
                alt={item?.name}
              />
              <h1 className="text-sm font-semibold text-center">{item?.name}</h1>
              <Rating
                size="small"
                name="customer-rating"
                defaultValue={item?.rating}
                precision={0.5}
                readOnly
              />
              <p className="text-[12px] text-gray-500 text-center line-clamp-2">
                {item?.message}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
