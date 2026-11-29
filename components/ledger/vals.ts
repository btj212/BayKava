"use client";

import { useDesignVals } from "../useDesignVals";

export const useVals = () =>
  useDesignVals({
    prefix: "",
    navActive: "#5a3a25",
    sizeOn: ["#2a1d14", "#efe5d3"],
    sizeOff: ["#faf4e8", "#2a1d14"],
    menuLabels: ["MENU", "CLOSE"],
  });
