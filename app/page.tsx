"use client";
/**
 * v0 by Vercel.
 * @see https://v0.dev/t/kYdabJWqWJi
 * Documentation: https://v0.dev/docs#integrating-generated-code-into-your-nextjs-app
 */
import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { useEffect } from "react";

export default function Component() {
  useEffect(() => {
    const handleSmoothScroll = (event: any) => {
      event.preventDefault();
      const targetId = event.currentTarget.getAttribute("href").slice(1);
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop,
          behavior: "smooth",
        });
      }
    };

    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach((link) => {
      link.addEventListener("click", handleSmoothScroll);
    });

    return () => {
      links.forEach((link) => {
        link.removeEventListener("click", handleSmoothScroll);
      });
    };
  }, []);

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <header className="px-4 lg:px-6 h-14 flex items-center">
        <Link
          href="#"
          className="flex items-center justify-center"
          prefetch={false}
        >
          <CodeIcon className="h-6 w-6" />
          <span className="sr-only">
            Joaquín de la Iglesia&apos;s Portfolio
          </span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link
            href="#projects"
            className="content-center text-sm font-medium hover:underline underline-offset-4"
            prefetch={false}
          >
            Projects
          </Link>
          <Link
            href="#skills"
            className="content-center text-sm font-medium hover:underline underline-offset-4"
            prefetch={false}
          >
            Skills
          </Link>
          <Link
            href="#contact"
            className="content-center text-sm font-medium hover:underline underline-offset-4"
            prefetch={false}
          >
            Contact
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-muted flex justify-center">
          <div className="container px-4 md:px-6 grid gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                  Joaquín de la Iglesia
                </h1>
                <h2 className="text-xl font-semibold text-muted-foreground">
                  Full Stack Developer
                </h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  I&apos;m a passionate web developer with experience in
                  front-end and back-end technologies. I enjoy creating
                  attractive and functional user interfaces using HTML5, CSS3,
                  and JavaScript. I have worked with frameworks like React, Vite
                  and Next.js to achieve better results.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link
                  href="#projects"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                  prefetch={false}
                >
                  View Projects
                </Link>
                <Link
                  href="#contact"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                  prefetch={false}
                >
                  Contact Me
                </Link>
              </div>
            </div>
            <img
              src="/avatar.jpg"
              width="550"
              height="550"
              alt="Hero"
              className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:aspect-square"
            />
          </div>
        </section>
        <section
          id="projects"
          className="w-full py-12 md:py-24 lg:py-32 flex justify-center"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  My Projects
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Check out some of the projects I&apos;ve worked on. From web
                  applications to mobile apps, I&apos;ve got a diverse portfolio
                  showcasing my skills.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-2 lg:gap-12">
              <Card className="w-full">
                <CardHeader>
                  <CardTitle>E GYM</CardTitle>
                  <CardDescription>
                    This project, utilizes Vite with Tailwind CSS and DaisyUI
                    for agile front-end development of a vitamin and training
                    supplements e-commerce platform. On the server side, Node.js
                    with Express is employed to create a RESTful API that
                    interacts with a MongoDB database to manage products,
                    orders, and users. This combination of technologies enables
                    the construction of a modern, efficient, and scalable web
                    application with an attractive user interface and
                    comprehensive features for online shopping and product
                    management.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Image
                    src="/projects/egym.png"
                    width="550"
                    height="310"
                    alt="Project 1"
                    className="mx-auto aspect-video overflow-hidden rounded-xl object-contain object-center sm:w-full"
                  />
                </CardContent>
                <CardFooter>
                  <Link
                    href="https://frontend-pf-three.vercel.app/"
                    className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none"
                    prefetch={false}
                  >
                    View Project
                  </Link>
                </CardFooter>
              </Card>
              <Card className="w-full">
                <CardHeader>
                  <CardTitle>PokéSearch</CardTitle>
                  <CardDescription>
                    This project combines Vite on the front-end with React to
                    create an interactive user interface, allowing users to
                    search and filter Pokémon using data obtained from the
                    PokeAPI via the Node.js server. The application provides
                    comprehensive details of selected Pokémon, including image,
                    name, type, and statistics, all presented in a clear and
                    efficient manner. Load and performance optimization is
                    achieved through Vite, enabling a smooth user experience.
                    This approach demonstrates how to integrate modern
                    technologies to develop dynamic web applications that
                    effectively consume and present data from an external API in
                    an engaging way.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Image
                    src="/projects/pokesearch.png"
                    width="550"
                    height="310"
                    alt="Project 2"
                    className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full"
                  />
                </CardContent>
                <CardFooter>
                  <Link
                    href="/"
                    className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled"
                    prefetch={false}
                  >
                    View Project
                  </Link>
                </CardFooter>
              </Card>
              <Card className="w-full">
                <CardHeader>
                  <CardTitle>Rick and Morty Character Showcase</CardTitle>
                  <CardDescription>
                    This project leverages React and the Rick and Morty API to
                    create an interactive character showcase. Users can browse
                    through a list of characters, filter by name, and view
                    detailed information about each character, including their
                    image, name, species, and status. Vite and Tilt Parallax was
                    used for the frontend, and Express, CORS, Axios, and Morgan
                    for the backend. PostgreSQL was used as database engine.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Image
                    src="/projects/rickandmorty.gif"
                    width="550"
                    height="310"
                    alt="Project 2"
                    className="mx-auto aspect-video overflow-hidden rounded-xl object-contain object-center sm:w-full"
                  />
                </CardContent>
                <CardFooter>
                  <Link
                    href="#"
                    className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none"
                    prefetch={false}
                  >
                    View Project
                  </Link>
                </CardFooter>
              </Card>
              <Card className="w-full">
                <CardHeader>
                  <CardTitle>Pokémon TCG Card Showcase</CardTitle>
                  <CardDescription>
                    A web application built with Next.js, designed for fans of
                    the Pokémon Trading Card Game (TCG) who want to explore
                    detailed information about various cards, expansions, and
                    more. The app provides a comprehensive database of Pokémon
                    cards, allowing users to search, filter, and view in-depth
                    details about each card and its associated set.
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
                    className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none"
                    prefetch={false}
                  >
                    View Project
                  </Link>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>
        <section
          id="skills"
          className="w-full py-12 md:py-24 lg:py-32 bg-muted flex justify-center"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  My Skills
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  I have a diverse set of skills that I&apos;ve developed over
                  the years, including proficiency in various programming
                  languages, frameworks, and tools.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <div className="grid gap-1">
                <h3 className="text-lg font-bold">Front-end</h3>
                <p className="text-sm text-muted-foreground">
                  React, Vite, Next.js, Bootstrap, Tailwind CSS, DaisyUI, HTML,
                  CSS, Javascript
                </p>
              </div>
              <div className="grid gap-1">
                <h3 className="text-lg font-bold">Back-end</h3>
                <p className="text-sm text-muted-foreground">
                  Node.js, Express, Axios, PHP
                </p>
              </div>
              <div className="grid gap-1">
                <h3 className="text-lg font-bold">Other</h3>
                <p className="text-sm text-muted-foreground">
                  Git, Vercel, Railway, Heroku, MongoDB, PostgreSQL
                </p>
              </div>
            </div>
          </div>
        </section>
        <section
          id="contact"
          className="w-full py-12 md:py-24 lg:py-32 flex justify-center"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  Get in Touch
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Whether you have a project in mind or just want to chat, feel
                  free to reach out. I&apos;m always happy to connect with
                  fellow developers and explore new opportunities.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link
                  href="https://github.com/jdelaiglesia"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                  prefetch={false}
                  target="_blank"
                >
                  GitHub
                </Link>
                <Link
                  href="https://www.linkedin.com/in/joaquin-de-la-iglesia/"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                  prefetch={false}
                  target="_blank"
                >
                  LinkedIn
                </Link>
                <Link
                  href="mailto:joaquindelaiglesia@vivaldi.net"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                  prefetch={false}
                  target="_blank"
                >
                  Email
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">
          &copy; 2024 Joaquín de la Iglesia. All rights reserved.
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <p className="text-xs text-muted-foreground">
            Made with Next.js and ❤️ from Argentina
          </p>
        </nav>
      </footer>
    </div>
  );
}

function CodeIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
