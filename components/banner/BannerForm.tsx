'use client'

import { useForm } from "react-hook-form";
import { FileUploadComponent, SelectOptionComponent, TextInputComponent } from "../ui/form/InputCompontnet";
import { FormActionButtons } from "../ui/button/FormActionButton";
import * as z from "zod"
import { GeneralStatus } from "@/lib/reducer/AuthReducer";
import { zodResolver } from "@hookform/resolvers/zod";
import { Banner } from "@/lib/globals/GlobalType";
import { useEffect } from "react";

const BannerDTO = z.object({
  title: z.string().min(3).max(100),
  link: z.url().nullable().optional(),
  status: z.string().regex(/^(active|inactive)$/).default(GeneralStatus.INACTIVE),
  image: z.file().nullable()
})

export type BannerFormData = z.infer<typeof BannerDTO>

type BannerFormProps ={
  submitEvent: (data: BannerFormData) =>void,
  detail?: Banner
}

export const BannerForm = ({submitEvent, detail}: Readonly<BannerFormProps>) =>{
  const {control, handleSubmit, formState: {errors}, setValues} = useForm({
    defaultValues: {
      title: "", link: "", status: "inactive", image: null
    },
    resolver: zodResolver(BannerDTO)
  })

  useEffect(() => {
    setValues({
      title: detail?.title,
      link: detail?.link, 
      status: detail?.status
    })
  }, [detail])
  return (
    <>
      <form className="space-y-5 px-6 py-5" onSubmit={handleSubmit(submitEvent)}>
        <TextInputComponent name="title" type="text" label="Title: " control={control} errMsg={errors?.title?.message as string}  />
        <TextInputComponent name="link" type="url" label="Url: " control={control} errMsg={errors?.link?.message as string}  />
        <SelectOptionComponent name="status" label="Status: " control={control} errMsg={errors?.status?.message as string} options={[
          {label: "Publish", value:"active"},
          {label: "Un-Publish", value:"inactive"},
        ]} />
        <FileUploadComponent name="image" label="Image:" control={control} errMsg={errors?.image?.message} />
        
        <FormActionButtons submitLabel="Submit" resetLabel="Cancel" />
      </form>
    </>
  );
}