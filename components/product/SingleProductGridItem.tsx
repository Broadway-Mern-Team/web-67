import Link from "next/link"
import Image from "next/image"

export default function SingleProductGridItem() {
  return (
    <>
      <div className="bg-gray-50 w-full rounded-md hover:scale-103 hover:font-bold hover:shadow-xl transition duration-300 ">
        <Link
          href={
            "/product/the-derma-co-4-ceramide-barrier-repair-moisturizer-niacinamide-oxylance-i-repairs-strengthens-skin-i-improves-skin-texture-i-lightweight-cream-i-24-hrs-moisturization-for-all-skin-type-50gm"
          }
          className="flex items-center justify-center w-full flex-col"
        >
          <Image
            src={
              "https://img.drz.lazcdn.com/static/np/p/d7a176acd028748f01fb95a83c1e28d4.png"
            }
            width={400}
            height={300}
            className="w-100 aspect-4/3 object-contain"
            alt="Product Info"
          />
        </Link>
        <div className="flex gap-3 flex-col p-3">
          <Link
            href={"/category/smar-phones"}
            className="flex items-center justify-center w-full flex-col"
          >
            <h3 className="text-md font-semibold line-clamp-2">
              The Derma Co 4% Ceramide Barrier Repair Moisturizer | Niacinamide
              & Oxylance I Repairs & Strengthens Skin I Improves Skin texture I
              Lightweight Cream I 24 Hrs Moisturization | For All Skin Type -
              50gm
            </h3>
          </Link>
          <div className="flex gap-3">
            <Link href={"/category/smart-watch"}>
              <span className="w-full text-xs font-semibold bg-teal-100 p-2 rounded-full">
                Smart watch
              </span>
            </Link>
          </div>
          <Link
            href={
              "/product/the-derma-co-4-ceramide-barrier-repair-moisturizer-niacinamide-oxylance-i-repairs-strengthens-skin-i-improves-skin-texture-i-lightweight-cream-i-24-hrs-moisturization-for-all-skin-type-50gm"
            }
            className="flex w-full flex-col"
          >
            <p className="text-lg font-bold flex items-center gap-3">
              <strong>Npr. 1,300</strong>
              <strong className="text-red-800 line-through text-sm">
                Npr. 1,500
              </strong>
            </p>
          </Link>
          <Link
            href={
              "/product/the-derma-co-4-ceramide-barrier-repair-moisturizer-niacinamide-oxylance-i-repairs-strengthens-skin-i-improves-skin-texture-i-lightweight-cream-i-24-hrs-moisturization-for-all-skin-type-50gm"
            }
            className="flex w-full flex-col items-center justify-center bg-amber-800 text-white p-2 rounded-full"
          >
            View Detail
          </Link>
        </div>
      </div>
    </>
  );
}