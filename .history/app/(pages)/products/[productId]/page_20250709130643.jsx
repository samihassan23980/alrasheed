import { getProduct } from "@/lib/firestore/products/read_server";
import Photos from "./components/Photos";
import Details from "./components/Details";
import RelatedProducts from "./components/relatedProduct";
import AuthContextProvider from "@/contexts/AuthContext";
// import Reviews from "./components/Reviews";
// x ve3import AuthContextProvider from "@/contexts/AuthContext";

export async function generateMetadata({ params }) {
  const { productId } = params;
  const product = await getProduct({ id: productId });

  return {
    title: `${product?.title} | Product`,
    description: product?.shortDescription ?? "",
    openGraph: {
      images: [product?.featureImageBase64],
    },
  };
}

export default async function Page({ params }) {
  const { productId } = params;
  const product = await getProduct({ id: productId });
  return (
    <main className="p-5 md:p-10">
      <section className="flex flex-col-reverse md:flex-row gap-3">
        <Photos
          imageList={[product?.featureImageBase64, ...(product?.imageList ?? [])]}
        />
        <Details product={product} />
      </section>
      <div className="flex justify-center py-10">
        <AuthContextProvider>
          <div className="flex flex-col md:flex-row gap-4 md:max-w-[900px] w-full">
            {/* <AddReview productId={productId} />
            <Reviews productId={productId} /> */}
          </div>
        </AuthContextProvider>
      </div>
      <RelatedProducts categoryId={product?.categoryId} />
    </main>
  );
}






FirebaseError: The query requires an index. You can create it here: https://console.firebase.google.com/v1/r/project/alrasheedsons2/firestore/indexes?create_composite=Ck9wcm9qZWN0cy9hbHJhc2hlZWRzb25zMi9kYXRhYmFzZXMvKGRlZmF1bHQpL2NvbGxlY3Rpb25Hcm91cHMvcHJvZHVjdHMvaW5kZXhlcy9fEAEaDgoKY2F0ZWdvcnlJZBABGhMKD3RpbWVzdGFtcENyZWF0ZRACGgwKCF9fbmFtZV9fEAI

