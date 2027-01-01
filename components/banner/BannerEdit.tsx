'use client';
import {BannerForm, BannerFormData} from "@/components/banner/BannerForm"
import { Banner } from "@/lib/globals/GlobalType";
import axiosClient from "@/lib/services/axiosSevice";
import Cookies from "js-cookie";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export const BannerEditComponent = () => {
  const router = useRouter();
  const params = useParams();
  const [bannerDetail, setBannerDetail] = useState<Banner>()
  const [loading, setLoading] = useState<boolean>(true);

  const submitEvent = async (data: BannerFormData) => {
    try {
      
      await axiosClient.put("/banner/"+params.bannerId, data, {
        headers: {
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${Cookies.get("accessToken")}`
        }
      })
      toast.success("Banner updated successfully.")
      router.push("/admin/banners")
    } catch {
      toast.error("Banner Cannot be updated at this moment")
      router.push("/admin/banners");
    }
  }

  const getBannerById = async() => {
    try {
      const res = await axiosClient.get("/banner/"+params.bannerId, {
        headers: {
          Authorization: `Bearer ${Cookies.get("accessToken")}`
        }
      }) as {data: {result: Banner}}
      setBannerDetail(res.data.result)
    } catch {
      toast.error("Banner does not exists")
      router.push("/admin/banners")
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    return () => {
      getBannerById();
    }
  },[])
  return (
    <>{loading ? "Loading..." : <BannerForm detail={bannerDetail} submitEvent={submitEvent} />}</>
  );
}