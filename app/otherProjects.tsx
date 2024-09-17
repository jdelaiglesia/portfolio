import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export default function otherProjects() {
  function pokemonTCG(language: any) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Pokémon TCG Card Showcase</CardTitle>
          <CardDescription>
            {language === "en"
              ? "A web application built with Next.js, designed for fans of the Pokémon Trading Card Game (TCG) who want to explore detailed information about various cards, expansions, and more. The app provides a comprehensive database of Pokémon cards, allowing users to search, filter, and view in-depth details about each card and its associated set."
              : "Una aplicación web construida con Next.js, diseñada para los fans del Juego de Cartas Coleccionables (JCC) de Pokémon que quieran explorar información detallada sobre varias cartas, expansiones y mucho más. La aplicación ofrece una completa base de datos de cartas Pokémon, que permite a los usuarios buscar, filtrar y ver información detallada sobre cada carta y su expansión asociada."}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Image
            src="/projects/pokemontcgapi.png"
            width="550"
            height="310"
            alt="Pokémon TCG Card Showcase"
            className="mx-auto aspect-video overflow-hidden rounded-xl object-contain object-center sm:w-full"
          />
        </CardContent>
        <CardFooter>
          <Link
            href="#"
            className="btn-disabled inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-disabled hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none"
            prefetch={false}
          >
            {language === "en" ? "View Project" : "Ver Proyecto"}
          </Link>
        </CardFooter>
      </Card>
    );
  }
}
