"use client";

import dynamic from "next/dynamic";

const SceneWrapper = dynamic(() => import("@/components/3d/SceneWrapper"), { ssr: false });

export default SceneWrapper;
