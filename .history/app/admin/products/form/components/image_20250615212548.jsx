"use client";

export default function Images({
  data,
  setFeatureImage,
  featureImage,
  imageList,
  setImageList,
}) {
  // Convert file to base64
  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  // Handle feature image file selection
  const handleFeatureImageChange = async (e) => {
    if (e.target.files.length > 0) {
      const base64 = await fileToBase64(e.target.files[0]);
      setFeatureImage(base64);
    }
  };

  // Handle multiple images selection
  const handleMultipleImagesChange = async (e) => {
    const files = Array.from(e.target.files);
    const base64List = await Promise.all(files.map(fileToBase64));
    setImageList(base64List);
  };

  return (
    <section className="flex flex-col gap-3 bg-white border p-4 rounded-xl">
      <h1 className="font-semibold">Images</h1>

      {/* Feature Image */}
      <div className="flex flex-col gap-1">
        {data?.featureImageURL && !featureImage && (
          <div className="flex justify-center">
            <img
              className="h-20 object-cover rounded-lg"
              src={data.featureImageURL}
              alt="Feature"
            />
          </div>
        )}

        {featureImage && (
          <div className="flex justify-center">
            <img
              className="h-20 object-cover rounded-lg"
              src={featureImage}
              alt="Feature"
            />
          </div>
        )}

        <label
          className="text-gray-500 text-xs"
          htmlFor="product-feature-image"
        >
          Feature Image <span className="text-red-500">*</span>
        </label>
        <input
          type="file"
          id="product-feature-image"
          name="product-feature-image"
          onChange={handleFeatureImageChange}
          className="border px-4 py-2 rounded-lg w-full outline-none"
        />
      </div>

      {/* Multiple Images */}
      <div className="flex flex-col gap-1">
        {/* Existing images */}
        {imageList?.length === 0 && data?.imageList?.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {data.imageList.map((item, i) => (
              <img
                key={i}
                className="w-20 object-cover rounded-lg"
                src={item}
                alt={`Existing image ${i + 1}`}
              />
            ))}
          </div>
        )}

        {/* New selected images */}
        {imageList?.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {imageList.map((item, i) => (
              <img
                key={i}
                className="w-20 object-cover rounded-lg"
                src={item}
                alt={`Selected image ${i + 1}`}
              />
            ))}
          </div>
        )}

        <label className="text-gray-500 text-xs" htmlFor="product-images">
          Images <span className="text-red-500">*</span>
        </label>
        <input
          type="file"
          id="product-images"
          name="product-images"
          multiple
          onChange={handleMultipleImagesChange}
          className="border px-4 py-2 rounded-lg w-full outline-none"
        />
      </div>
    </section>
  );
}
