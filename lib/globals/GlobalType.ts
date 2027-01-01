export const PER_PAGE = 20;
export type Pagination = {
  hasPages: number;
  limit: number;
  page: number;
  total: number;
};


export type Banner = {
  createdAt: Date;
  id: string;
  image: { url: string };
  link: string;
  status: string;
  title: string;
};