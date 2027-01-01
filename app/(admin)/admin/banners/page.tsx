import { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@iconify/react";
import axiosClient from "@/lib/services/axiosSevice";
import { cookies } from "next/headers";
import { Banner, Pagination, PER_PAGE } from "@/lib/globals/GlobalType";
import Image from "next/image";
import { pageHref, pageItems } from "@/lib/globals/helpers";
import { revalidatePath } from "next/cache";

export const metadata: Metadata = {
  title: "Banner Listing Page || Dashboard Panel",
};

async function deleteBanner(formData: FormData) {
  "use server";
  const token = (await cookies()).get("accessToken")?.value
  const id = String(formData.get("id"))
  await axiosClient.delete("/banner/"+id,{
    headers: {
      Authorization: `Bearer ${token}`
    }
  })
  revalidatePath("/admin/banners")
}


export default async function BannerListingPage({searchParams}: {
  searchParams: Promise<{search?: string, page?:string}>
}) {
  // server side component 
  const params = await searchParams; 
  const search = typeof params.search === 'string' ? params.search.trim() : "";
  const page = Math.max(1, Math.floor(Number(params.page)) || 1)

  const token = (await cookies()).get("accessToken")?.value
  let failed = false;
  let banners: Banner[] = []
  let total: number =0
  let totalPages = 1;

  try {
    const res = await axiosClient.get("/banner", {
      headers: {
        Authorization: `Bearer ${token}`
      },
      params: {search: search, page: page, limit: PER_PAGE}
    }) as {data: {result: Array<Banner>, pagination: Pagination}}
    
    banners = res.data.result
    total = res.data.pagination.total
    totalPages = Math.max(1, res.data.pagination.hasPages);

  } catch(exception) {
    failed = true;
    console.error("Exception: ", exception)
  }

  const from = banners.length ? (page-1) * PER_PAGE +1 : 0
  const to = banners.length ? from + banners.length -1 : 0

  return (
    <div className="min-h-screen">
      {/* First Section: Page Header & Search */}
      <section className="border-b border-slate-200 bg-white px-6 py-3">
        <div className="mx-auto w-full">
          {/* Header Row */}
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                Banners
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Manage and organize promotional banners displayed across your
                website.
              </p>
            </div>

            <Link
              href="/admin/banners/create"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
            >
              <Icon icon="solar:add-circle-linear" className="text-lg" />
              Add Banner
            </Link>
          </div>

          {/* Search Row */}
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center justify-end">
            <form
              action={"/admin/banners"}
              className="relative w-full sm:w-1/3"
            >
              <Icon
                icon="solar:magnifer-linear"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-slate-400"
              />
              <input
                type="search"
                key={search}
                name="search"
                defaultValue={search}
                placeholder="Search banners..."
                aria-label="Search banners"
                className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </form>
          </div>
        </div>
      </section>

      {/* Second Section: Banner Listing Table */}
      <section className="py-8">
        <div className="mx-auto w-full">
          <div className="overflow-hidden  border border-slate-200 bg-white shadow-sm">
            {/* Table Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
              <div>
                <h2 className="text-base font-semibold text-slate-900">
                  All Banners
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  A complete list of your website banners.
                </p>
              </div>

              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {total} Total
              </span>
            </div>

            {failed ? (
              <>No data found</>
            ) : (
              <>
                {/* Responsive Table */}
                <div className="overflow-x-auto">
                  <table className="w-full min-w-187.5 text-left">
                    <thead className="bg-slate-50">
                      <tr className="border-b border-slate-200">
                        <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Banner
                        </th>
                        <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Destination Link
                        </th>
                        <th className="px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Status
                        </th>
                        <th className="px-6 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                          Actions
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100">
                      {banners.map((banner) => (
                        <tr
                          key={banner.id}
                          className="transition hover:bg-slate-50/70"
                        >
                          {/* Banner Title & Thumbnail */}
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="h-12 w-20 shrink-0 overflow-hidden rounded-md ">
                                <Image
                                  src={banner.image.url}
                                  width={80}
                                  height={48}
                                  alt={banner.title}
                                  crossOrigin="anonymous"
                                  className="h-full w-full object-contain"
                                />
                              </div>

                              <div>
                                <p className="text-sm font-semibold text-slate-800">
                                  {banner.title}
                                </p>
                                <p className="mt-0.5 text-xs text-slate-400">
                                  ID: #{banner.id}
                                </p>
                              </div>
                            </div>
                          </td>

                          {/* Destination Link */}
                          <td className="px-6 py-4">
                            <Link
                              href={banner.link}
                              target="_banners"
                              className="flex items-center gap-2"
                            >
                              <Icon
                                icon="solar:link-linear"
                                className="shrink-0 text-base text-blue-400"
                              />
                              <span className="text-sm text-blue-600">
                                {banner.link}
                              </span>
                            </Link>
                          </td>

                          {/* Status */}
                          <td className="px-6 py-4">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                                banner.status === "active"
                                  ? "bg-green-50 text-green-700"
                                  : "bg-slate-100 text-slate-500"
                              }`}
                            >
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${
                                  banner.status === "active"
                                    ? "bg-green-500"
                                    : "bg-slate-400"
                                }`}
                              />
                              {banner.status}
                            </span>
                          </td>

                          {/* Action Buttons */}
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-end gap-2">
                              <Link
                                href={`/admin/banners/${banner.id}`}
                                title="Edit Banner"
                                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                              >
                                <Icon
                                  icon="solar:pen-2-linear"
                                  className="text-lg"
                                />
                              </Link>

                              <form action={deleteBanner}>
                                <input type="hidden" name="id" value={banner.id} />
                                <button
                                  type="submit"
                                  title="Delete Banner"
                                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                                >
                                  <Icon
                                    icon="solar:trash-bin-trash-linear"
                                    className="text-lg"
                                  />
                                </button>
                              </form>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 px-6 py-4 sm:flex-row">
                  <p className="text-sm text-slate-500">
                    Showing{" "}
                    <span className="font-medium text-slate-700">
                      {from}–{to}
                    </span>{" "}
                    of{" "}
                    <span className="font-medium text-slate-700">{total}</span>{" "}
                    results
                  </p>

                  <div className="flex items-center gap-1.5">
                    {/* Previous */}

                    {page > 1 ? (
                      <>
                        <Link
                          href={pageHref("/admin/banners", page - 1, search)}
                          className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-sm text-slate-500 transition hover:bg-slate-50"
                        >
                          <Icon icon="solar:alt-arrow-left-linear" />
                          <span>Prev</span>
                        </Link>
                      </>
                    ) : (
                      <>
                        <button
                          disabled
                          className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-sm text-slate-300"
                        >
                          <Icon icon="solar:alt-arrow-left-linear" />
                          <span>Prev</span>
                        </button>
                      </>
                    )}

                    {/* Page Numbers */}
                    {pageItems(page, totalPages).map((item, i) =>
                      typeof item === "number" ? (
                        <Link
                          href={pageHref("/admin/banners", item, search)}
                          key={i}
                          type="button"
                          aria-current={item === page ? "page" : undefined}
                          className={`h-9 min-w-9 rounded-lg px-3 text-sm flex items-center justify-center ${
                            item === page
                              ? " bg-blue-600 text-white font-semibold "
                              : " font-medium text-slate-600 transition hover:bg-slate-100 "
                          }`}
                        >
                          {item}
                        </Link>
                      ) : (
                        <>
                          <span className="px-1 text-sm text-slate-400">
                            ...
                          </span>
                        </>
                      ),
                    )}

                    {/* Next */}
                    {page < totalPages ? (
                      <>
                        <Link
                          href={pageHref("/admin/banners", page + 1, search)}
                          className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-sm text-slate-600 transition hover:bg-slate-50"
                        >
                          <span>Next</span>
                          <Icon icon="solar:alt-arrow-right-linear" />
                        </Link>
                      </>
                    ) : (
                      <>
                        <button
                          disabled
                          className="flex h-9 items-center gap-1 rounded-lg border border-slate-200 px-3 text-sm text-slate-300"
                        >
                          <span>Next</span>
                          <Icon icon="solar:alt-arrow-right-linear" />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
