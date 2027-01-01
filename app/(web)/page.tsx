import HomeBanner from "@/components/banner/HomeBanner"
import HomeCategoryGrid from "@/components/category/HomeCategoryGrid";
import HomeProductListGrid from "@/components/product/HomeProductListGrid"

export default function HomePage() {
  return (
    <>
        <HomeBanner />
        <HomeCategoryGrid />
        <HomeProductListGrid />
    </>
  );
}