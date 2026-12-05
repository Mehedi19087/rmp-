import { Outlet, useLoaderData } from "react-router-dom";
import NewsProvider from "@/components/news/NewsProvider";
import { getEditorialBoard, getNewsDataset } from "@/lib/news";

export async function loadNews({ request }) {
  const [data, editorialBoard] = await Promise.all([
    getNewsDataset(request.signal),
    getEditorialBoard(request.signal),
  ]);
  return { ...data, editorialBoard };
}

export default function PublicLayout() {
  const data = useLoaderData();
  return <NewsProvider data={data}><Outlet /></NewsProvider>;
}
