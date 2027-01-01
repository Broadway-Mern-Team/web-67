import SingleProductGridItem from "@/components/product/SingleProductGridItem";
export default function AllProductList() {
  return (
    <>
      <section className="w-full flex flex-col gap-5 py-5">
        <div className="w-7xl mx-auto">
          <div className="w-full justify-start flex border-b border-b-gray-300 pb-3">
            <h1 className="text-4xl font-semibold text-gray-900 text-shadow-lg ">
              All Products
            </h1>
          </div>

          <div className="w-full justify-start grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 py-3">
            <SingleProductGridItem />
            <SingleProductGridItem />
            <SingleProductGridItem />
            <SingleProductGridItem />
            <SingleProductGridItem />
            <SingleProductGridItem />
            <SingleProductGridItem />
            <SingleProductGridItem />
            <SingleProductGridItem />
            <SingleProductGridItem />
            <SingleProductGridItem />
            <SingleProductGridItem />
            <SingleProductGridItem />
            <SingleProductGridItem />
            <SingleProductGridItem />
            <SingleProductGridItem />
            <SingleProductGridItem />
            <SingleProductGridItem />
          </div>
        </div>
      </section>
    </>
  );
}
