import Figurinha from "./Figurinha";
import styles from "./PaginaSelecao.module.css";

export default function PaginaSelecao({ selecao, coladas, onToggle }) {
  const coladasNaSelecao = selecao.jogadores.filter((j) => coladas[j.id]).length;
  const total = selecao.jogadores.length;
  const completa = coladasNaSelecao === total;

  return (
    <section className={`${styles.pagina} ${completa ? styles.completa : ""}`}>
      <div className={styles.cabecalho} style={{ borderColor: selecao.cor }}>
        <div className={styles.esquerda}>
          <img
            src={`https://flagcdn.com/w40/${selecao.flagCode}.png`}
            alt={selecao.nome}
            style={{ width: 36, borderRadius: 3, boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }}
          />
          <div>
            <h2 className={styles.nomeSelecao}>{selecao.nome}</h2>
            <span className={styles.grupo}>Grupo {selecao.grupo}</span>
          </div>
        </div>

        <div className={styles.contagem}>
          {completa && <span className={styles.completaBadge}>✦ COMPLETO</span>}
          <span className={styles.nums}>
            <strong style={{ color: selecao.cor }}>{coladasNaSelecao}</strong>
            /{total}
          </span>
        </div>
      </div>

      <div className={styles.grade}>
        {selecao.jogadores.map((jogador) => (
          <Figurinha
            key={jogador.id}
            jogador={jogador}
            colada={!!coladas[jogador.id]}
            onToggle={onToggle}
          />
        ))}
      </div>
    </section>
  );
}
