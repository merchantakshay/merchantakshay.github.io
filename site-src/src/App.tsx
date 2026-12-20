import { createElement, useState, type MouseEvent } from "react";

type Page = "home" | "work" | "places" | "interests" | "projects" | "travel" | "socials";
const pages: Page[] = ["home", "work", "places", "interests", "projects", "travel", "socials"];
const components: Record<Page, string> = {
  home: "home-illustrated",
  work: "work-editorial",
  places: "places-chapters",
  interests: "interest-cabinet",
  projects: "projects-studio",
  travel: "travel-atlas",
  socials: "social-stationery",
};
const Arrow = () => <span aria-hidden="true">↗</span>;

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const goTo = (next: Page) => {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "auto" });
  };
  const handleHomeLink = (event: MouseEvent<HTMLDivElement>) => {
    const target = event.target instanceof Element
      ? event.target.closest<HTMLElement>("[data-home-page]")
      : null;
    const next = target?.dataset.homePage as Page;
    if (pages.includes(next)) goTo(next);
  };

  return <main className="site editorial-v2">
    <div className="canvas">
      <header className="topbar">
        <button className="monogram" onClick={() => goTo("home")}>AM<span>.</span></button>
        <nav>{pages.map(name => <button key={name} className={page === name ? "active" : ""} onClick={() => goTo(name)}>{name}</button>)}</nav>
        <a className="say-hello" href="mailto:merchantakshay94@gmail.com">Say hello <Arrow/></a>
      </header>
      {page === "home"
        ? <div onClick={handleHomeLink}>{createElement(components.home)}</div>
        : createElement(components[page])}
    </div>
  </main>;
}
