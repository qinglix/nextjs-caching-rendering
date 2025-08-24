import {ProductType} from "@/app/request-memoization/page";
import Link from "next/link";
import {getData} from "@/lib/api-helpers";
import {cookies, headers} from "next/headers";

// export const dynamic = "force-dynamic";  // Use this, Change Dynamic Page
// export const revalidate = 0;

export default async function Page() {
    // Disable full route cache for three ways.

    // One way
    // const cookieData = cookies();

    // Two way
    // const headersData = headers();

    // Three way
    // const products = await getData(
    //     "http://localhost:8000/products",
    //     "Static Page",
    //     {cache: "no-store"}
    // );

    // Four way
    // const products = await getData(
    //     "http://localhost:8000/products",
    //     "Static Page",
    //     {next: {revalidate: 0}}
    // );

    const products = await getData(
        "http://localhost:8000/products",
        "Static Page"
    );

    return (
        <div>
            <h1 className="font-bold text-4xl">
                Full Route Cache - Static page
            </h1>
            <div className="mt-6">
                This page is statically rendered in{" "}
                <span className="text-blue-400">build time</span>.
            </div>
            <div className="flex flex-col gap-10 mt-10 border rounded border-zinc-900 p-10">
                <div className="flex gap-6">
                    {products.map((product: ProductType) => (
                        <Link
                            key={product.id}
                            className="flex rounded gap-6 border-zinc-800 bg-zinc-900 w-4xl h-40 items-center justify-center font-bold text-2xl"
                            href={`/data-cache/${product.id}`}
                        >
                            {product.title}
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    )
}