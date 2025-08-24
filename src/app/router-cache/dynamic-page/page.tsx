export const dynamic = 'force-dynamic'

export default function Page() {
    return (
        <div>
            <h1 className='font-bold text-4xl'>
                Client-side Router Cache - Dynamic page
            </h1>
            <div className='mt-6'>
                This page is dynamically rendered in{' '} <span className='text-blue-400'>run time</span>.
            </div>
            <div className='flex flex-col gap-10 mt-10 border rounded border-zinc-900 p-10'>
                <p>Fake text. For example: Caching is a technique for storing the result of data fetching and other
                    computations so that future requests for the same data can be served faster, without doing the work
                    again. While revalidation allows you to update cache entries without having to rebuild your entire
                    application.</p>
            </div>
        </div>
    )
}