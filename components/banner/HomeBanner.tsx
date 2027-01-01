'use client';
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Image from "next/image"
import { Autoplay } from "swiper/modules";
import { getRequest } from "@/lib/services/axiosSevice";
import Link from "next/link";

interface IBanner {
  id: string, title: string, link?: string, image: {url: string}, status: string
}

type BannerType = Array<IBanner>

// hook use 
export default function HomeBanner() {
  // react full feature hook usage 
  const [bannerData, setBannerData] = useState<BannerType>([]);

  const getAllABanners = async () => {
    try {
      const response = await getRequest("/banner/getForHome") as {result: BannerType}
      setBannerData(response.result)
    } catch (exception) {
      console.error(exception);
    }
  }
  
  useEffect(() => {
    return () => {
      getAllABanners()
    }
  }, [])
  return (
    <>
      <section className="w-full xl:w-7xl mx-auto">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={0}
          slidesPerView={1}
          loop
          autoplay={{
            stopOnLastSlide: false,
            delay: 3000,
            pauseOnMouseEnter: true,
          }}
          onSlideChange={() => console.log("slide change")}
          onSwiper={(swiper) => console.log(swiper)}
        >
          {bannerData &&
            bannerData.map((row: IBanner, i: number) => (
              <SwiperSlide key={i}>
                <Link href={row.link as string} target="_banner">
                  <Image
                    src={row.image.url}
                    className="w-full"
                    width={1200}
                    height={400}
                    alt={row.title}
                    crossOrigin="anonymous"
                  />
                </Link>
              </SwiperSlide>
            ))}
        </Swiper>
      </section>
    </>
  );
}