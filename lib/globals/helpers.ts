export function pageHref(basePath: string, page: number, search: string = '') {
  const params = new URLSearchParams()
  if(search) {
    params.set("search", search)
  }
  if(page > 1) {
    params.set("page", String(page))
  }
  const query = params.toString()
  return query? `${basePath}?${query}`: basePath
}


export function pageItems(current: number, total: number) {
  const pages = [...new Set([1, current-1,current, current+1, total])]
    .filter((p) => p >=1 && p <= total)
    .sort((a,b) => a-b);
  return pages.flatMap((p, i) =>{
    return i > 0 && p - pages[i-1] > 1 ? ["...", p] : [p]
  })
}