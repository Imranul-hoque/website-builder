"use client";

import React from "react";
import dynamic from "next/dynamic";

const WebsiteBuilder = dynamic(() => import("@/components/website-builder"), {
  ssr: false
});

const Editor = () => {
  return (
    <WebsiteBuilder />
  )
};

export default Editor;
