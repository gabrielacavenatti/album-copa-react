import styles from "./Figurinha.module.css";
import { COR_POSICAO } from "../data/players";

export default function Figurinha({ jogador, colada, onToggle }) {
  const corPosicao = COR_POSICAO[jogador.posicao] || "#666";

  return (
    <div
      className={`${styles.figurinha} ${colada ? styles.colada : styles.vazia}`}
      onClick={() => onToggle(jogador.id)}
      title={colada ? `Remover ${jogador.nome}` : `Colar ${jogador.nome}`}
    >
      {colada && <div className={styles.shimmer} />}
      {jogador.lendario && <div className={styles.lendarioBadge}>LENDA</div>}

      <div className={styles.numero} style={{ background: corPosicao }}>
        {jogador.numero}
      </div>

      <div className={styles.fotoArea}>
        {colada ? (
          jogador.lendario ? (
            <div className={styles.lendarioIcon}>⭐</div>
          ) : (
            <div className={styles.avatarColado}>
              <span className={styles.inicial}>{jogador.nome[0]}</span>
              <div className={styles.checkIcon}>✓</div>
            </div>
          )
        ) : (
          <div className={styles.silhueta}>
            <svg viewBox="0 0 60 80" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="30" cy="18" r="12" fill="rgba(255,255,255,0.08)" />
              <path d="M8 75 C8 52 52 52 52 75" fill="rgba(255,255,255,0.08)" />
            </svg>
          </div>
        )}
      </div>

      <div className={styles.info}>
        <span className={styles.posicao} style={{ background: corPosicao }}>
          {jogador.posicao}
        </span>
        <span className={styles.nome}>{jogador.nome}</span>
      </div>
    </div>
  );
}
