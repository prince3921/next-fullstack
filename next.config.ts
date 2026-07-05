import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler:false,
  env:{
    NEXTAUTH_URL:process.env.NEXTAUTH_URL
  },

  allowedDevOrigins:['172.19.0.1']
  
  // webpack: (config,{dev,isServer})=>{

  //   if (dev) {
  //    return config.devtool="source-map" 
  //   }
    
  //   return config
  // }
};

export default nextConfig;
