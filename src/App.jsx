import { useState } from "react";
import Header from "./components/Header";
import PaginaSelecao from "./components/PaginaSelecao";
import Noticias from "./components/Noticias";
import { useAlbum } from "./hooks/useAlbum";
import { SELECOES } from "./data/players";
import styles from "./App.module.css";

export default function App() {
  const { coladas, toggleFigurinha, resetarAlbum, totalColadas, progresso } = useAlbum();
  const [filtro, setFiltro] = useState("todas");
  const [abaAtiva, setAbaAtiva] = useState("album");

  const selecoesFiltradas =
    filtro === "todas"
      ? SELECOES
      : SELECOES.filter((s) => s.grupo === filtro);

  const grupos = [...new Set(SELECOES.map((s) => s.grupo))].sort();

  return (
    <div className={styles.app}>
      <Header
        totalColadas={totalColadas}
        progresso={progresso}
        onResetar={resetarAlbum}
      />

      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <button
            className={`${styles.aba} ${abaAtiva === "album" ? styles.abaAtiva : ""}`}
            onClick={() => setAbaAtiva("album")}
          >
            ⚽ Álbum
          </button>
          <button
            className={`${styles.aba} ${abaAtiva === "noticias" ? styles.abaAtiva : ""}`}
            onClick={() => setAbaAtiva("noticias")}
          >
            📰 Notícias
          </button>
        </div>
      </nav>

      {abaAtiva === "album" && (
        <main className={styles.main}>
          <div className={styles.filtros}>
            <button
              className={`${styles.filtroBtn} ${filtro === "todas" ? styles.filtroAtivo : ""}`}
              onClick={() => setFiltro("todas")}
            >
              Todas
            </button>
            {grupos.map((g) => (
              <button
                key={g}
                className={`${styles.filtroBtn} ${filtro === g ? styles.filtroAtivo : ""}`}
                onClick={() => setFiltro(g)}
              >
                Grupo {g}
              </button>
            ))}
          </div>

          <p className={styles.instrucao}>
            👆 Clique em uma figurinha para colá-la no álbum — clique novamente para remover
          </p>

          <div className={styles.grade}>
            {selecoesFiltradas.map((selecao) => (
              <PaginaSelecao
                key={selecao.id}
                selecao={selecao}
                coladas={coladas}
                onToggle={toggleFigurinha}
              />
            ))}
          </div>
        </main>
      )}

      {abaAtiva === "noticias" && <Noticias />}

      <footer className={styles.footer}>
        <p>✦ Álbum da Copa 2026 • Feito com React + Vite ✦</p>
      </footer>
    </div>
  );
}
