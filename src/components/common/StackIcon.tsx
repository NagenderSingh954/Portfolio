import React from "react";
import { Terminal } from "lucide-react";
import { FaReact, FaNodeJs, FaJava, FaMagic, FaCloudflare } from "react-icons/fa";
import {
  SiExpress,
  SiMongodb,
  SiSocketdotio,
  SiCloudinary,
  SiAuthelia,
  SiVercel,
  SiTypescript,
  SiSanity,
  SiMdx,
  SiPostgresql,
  SiPrisma,
  SiRender,
} from "react-icons/si";
import { RiTailwindCssFill, RiNextjsFill } from "react-icons/ri";
import { TbBrandFramerMotion } from "react-icons/tb";

const STACK_ICON_MAP: Record<
  string,
  React.ComponentType<{ className?: string; style?: React.CSSProperties }>
> = {
  FaReact,
  FaNodeJs,
  FaJava,
  FaMagic,
  FaCloudflare,
  SiExpress,
  SiMongodb,
  SiSocketdotio,
  SiCloudinary,
  SiAuthelia,
  SiVercel,
  SiTypescript,
  SiSanity,
  SiMdx,
  SiPostgresql,
  SiPrisma,
  SiRender,
  SiJudge0: Terminal,
  RiTailwindCssFill,
  RiNextjsFill,
  TbBrandFramerMotion,
};

export function StackIcon({
  icon,
  className,
  style,
}: {
  icon?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  if (!icon) return null;
  const Icon = STACK_ICON_MAP[icon];
  if (!Icon) return null;
  return <Icon className={className} style={style} />;
}
