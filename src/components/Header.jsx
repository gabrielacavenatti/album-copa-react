import styles from "./Header.module.css";
import { TOTAL_JOGADORES } from "../data/players";

// Componente do cabeçalho com progresso geral do álbum
export default function Header({ totalColadas, progresso, onResetar }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.logo}>
          <span className={styles.trofeu}>🏆</span>
          <div>
            <h1 className={styles.titulo}>ÁLBUM DA COPA</h1>
            <span className={styles.ano}>FIFA WORLD CUP 2026™</span>
          </div>
        </div>

        <div className={styles.progresso}>
          <div className={styles.stats}>
            <span className={styles.numero}>{totalColadas}</span>
            <span className={styles.separador}>/</span>
            <span className={styles.total}>{TOTAL_JOGADORES}</span>
            <span className={styles.label}>figurinhas</span>
          </div>

          <div className={styles.barraContainer}>
            <div
              className={styles.barra}
              style={{ width: `${progresso}%` }}
            />
            <span className={styles.porcentagem}>{progresso}%</span>
          </div>
        </div>

        <button onClick={onResetar} className={styles.resetBtn} title="Resetar álbum">
          ↺ Resetar
        </button>
      </div>
    </header>
  );
}
