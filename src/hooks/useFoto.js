import { useState, useEffect } from "react";

// Cache global pra não buscar a mesma foto duas vezes
const cache = {};

// Busca a foto do jogador pela API gratuita do TheSportsDB
export function useFoto(nomeJogador) {
  const [foto, setFoto] = useState(cache[nomeJogador] || null);
  const [carregando, setCarregando] = useState(!cache[nomeJogador]);

  useEffect(() => {
    if (cache[nomeJogador]) {
      setFoto(cache[nomeJogador]);
      setCarregando(false);
      return;
    }

    setCarregando(true);

    // Remove acentos para a busca funcionar melhor
    const nomeLimpo = nomeJogador
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .split(" ")[0]; // usa só o primeiro nome pra achar mais fácil

    fetch(`https://www.thesportsdb.com/api/v1/json/3/searchplayers.php?p=${encodeURIComponent(nomeLimpo)}`)
      .then((r) => r.json())
      .then((data) => {
        const jogadores = data?.player;
        if (jogadores && jogadores.length > 0) {
          // Pega o thumb do primeiro resultado
          const url = jogadores[0].strThumb || jogadores[0].strCutout || null;
          cache[nomeJogador] = url;
          setFoto(url);
        } else {
          cache[nomeJogador] = null;
        }
      })
      .catch(() => {
        cache[nomeJogador] = null;
      })
      .finally(() => setCarregando(false));
  }, [nomeJogador]);

  return { foto, carregando };
}
