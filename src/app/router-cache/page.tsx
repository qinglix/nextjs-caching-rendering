import Link from "next/link";

export default function Page() {
    return (
        <div>
            <h1 className="font-bold text-4xl">
                Client-side Router Cache
            </h1>

            <div className="flex flex-col gap-10 mt-10 p-10">
                <p>Fake text. For example: Caching is a technique for storing the result of data fetching and other
                    computations so that future requests for the same data can be served faster, without doing the work
                    again. While revalidation allows you to update cache entries without having to rebuild your entire
                    application.</p>

                <Link href='/router-cache/static-page'
                      className='border border-zinc-800 p-3 rounded cursor-pointer hover:bg-zinc-900'
                    // prefetch={false}
                >
                    Go to static page
                </Link>
                <Link href='/router-cache/dynamic-page'
                      className='border border-zinc-800 p-3 rounded cursor-pointer hover:bg-zinc-900'
                    // prefetch={false}
                >
                    Go to dynamic page
                </Link>
            </div>
        </div>
    )
}