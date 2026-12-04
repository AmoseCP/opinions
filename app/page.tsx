import Image from 'next/image'
import entries from '@/app/db/games.json'
import styles from './games.module.css'
import controller from '@/public/static/assets/images/game-controller.webp'

type Game = { name: string; url: string }

function isGame(entry: Partial<Game> | null): entry is Game {
  if (typeof entry?.name !== 'string' || !entry.name.trim() || typeof entry.url !== 'string') return false

  try {
    const { protocol } = new URL(entry.url)
    return protocol === 'https:' || protocol === 'http:'
  } catch {
    return false
  }
}

const games = (entries as (Partial<Game> | null)[]).filter(isGame)

export default function Home() {
  return (
    <main id="main-content" className="shell">
      <div className={styles.home}>
        <section className={styles.hero} aria-labelledby="games-heading">
          <div className={styles.art}>
            <Image src={controller} alt="" fill preload sizes="(max-width: 640px) 100vw, (max-width: 1264px) 66vw, 800px" />
          </div>
          <div className={styles.heroCopy}>
            <h1 id="games-heading">游戏大厅</h1>
            {games.length > 0 && <a className={styles.heroLink} href="#games">浏览游戏</a>}
          </div>
        </section>

        <section className={styles.catalog} id="games" aria-labelledby="catalog-heading">
          <h2 id="catalog-heading">全部游戏</h2>
          {games.length > 0 ? (
            <ul className={styles.grid}>
              {games.map(({ name, url }, index) => (
                <li key={`${url}-${index}`}>
                  <a className={styles.card} href={url.trim()}>
                    <span className={styles.icon} aria-hidden="true" />
                    <span className={styles.cardName}>{name.trim()}</span>
                    <span className={styles.cardAction}>打开游戏</span>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className={styles.empty}>
              <span className={styles.icon} aria-hidden="true" />
              <p>暂无游戏</p>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
