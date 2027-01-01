'use client';
import {BannerForm, BannerFormData} from "@/components/banner/BannerForm"
import axiosClient from "@/lib/services/axiosSevice";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export const BannerCreateComponent = () => {
  const router = useRouter();

  const submitEvent = async (data: BannerFormData) => {
    try {
      await axiosClient.post("/banner", data, {
        headers: {
          "Content-Type": "multipart/form-data",
          "Authorization": `Bearer ${Cookies.get("accessToken")}`
        }
      })
      toast.success("Banner Created successfully.")
      router.push("/admin/banners")
    } catch {
      toast.error("Banner Cannot be created at this moment")
      router.push("/admin/banners");
    }
  }
  return (<>
    <BannerForm submitEvent={submitEvent}/>
  </>)
}