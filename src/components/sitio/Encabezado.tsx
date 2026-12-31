import Link from "next/link";
import { BotonWhatsApp } from "@/components/ui/BotonWhatsApp";
import { BotonTema } from "./BotonTema";
import { CabeceraPegajosa } from "./CabeceraPegajosa";
import { EnlacesMenu } from "./EnlacesMenu";
import { Logo } from "./Logo";
import { MenuMovil } from "./MenuMovil";

// Encabezado (color del tema) con borde dorado abajo y botón de modo claro/oscuro.
// - Escritorio (lg y más): logo, menú y botón en UNA fila, pegado arriba al hacer scroll.
// - Celular y tableta: logo + botón corto "Cotizar" + botón de menú (hamburguesa), que abre
//   el panel con los enlaces (MenuMovil).
// El enlace de la página actual lleva aria-current="page" (ver EnlacesMenu).
export function Encabezado() {
  return (
    <CabeceraPegajosa>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-x-2 px-4 py-3 sm:gap-x-6">
        <Link href="/" aria-label="Fesapy Distribuciones, ir al inicio" className="rounded max-[359px]:[&>span>span]:hidden">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <EnlacesMenu
            claseLista="flex flex-wrap gap-x-5"
            claseEnlace="inline-flex min-h-11 items-center font-titulo text-base font-bold uppercase tracking-wide text-texto"
          />
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-2">
          <BotonTema />
          <BotonWhatsApp variante="dorado" className="max-sm:px-2.5 max-[399px]:[&>svg]:hidden">
            {/* En celular: texto corto y, en los más angostos, sin ícono, para que quepa todo. */}
            <span className="sm:hidden">Cotizar</span>
            <span className="hidden sm:inline">Cotizar por WhatsApp</span>
          </BotonWhatsApp>
          <MenuMovil />
        </div>
      </div>
    </CabeceraPegajosa>
  );
}
