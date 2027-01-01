// 'use client'
import axiosClient from "@/lib/services/axiosSevice";
import Image from "next/image";
import Link from "next/link";

type ICategory = {
  categoryId?: {
    _id: string;
    categoryName: string;
    slug: string;
    image: { url: string };
  };
  _id: string;
  categoryName: string;
  slug: string;
  image: { url: string };
};

export default async function HomeCategoryGrid() {
  const response = await axiosClient.get("/category/getForHome", {
    params: {
      limit: 12
    }
  }) as {data: {result: Array<ICategory>}}

  return (
    <>
      <section className="w-full flex flex-col gap-5 bg-secondary/10 py-5">
        <div className="w-full xl:w-7xl mx-auto">
          <div className="w-full xl:w-7xl justify-start flex border-b border-b-gray-300 pb-3">
            <h1 className="text-4xl font-semibold text-teal-800 text-shadow-lg ">
              Categories
            </h1>
          </div>
          <div className="w-full justify-start grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 py-3">
            {response &&
              response.data &&
              response.data.result &&
              response.data.result.map((row: ICategory, i: number) => (
                <div
                  className="bg-white w-full rounded-md p-5 hover:scale-103 hover:underline hover:shadow-lg transition duration-300"
                  key={i}
                >
                  <Link
                    href={`/category/${row.slug}`}
                    className="flex items-center justify-center w-full flex-col"
                  >
                    <Image
                      width={80}
                      height={80}
                      src={row.image.url as string}
                      alt={row.categoryName}
                      crossOrigin="anonymous"
                      className="size-20 text-gray-900/80 "
                    />
                    <h2 className="text-xl font-semibold text-amber-950">
                      {row.categoryName}
                    </h2>
                  </Link>
                </div>
              ))}
          </div>
        </div>
      </section>
    </>
  );
}