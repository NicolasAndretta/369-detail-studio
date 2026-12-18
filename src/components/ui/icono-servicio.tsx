import {
  Armchair,
  CarFront,
  Cog,
  Disc3,
  Droplets,
  Lightbulb,
  Shield,
  ShieldCheck,
  Sparkles,
  Tag,
  type LucideIcon,
} from "lucide-react";
import type { IconoServicio as Nombre } from "@/data/servicios";

const ICONOS: Record<Nombre, LucideIcon> = {
  droplets: Droplets,
  sparkles: Sparkles,
  shield: Shield,
  "shield-check": ShieldCheck,
  armchair: Armchair,
  cog: Cog,
  "car-front": CarFront,
  lightbulb: Lightbulb,
  tag: Tag,
  disc: Disc3,
};

/** Ícono de Lucide de cada servicio (mismo trazo en todo el sitio). */
export function IconoServicio({ nombre, size = 24 }: { nombre: Nombre; size?: number }) {
  const Icono = ICONOS[nombre];
  return <Icono size={size} strokeWidth={1.6} aria-hidden="true" />;
}
