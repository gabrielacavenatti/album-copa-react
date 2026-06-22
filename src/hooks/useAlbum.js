import { useState, useEffect } from "react";
import { TOTAL_JOGADORES } from "../data/players";

// Hook customizado para gerenciar o álbum de figurinhas
export function useAlbum() {
  // Carrega o estado salvo do localStorage (ou começa vazio)
  const [coladas, setColadas] = useState(() => {
    try {
      const salvo = localStorage.getItem("album-copa-2026");
      return salvo ? JSON.parse(salvo) : {};
    } catch {
      return {};
    }
  });

  // Salva automaticamente sempre que o estado mudar
  useEffect(() => {
    localStorage.setItem("album-copa-2026", JSON.stringify(coladas));
  }, [coladas]);

  // Cola ou descola uma figurinha
  const toggleFigurinha = (jogadorId) => {
    setColadas((prev) => {
      const novo = { ...prev };
      if (novo[jogadorId]) {
        delete novo[jogadorId];
      } else {
        novo[jogadorId] = true;
      }
      return novo;
    });
  };

  // Reseta o álbum inteiro
  const resetarAlbum = () => {
    if (confirm("Tem certeza que quer resetar todo o álbum?")) {
      setColadas({});
    }
  };

  const totalColadas = Object.keys(coladas).length;
  const progresso = Math.round((totalColadas / TOTAL_JOGADORES) * 100);

  return { coladas, toggleFigurinha, resetarAlbum, totalColadas, progresso };
}
