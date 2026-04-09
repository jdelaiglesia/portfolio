"use client";
/**
 * v0 by Vercel.
 * @see https://v0.dev/t/kYdabJWqWJi
 * Documentation: https://v0.dev/docs#integrating-generated-code-into-your-nextjs-app
 */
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
import { useEffect, useState } from "react";
import ProficiencyBadge from "@/components/ui/proficiency";
import WorkExperience from "@/components/ui/work-experience";

export default function Component() {
  const [language, setLanguage] = useState("en");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
  };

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
      <header className="px-4 lg:px-6 h-14 flex items-center sticky top-0 z-50 bg-background border-b">
        <Link
          href="#"
          className="flex items-center justify-center"
          prefetch={false}
        >
          <CodeIcon className="h-6 w-6" />
          <span className="sr-only">
            {language === "en"
              ? "Joaquín de la Iglesia's Portfolio"
              : "Portfolio de Joaquín de la Iglesia"}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="ml-auto hidden sm:flex items-center gap-4 sm:gap-6">
          <Link
            href="#projects"
            className="content-center text-sm font-medium hover:underline underline-offset-4"
            prefetch={false}
          >
            {language === "en" ? "Projects" : "Proyectos"}
          </Link>
          <Link
            href="#skills"
            className="content-center text-sm font-medium hover:underline underline-offset-4"
            prefetch={false}
          >
            {language === "en" ? "Skills" : "Habilidades"}
          </Link>
          <Link
            href="#experience"
            className="content-center text-sm font-medium hover:underline underline-offset-4"
            prefetch={false}
          >
            {language === "en" ? "Experience" : "Experiencia"}
          </Link>
          <Link
            href="#contact"
            className="content-center text-sm font-medium hover:underline underline-offset-4"
            prefetch={false}
          >
            {language === "en" ? "Contact" : "Contacto"}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => handleLanguageChange("en")}
          >
            <Image
              src="/uk-flag.svg"
              width={24}
              height={24}
              alt="UK"
              style={{ aspectRatio: "24/24", objectFit: "cover" }}
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => handleLanguageChange("es")}
          >
            <Image
              src="/es-flag.svg"
              width={24}
              height={24}
              alt="ES"
              style={{ aspectRatio: "24/24", objectFit: "cover" }}
            />
          </Button>
        </nav>

        {/* Mobile controls */}
        <div className="ml-auto flex sm:hidden items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => handleLanguageChange("en")}
          >
            <Image
              src="/uk-flag.svg"
              width={24}
              height={24}
              alt="UK"
              style={{ aspectRatio: "24/24", objectFit: "cover" }}
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => handleLanguageChange("es")}
          >
            <Image
              src="/es-flag.svg"
              width={24}
              height={24}
              alt="ES"
              style={{ aspectRatio: "24/24", objectFit: "cover" }}
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? (
              <XIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </Button>
        </div>
      </header>

      {/* Mobile dropdown menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden sticky top-14 z-40 bg-background border-b flex flex-col py-3 px-4 gap-4">
          <Link
            href="#projects"
            className="text-sm font-medium hover:underline underline-offset-4"
            prefetch={false}
            onClick={() => setMobileMenuOpen(false)}
          >
            {language === "en" ? "Projects" : "Proyectos"}
          </Link>
          <Link
            href="#skills"
            className="text-sm font-medium hover:underline underline-offset-4"
            prefetch={false}
            onClick={() => setMobileMenuOpen(false)}
          >
            {language === "en" ? "Skills" : "Habilidades"}
          </Link>
          <Link
            href="#experience"
            className="text-sm font-medium hover:underline underline-offset-4"
            prefetch={false}
            onClick={() => setMobileMenuOpen(false)}
          >
            {language === "en" ? "Experience" : "Experiencia"}
          </Link>
          <Link
            href="#contact"
            className="text-sm font-medium hover:underline underline-offset-4"
            prefetch={false}
            onClick={() => setMobileMenuOpen(false)}
          >
            {language === "en" ? "Contact" : "Contacto"}
          </Link>
        </div>
      )}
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
                {language === "en" ? (
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    I&apos;m a passionate web developer with experience in
                    front-end and back-end technologies. I enjoy creating
                    attractive and functional user interfaces using HTML5, CSS3,
                    and JavaScript. I have worked with frameworks like React,
                    Vite and Next.js to achieve better results.
                  </p>
                ) : (
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Soy un desarrollador web apasionado con experiencia en
                    tecnologías front-end y back-end. Disfruto creando
                    interfaces de usuario atractivas y funcionales usando HTML5,
                    CSS3 y JavaScript. He trabajado con frameworks como React,
                    Vite y Next.js para lograr mejores resultados.
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link
                  href="#projects"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                  prefetch={false}
                >
                  {language === "en" ? "View Projects" : "Ver Proyectos"}
                </Link>
                <Link
                  href="#contact"
                  className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                  prefetch={false}
                >
                  {language === "en" ? "Contact Me" : "Contactame"}
                </Link>
              </div>
            </div>
            <Image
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
                  {language === "en" ? "My Projects" : "Mis Proyectos"}
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  {language === "en"
                    ? "Check out some of the projects I've worked on. From web applications to mobile apps, I've got a diverse portfolio showcasing my skills."
                    : "Echá un vistazo a algunos de los proyectos en los que trabajé. Desde aplicaciones web a aplicaciones móviles, tengo una amplia variedad de proyectos que muestra mis habilidades."}
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-2 lg:gap-12">
              <Card className="w-full">
                <CardHeader>
                  <CardTitle>E GYM</CardTitle>
                  <CardDescription>
                    {language === "en"
                      ? "This project utilizes Vite with Tailwind CSS and DaisyUI for agile front-end development of a vitamin and training supplements e-commerce platform. On the server side, Node.js with Express is employed to create a RESTful API that interacts with a MongoDB database to manage products, orders, and users. This combination of technologies enables the construction of a modern, efficient, and scalable web application with an attractive user interface and comprehensive features for online shopping and product management."
                      : "Este proyecto utiliza Vite con Tailwind CSS y DaisyUI para el desarrollo ágil del front-end de una plataforma de e-commerce de vitaminas y suplementos de entrenamiento. En el lado del servidor, se emplea Node.js con Express para crear una API RESTful que interactúa con una base de datos MongoDB para gestionar productos, pedidos y usuarios. Esta combinación de tecnologías permite construir una aplicación web moderna, eficiente y escalable, con una atractiva interfaz de usuario y completas funcionalidades para la compra online y la gestión de productos."}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ProficiencyBadge tech="Vite" color="primary" />
                  <ProficiencyBadge tech="Tailwind CSS" color="primary" />
                  <ProficiencyBadge tech="DaisyUI" color="primary" />
                  <ProficiencyBadge tech="Node.js" color="secondary" />
                  <ProficiencyBadge tech="Express" color="secondary" />
                  <ProficiencyBadge tech="RESTful API" color="secondary" />
                  <ProficiencyBadge tech="MongoDB" color="destructive" />
                  <ProficiencyBadge tech="Scrum" color="muted" />
                  <Image
                    src="/projects/egym.png"
                    width="550"
                    height="310"
                    alt="E GYM"
                    className="mx-auto aspect-video overflow-hidden rounded-xl object-contain object-center sm:w-full"
                  />
                </CardContent>
                <CardFooter>
                  <Link
                    href="https://frontend-pf-three.vercel.app/"
                    className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none"
                    prefetch={false}
                  >
                    {language === "en" ? "View Project" : "Ver Proyecto"}
                  </Link>
                </CardFooter>
              </Card>
              <Card className="w-full">
                <CardHeader>
                  <CardTitle>PokéSearch</CardTitle>
                  <CardDescription>
                    {language === "en"
                      ? "This project combines Vite on the front-end with React to create an interactive user interface, allowing users to search and filter Pokémon using data obtained from the PokeAPI via the Node.js server. The application provides comprehensive details of selected Pokémon, including image, name, type, and statistics, all presented in a clear and efficient manner. Load and performance optimization is achieved through Vite, enabling a smooth user experience. This approach demonstrates how to integrate modern technologies to develop dynamic web applications that effectively consume and present data from an external API in an engaging way."
                      : "Este proyecto combina Vite en el front-end con React para crear una interfaz de usuario interactiva, que permite a los usuarios buscar y filtrar Pokémon utilizando datos obtenidos de la PokeAPI a través del servidor Node.js. La aplicación proporciona detalles completos de los Pokémon seleccionados, incluyendo imagen, nombre, tipo y estadísticas, todo ello presentado de una manera clara y eficiente. La optimización de la carga y el rendimiento se consigue a través de Vite, lo que permite una experiencia de usuario fluida. Este enfoque demuestra cómo integrar tecnologías modernas para desarrollar aplicaciones web dinámicas que consuman y presenten eficazmente datos de una API externa de forma atractiva."}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ProficiencyBadge tech="Vite" color="primary" />
                  <ProficiencyBadge tech="RESTful API" color="secondary" />
                  <ProficiencyBadge tech="Node.js" color="secondary" />
                  <ProficiencyBadge tech="Express" color="secondary" />
                  <ProficiencyBadge tech="PostgreSQL" color="destructive" />
                  <Image
                    src="/projects/pokesearch.png"
                    width="550"
                    height="310"
                    alt="Pokesearch"
                    className="mx-auto aspect-video overflow-hidden rounded-xl object-contain object-center sm:w-full"
                  />
                </CardContent>
                <CardFooter>
                  <Link
                    href="/"
                    className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled"
                    prefetch={false}
                  >
                    {language === "en" ? "View Project" : "Ver Proyecto"}
                  </Link>
                </CardFooter>
              </Card>
              <Card className="w-full">
                <CardHeader>
                  <CardTitle>Mineseeker</CardTitle>
                  <CardDescription>
                    {language === "en"
                      ? "This project was made using React and Next.js. It's a Minesweeper clone, made by Microsoft."
                      : "Este proyecto fue hecho usando React y Next.js. Es un clon del Buscaminas, hecho por Microsoft."}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Image
                    src="/projects/mineseeker.png"
                    width="550"
                    height="310"
                    alt="Mineseeker"
                    className="mx-auto aspect-video overflow-hidden rounded-xl object-contain object-center sm:w-full"
                  />
                </CardContent>
                <CardFooter>
                  <Link
                    href="https://jdelaiglesia.github.io/mineseeker"
                    className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none"
                    prefetch={false}
                  >
                    {language === "en" ? "View Project" : "Ver Proyecto"}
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
                  {language === "en" ? "My Skills" : "Mis Habilidades"}
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  {language === "en"
                    ? "I have a diverse set of skills that I've developed over the years, including proficiency in various programming languages, frameworks, and tools."
                    : "Poseo un variado conjunto de aptitudes que he desarrollado a lo largo de los años, incluído el dominio de varios lenguajes de programación, frameworks y herramientas."}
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
                <h3 className="text-lg font-bold">
                  {language === "en" ? "Other" : "Otros"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  Git, Vercel, Railway, Heroku, MongoDB, PostgreSQL, Jira, Redux
                  & Redux Thunk
                </p>
              </div>
            </div>
          </div>
        </section>
        <section
          id="experience"
          className="w-full py-12 md:py-24 lg:py-32 flex justify-center"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  {language === "en" ? "My Work Experience" : "Mi Experiencia Laboral"}
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  {language === "en"
                    ? "Here's a overview of my professional journey and the companies I've worked with."
                    : "Acá hay un resumen de mi trayectoria profesional y las empresas con las que he trabajado."}
                </p>
              </div>
            </div>
            <div className="max-w-4xl mx-auto space-y-6">
              <WorkExperience
                company="Ingenes"
                position={language === "en" ? "Node.js Developer" : "Desarrollador Node.js"}
                period="12/2024 - Present"
                description={
                  language === "en"
                    ? "I developed and maintained modern web applications using a variety of technologies. I provided support and enhancements to internal systems, ensuring their optimal performance and adaptability to changing business needs."
                    : "Desarrollé y mantuve aplicaciones web modernas utilizando diversas tecnologías. Brindé soporte y mejoras a sistemas internos, asegurando su óptimo funcionamiento y adaptabilidad a las necesidades cambiantes del negocio."
                }
                logo="/companies/ingenes.webp"
                logoPosition="left"
                companyUrl="https://www.ingenes.com"
                technologies={["Vue", "Node.js", "SQL Server", "ASP", "Postman", "Linux", "Git"]}
              />
              <WorkExperience
                company="DASCalendar"
                position={language === "en" ? "Intern Developer" : "Desarrollador Pasante"}
                period="01/2024 - 03/2024"
                description={
                  language === "en"
                    ? "I collaborated in the construction of complete web solutions from the frontend to the backend, working with modern technologies and agile methodologies."
                    : "Colaboré en la construcción de soluciones web completas desde el frontend hasta el backend, trabajando con tecnologías modernas y metodologías ágiles."
                }
                logo="/companies/dascalendar.jpg"
                logoPosition="right"
                companyUrl="https://www.descubre.vc/dascalendar"
                technologies={["Node.js", "Express", "MongoDB", "PHP", "Bootstrap"]}
              />
            </div>
          </div>
        </section>
        <section
          id="contact"
          className="w-full py-12 md:py-24 lg:py-32 flex bg-muted justify-center"
        >
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  {language === "en"
                    ? "Get in Touch"
                    : "Ponete en contacto conmigo"}
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  {language === "en"
                    ? "Whether you have a project in mind or just want to chat, feel free to reach out. I'm always happy to connect with fellow developers and explore new opportunities."
                    : "Si tenés un proyecto en mente o simplemente querés charlar, no dudes en ponerte en contacto conmigo. Siempre estoy encantado de conectar con otros desarrolladores y explorar nuevas oportunidades."}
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
          {language === "en"
            ? `© 2024 Joaquín de la Iglesia. All rights reserved.`
            : "© 2024 Joaquín de la Iglesia. Todos los derechos reservados."}
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <p className="text-xs text-muted-foreground">
            {language === "en"
              ? "Made with Next.js and ❤️ from Argentina"
              : "Hecho con Next.js y ❤️ desde Argentina"}
          </p>
        </nav>
      </footer>
    </div>
  );
}

function MenuIcon(props: any) {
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
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}

function XIcon(props: any) {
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
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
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
