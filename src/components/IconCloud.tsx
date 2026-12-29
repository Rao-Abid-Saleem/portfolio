"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Cloud,
  fetchSimpleIcons,
  ICloud,
  renderSimpleIcon,
  SimpleIcon,
} from "react-icon-cloud";

// Configuration for the 3D tag cloud
const cloudProps: Omit<ICloud, "children"> = {
  containerProps: {
    style: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      width: "100%",
      padding: 0,
    },
  },
  options: {
    reverse: true,
    depth: 1,
    wheelZoom: false,
    imageScale: 2,
    activeCursor: "default",
    tooltip: "native",
    initial: [0.1, -0.1],
    clickToFront: 500,
    tooltipDelay: 0,
    outlineColour: "#0000",
    maxSpeed: 0.04,
    minSpeed: 0.02,
  },
};

// Function to render a single simple-icon inside the cloud
const renderCustomIcon = (icon: SimpleIcon, theme: "light" | "dark") => {
  const bgHex = theme === "light" ? "#f3f2ef" : "#080510";
  const fallbackHex = theme === "light" ? "#6e6e73" : "#ffffff";
  const minContrastRatio = theme === "dark" ? 2 : 1.2;

  return renderSimpleIcon({
    icon,
    bgHex,
    fallbackHex,
    minContrastRatio,
    size: 42,
    aProps: {
      href: undefined,
      target: undefined,
      rel: undefined,
      onClick: (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) =>
        e.preventDefault(),
    },
  });
};

export interface IconCloudProps {
  /** Array of simple-icon slugs to display in the cloud */
  iconSlugs: string[];
}

type IconData = Awaited<ReturnType<typeof fetchSimpleIcons>>;

export default function IconCloud({ iconSlugs }: IconCloudProps) {
  const [data, setData] = useState<IconData | null>(null);

  useEffect(() => {
    let isMounted = true;

    // Fetch the simple-icons based on the provided slugs
    fetchSimpleIcons({ slugs: iconSlugs })
      .then((result) => {
        if (isMounted) setData(result);
      })
      // The globe is decoration; the skills list beside it says the same thing.
      .catch((error) => console.warn("Could not load the icon globe", error));

    return () => {
      isMounted = false;
    };
  }, [iconSlugs]);

  const renderedIcons = useMemo(() => {
    if (!data) return null;

    // Render each icon using the dark theme configuration
    return Object.values(data.simpleIcons).map((icon) =>
      renderCustomIcon(icon, "dark")
    );
  }, [data]);

  // Graceful loading state to prevent CLS
  if (!data) {
    return (
      <div
        className="flex items-center justify-center w-full min-h-[300px]"
        aria-label="Loading icons..."
      >
        <div className="w-64 h-64 rounded-full animate-pulse bg-white/5" />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center overflow-hidden w-full h-full">
      {/* @ts-ignore */}
      <Cloud {...cloudProps}>
        {renderedIcons}
      </Cloud>
    </div>
  );
}
