import type { Metadata } from "next"
import { SiteFooter, SiteNav } from "@/components/site"

export const metadata: Metadata = {
  title: "Currently working on · Leo Yang",
}

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties

export default function CurrentPage() {
  return (
    <>
      <SiteNav />
      <main className="page">
        <header className="now-head">
          <h1 className="display" data-reveal>Currently<br />working on</h1>
        </header>

        <article className="entry">
          <a
            className="entry__media shutter"
            href="https://yclonebinator.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            data-reveal
          >
            <img
              src="/img/demo-clonebinator.jpg"
              alt="Y Clonebinator: “Someone already built your idea”, with a box to describe a startup idea"
              width={1440}
              height={900}
            />
          </a>
          <div className="entry__text">
            <h2 className="display" data-reveal style={delay(1)}>Y Clonebinator</h2>
            <p data-reveal style={delay(2)}>
              Type a startup idea, see how many clones already exist and how many died.
            </p>
            <a
              className="button"
              href="https://yclonebinator.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              style={delay(3)}
            >
              Try Y Clonebinator
            </a>
          </div>
        </article>

        <article className="entry">
          <a className="entry__media shutter" href="https://slopkins.vercel.app/" target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" data-reveal>
            <img src="/img/demo-slopkins.jpg" alt="Slopkins feed: a friend's rated dining hall plate, badge progress, and the best dish at each dining hall right now" width={1440} height={900} />
          </a>
          <div className="entry__text">
            <h2 className="display" data-reveal style={delay(1)}>Slopkins</h2>
            <p data-reveal style={delay(2)}>
              Rate Johns Hopkins dining hall plates, check today&apos;s menus, and see what your friends are eating.
            </p>
            <a className="button" href="https://slopkins.vercel.app/" target="_blank" rel="noopener noreferrer" data-reveal style={delay(3)}>
              Try Slopkins
            </a>
          </div>
        </article>
        <article className="entry">
          <a className="entry__media shutter" href="https://barkoff-jhu.vercel.app/" target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" data-reveal>
            <img src="/img/demo-barkoff.jpg" alt="Bark Off: “Pick your fight”, with pixel-art dogs on Solo and Duel panels" width={1440} height={900} />
          </a>
          <div className="entry__text">
            <h2 className="display" data-reveal style={delay(1)}>Bark Off</h2>
            <p data-reveal style={delay(2)}>
              Bark into your mic and get scored on how loud you are and how much you sound like a dog. Play solo or in ranked 1v1 duels.
            </p>
            <a className="button" href="https://barkoff-jhu.vercel.app/" target="_blank" rel="noopener noreferrer" data-reveal style={delay(3)}>
              Play Bark Off
            </a>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  )
}
