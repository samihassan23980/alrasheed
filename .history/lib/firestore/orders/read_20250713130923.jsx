<div className="flex flex-col gap-2">
  {order.line_items?.map((product, index) => (
    <div key={index} className="flex gap-2 items-center">
      <img
        src={product.price_data.product_data.images?.[0]}
        alt="Product"
        className="h-10 w-10 rounded-lg object-cover"
      />
      <div>
        <h1>{product.price_data.product_data.name}</h1>
        <p className="text-gray-500 text-xs">
          Rs {product.price_data.unit_amount / 100} x{" "}
          {product.quantity}
        </p>
        {/* 👇 Size show */}
        <p className="text-gray-500 text-xs">
          Size: {product.price_data.product_data.metadata?.size || "N/A"}
        </p>
      </div>
    </div>
  ))}
</div>
