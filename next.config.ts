import type {NextConfig} from "next";

const nextConfig: NextConfig = {
    /* config options here */
    experimental: {
        staleTimes: {
            static: 5,
            dynamic: 0,
        }
    }
};

export default nextConfig;
