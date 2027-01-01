import { BannerEditComponent } from "@/components/banner/BannerEdit";
import { Metadata } from "next";

export const metadata:Metadata = {
  title: "Banner Update || Admin Portal"
}
export default function EditBannerPage() {
  return (
    <div className="min-h-screen">
      {/* First Section: Page Header & Search */}
      <section className="border-b border-slate-200 bg-white px-6 py-3">
        <div className="mx-auto w-full">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Update Banner
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Update the Promotional banner for your website
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="mx-auto w-full border border-slate-200 bg-white sahdow-sm">
          <div className="border-b border-slate-200 px-6 py-4">
            <h2 className="text-base font-semibold text-slate-900">
              Banner Details
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              All Fields are Required
            </p>
          </div>

          <BannerEditComponent />
        </div>
      </section>
    </div>
  );
}