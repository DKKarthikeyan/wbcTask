import type { JSX } from "react";

export type MenuItem = {
  className: string;
  tooltip: string;
  position: "right" | "top" | "bottom" | "left" | "mouse";
  icon: JSX.Element;
  text: string;
  link?: string;
  onClick?: () => void;
  submenu?: { icon: JSX.Element; text: string; link: string }[];
};