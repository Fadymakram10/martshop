import type { NextConfig } from "next";
import { PathnameContext } from "next/dist/shared/lib/hooks-client-context.shared-runtime";
import { hostname } from "os";

const nextConfig: NextConfig = {
  /* config options here */

  images:{
    remotePatterns:[
    {
      protocol:'https',
      hostname:'ecommerce.routemisr.com',
      pathname:'/Route-Academy-*/*'
    }
    ]
  }
};

export default nextConfig;
