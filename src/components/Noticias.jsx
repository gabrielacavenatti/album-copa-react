import { useState, useEffect } from "react";
import axios from "axios";
import styles from "./Noticias.module.css";

export default function Noticias() {
  const [noticias, setNoticias] = useState([]);
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    buscarNoticias();
  }, []);

  async function buscarNoticias() {
    try {
      setCarregando(true);

      const res = await axios.get("https://api.rss2json.com/v1/api.json", {
        params: {
          rss_url: "https://news.google.com/rss/search?q=Copa+do+Mundo+2026&hl=pt-BR&gl=BR&ceid=BR:pt-419",
        },
      });

      const items = res.data?.items;

      if (items && items.length > 0) {
        setNoticias(
          items.slice(0, 6).map((item) => ({
            title: item.title,
            description: item.description?.replace(/<[^>]+>/g, "").slice(0, 150),
            url: item.link,
            image: item.thumbnail || null,
            publishedAt: item.pubDate,
            source: { name: item.author || "Google News" },
          }))
        );
      } else {
        usarFallback();
      }
    } catch {
      usarFallback();
    } finally {
      setCarregando(false);
    }
  }

  function usarFallback() {
    setNoticias([
      {
        title: "Copa do Mundo 2026: tudo sobre a maior edição da história",
        description: "Com 48 seleções e três países-sede (EUA, México e Canadá), a Copa 2026 promete ser inesquecível.",
        url: "https://ge.globo.com/futebol/copa-do-mundo/",
        image: null,
        publishedAt: "2026-06-20T10:00:00Z",
        source: { name: "Globo Esporte" },
      },
      {
        title: "Vinicius Jr. e a seleção brasileira na Copa 2026",
        description: "O Brasil chega como um dos favoritos ao título com Vinicius Jr. como grande estrela da equipe.",
        url: "https://ge.globo.com/futebol/seleao-brasileira/",
        image: null,
        publishedAt: "2026-06-19T14:00:00Z",
        source: { name: "Globo Esporte" },
      },
      {
        title: "Messi e Cristiano Ronaldo na Copa 2026",
        description: "As duas maiores lendas disputam possivelmente sua última Copa do Mundo.",
        url: "https://ge.globo.com/futebol/copa-do-mundo/",
        image: null,
        publishedAt: "2026-06-18T09:00:00Z",
        source: { name: "Globo Esporte" },
      },
      {
        title: "Grupos e tabela da Copa do Mundo 2026",
        description: "Confira todos os grupos, datas e horários dos jogos da Copa do Mundo FIFA 2026.",
        url: "https://ge.globo.com/futebol/copa-do-mundo/",
        image: null,
        publishedAt: "2026-06-17T16:00:00Z",
        source: { name: "Globo Esporte" },
      },
    ]);
  }

  function formatarData(dataStr) {
    const data = new Date(dataStr);
    return data.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
  }

  return (
    <section className={styles.secao}>
      <div className={styles.titulo}>
        <span>📰</span>
        <h2>Últimas da Copa</h2>
      </div>

      {carregando ? (
        <div className={styles.loading}>
          <div className={styles.spinner} />
          <span>Buscando notícias...</span>
        </div>
      ) : (
        <div className={styles.grid}>
          {noticias.map((noticia, i) => (
            <a
              key={i}
              href={noticia.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
            >
              {noticia.image && (
                <div className={styles.imgWrap}>
                  <img src={noticia.image} alt={noticia.title} loading="lazy" />
                </div>
              )}
              <div className={styles.cardInfo}>
                <div className={styles.meta}>
                  <span className={styles.fonte}>{noticia.source?.name}</span>
                  <span className={styles.data}>{formatarData(noticia.publishedAt)}</span>
                </div>
                <h3 className={styles.cardTitulo}>{noticia.title}</h3>
                {noticia.description && (
                  <p className={styles.desc}>{noticia.description}</p>
                )}
              </div>
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
