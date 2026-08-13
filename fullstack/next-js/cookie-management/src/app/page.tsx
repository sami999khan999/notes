import { cookies } from "next/headers";

export default async function Home() {
  const lastRefresh = (await cookies()).get("last-refresh");

  console.log("==============lastRefresh===========", lastRefresh);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black"></div>
  );
}
