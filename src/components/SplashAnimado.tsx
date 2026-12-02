import { useEffect, useState } from 'react';
import { Animated, Easing, Platform, StyleSheet, Text, useWindowDimensions } from 'react-native';
import Svg, { Line } from 'react-native-svg';
import { Fredoka_600SemiBold, Fredoka_700Bold, useFonts } from '@expo-google-fonts/fredoka';
import { CabecaLobo, Controle, PROPORCAO } from './LoboSvg';
import { colors } from '../styles/colors';

// Abertura (~4 s), igual ao vídeo aprovado abertura-arena-itinerante-FINAL.mp4:
// logo com o lobinho -> corte para tela amarela, ele espia, leva um controle na cabeça e pega com a boca -> logo de novo -> app.

const DURACAO = 4100;
const nativeDriver = Platform.OS !== 'web';
const bz = Easing.bezier;
const SOBE = bz(0.2, 0.8, 0.3, 1); // sai rápido e assenta
const MEIO = Easing.inOut(Easing.ease);

type Quadro = [ms: number, valor: number, easing?: (t: number) => number];

/** Linha do tempo estilo keyframes: cada trecho usa a easing do quadro onde começa. */
function curva(t: Animated.Value, quadros: Quadro[]) {
  const input: number[] = [];
  const output: number[] = [];
  quadros.forEach(([ms, v, ease], i) => {
    const prox = quadros[i + 1];
    if (!prox) {
      input.push(ms);
      output.push(v);
      return;
    }
    const e = ease ?? Easing.linear;
    const passos = prox[0] - ms <= 2 ? 1 : 8; // troca instantânea não precisa de amostras
    for (let k = 0; k < passos; k++) {
      input.push(ms + (k / passos) * (prox[0] - ms));
      output.push(v + e(k / passos) * (prox[1] - v));
    }
  });
  return t.interpolate({ inputRange: input, outputRange: output, extrapolate: 'clamp' });
}

/** Liga/desliga instantâneo: começa em `inicio` e alterna em cada instante da lista. */
function troca(t: Animated.Value, inicio: 0 | 1, instantes: number[]) {
  let v: number = inicio;
  const q: Quadro[] = [[0, v]];
  for (const ms of instantes) {
    q.push([ms - 1, v]);
    v = 1 - v;
    q.push([ms, v]);
  }
  return curva(t, q);
}

export function SplashAnimado({ onFim }: { onFim: () => void }) {
  const { width } = useWindowDimensions();
  const [fontesOk] = useFonts({ Fredoka_600SemiBold, Fredoka_700Bold });
  const [t] = useState(() => new Animated.Value(0));
  const [a] = useState(() => criarAnimacoes(t));

  useEffect(() => {
    if (!fontesOk) return;
    const anim = Animated.timing(t, { toValue: DURACAO, duration: DURACAO, easing: Easing.linear, useNativeDriver: nativeDriver });
    anim.start(({ finished }) => finished && onFim());
    return () => anim.stop();
    // roda uma vez, quando a fonte carregar
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fontesOk]);

  const larguraB = Math.min(290, width * 0.78);
  const hB = larguraB * PROPORCAO;
  const uB = larguraB / 386;
  // o controle cai até o topo da cabeça (64% da altura da cabeça acima da borda quando ele espia)
  const baseQueda = hB * 0.64;
  const larguraControle = 84 * (larguraB / 290);

  return (
    <Animated.View style={[styles.tela, { opacity: a.saida }]} accessibilityLabel="Arena Itinerante, BestMaraGames">
      {/* Cena A: logo */}
      <Animated.View style={[styles.cena, styles.cenaA, { opacity: a.cenaA }]}>
        <Animated.View
          style={{ transformOrigin: '50% 80%', transform: [{ translateY: a.logoY }, { scaleX: a.logoSX }, { scaleY: a.logoSY }] }}
        >
          <CabecaLobo
            largura={132}
            a={{ irisX: a.irisA, piscada: a.piscaA, bocaFechada: a.bocaFechadaA, bocaControle: a.bocaControleA }}
          />
        </Animated.View>
        {fontesOk && (
          <Animated.Text style={[styles.nome, { opacity: a.nome, transform: [{ translateY: a.nomeY }] }]}>
            ARENA <Text style={styles.amarelo}>ITINERANTE</Text>
          </Animated.Text>
        )}
        {fontesOk && <Animated.Text style={[styles.credito, { opacity: a.credito }]}>BESTMARAGAMES</Animated.Text>}
      </Animated.View>

      {/* Cena B: tela amarela */}
      <Animated.View style={[styles.cena, styles.cenaB, { opacity: a.cenaB }]}>
        <Animated.View
          style={[
            styles.espia,
            { marginLeft: -larguraB / 2, transform: [{ translateY: Animated.multiply(a.espia, hB) }] },
          ]}
        >
          <Animated.View
            style={{
              transformOrigin: '50% 100%',
              transform: [{ translateY: Animated.multiply(a.cabecaBY, uB) }, { scaleX: a.cabecaBSX }, { scaleY: a.cabecaBSY }],
            }}
          >
            <CabecaLobo
              largura={larguraB}
              a={{
                irisY: a.irisBY,
                olhos: a.olhosB,
                apertados: a.apertadosB,
                felizes: a.felizesB,
                bocaFechada: a.bocaFechadaB,
                bocaSorriso: a.bocaSorrisoB,
                bocaControle: a.bocaControleB,
              }}
            />
          </Animated.View>
        </Animated.View>

        <Animated.View style={[styles.impacto, { bottom: baseQueda, opacity: a.impacto, transform: [{ scale: a.impactoEscala }] }]}>
          <Svg width={100} height={60} viewBox="-50 -60 100 60">
            {[-60, -22, 22, 60].map((g) => {
              const r = (g * Math.PI) / 180;
              const d = Math.abs(g) > 40 ? 34 : 42;
              return (
                <Line key={g} x1={Math.sin(r) * d} y1={-Math.cos(r) * d} x2={Math.sin(r) * (d + 20)} y2={-Math.cos(r) * (d + 20)}
                  stroke="#4b2180" strokeWidth={6} strokeLinecap="round" />
              );
            })}
          </Svg>
        </Animated.View>

        <Animated.View
          style={[
            styles.queda,
            {
              bottom: baseQueda,
              marginLeft: -larguraControle / 2,
              opacity: a.queda,
              transform: [{ translateY: Animated.multiply(a.quedaY, larguraB / 290) }, { rotate: a.quedaGiro }],
            },
          ]}
        >
          <Controle style={{ width: larguraControle, height: larguraControle * (84 / 132) }} />
        </Animated.View>
      </Animated.View>
    </Animated.View>
  );
}

function criarAnimacoes(t: Animated.Value) {
  const c = (q: Quadro[]) => curva(t, q);
  return {
    saida: c([[3800, 1, bz(0.4, 0, 1, 1)], [4100, 0]]),
    cenaA: troca(t, 1, [1450, 3300]),
    cenaB: troca(t, 0, [1450, 3300]),

    // A: entra com elástico (passa do ponto, achata, assenta) e dá um pulinho na volta
    logoSX: c([[80, 0, SOBE], [344, 1.1, MEIO], [454, 0.97, MEIO], [560, 1], [3300, 1, Easing.out(Easing.ease)], [3364, 1.06, SOBE], [3476, 0.97, bz(0.5, 0, 0.8, 0.5)], [3620, 1]]),
    logoSY: c([[80, 0, SOBE], [344, 0.92, MEIO], [454, 1.04, MEIO], [560, 1], [3300, 1, Easing.out(Easing.ease)], [3364, 0.94, SOBE], [3476, 1.04, bz(0.5, 0, 0.8, 0.5)], [3620, 1]]),
    logoY: c([[3300, 0, Easing.out(Easing.ease)], [3364, 0, SOBE], [3476, -12, bz(0.5, 0, 0.8, 0.5)], [3620, 0]]),
    nome: c([[220, 0, bz(0.2, 0.8, 0.2, 1)], [600, 1]]),
    nomeY: c([[220, 12, bz(0.2, 0.8, 0.2, 1)], [600, 0]]),
    credito: c([[420, 0, Easing.out(Easing.ease)], [770, 1]]),
    irisA: c([[620, 0, MEIO], [752, -10], [872, -10, MEIO], [992, 10], [1112, 10, MEIO], [1220, 0]]),
    piscaA: c([[1250, 1, MEIO], [1320, 0.08, MEIO], [1390, 1]]),
    bocaFechadaA: troca(t, 1, [3300]),
    bocaControleA: troca(t, 0, [3300]),

    // B: espia, olha para cima, pancada, sobe e pega o controle com a boca (fração da altura da cabeça)
    espia: c([[1470, 1, SOBE], [1722, 0.2, MEIO], [1830, 0.24], [2470, 0.24, SOBE], [2680, -0.14, MEIO], [2770, -0.1]]),
    irisBY: c([[1840, 0, bz(0.3, 0, 0.3, 1)], [2200, -14], [2201, 0]]),
    olhosB: troca(t, 1, [2200, 2560, 2780]),
    apertadosB: troca(t, 0, [2200, 2560]),
    felizesB: troca(t, 0, [2780]),
    bocaFechadaB: troca(t, 1, [2500]),
    bocaSorrisoB: troca(t, 0, [2500, 2780]),
    bocaControleB: troca(t, 0, [2780]),
    cabecaBSX: c([[2200, 1, SOBE], [2290, 1.08, MEIO], [2416, 0.96, MEIO], [2560, 1], [2780, 1, Easing.out(Easing.ease)], [2913, 1.04, SOBE], [3046, 0.98, Easing.in(Easing.ease)], [3160, 1]]),
    cabecaBSY: c([[2200, 1, SOBE], [2290, 0.86, MEIO], [2416, 1.05, MEIO], [2560, 1], [2780, 1, Easing.out(Easing.ease)], [2913, 0.95, SOBE], [3046, 1.03, Easing.in(Easing.ease)], [3160, 1]]),
    cabecaBY: c([[2200, 0, SOBE], [2290, 10, MEIO], [2416, 0], [2780, 0, Easing.out(Easing.ease)], [2913, 0, SOBE], [3046, -10, Easing.in(Easing.ease)], [3160, 0]]),

    // controle: cai acelerando, bate, quica girando e desce até a boca (px para cabeça de 290)
    quedaY: c([[1950, -900, bz(0.55, 0, 1, 0.45)], [2199, 0, bz(0.1, 0.6, 0.3, 1)], [2356, -230, bz(0.6, 0, 0.9, 0.5)], [2530, 119]]),
    quedaGiro: curva(t, [[2200, 0, Easing.out(Easing.ease)], [2780, -360]]).interpolate({ inputRange: [-360, 0], outputRange: ['-360deg', '0deg'] }),
    queda: troca(t, 1, [2780]),
    impacto: c([[2199, 0], [2200, 1, Easing.out(Easing.ease)], [2520, 0]]),
    impactoEscala: c([[2200, 0.6, Easing.out(Easing.ease)], [2520, 1.35]]),
  };
}

const styles = StyleSheet.create({
  tela: { ...StyleSheet.absoluteFill, zIndex: 10, backgroundColor: colors.background },
  cena: { ...StyleSheet.absoluteFill },
  cenaA: { backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center', gap: 18 },
  cenaB: { backgroundColor: colors.primary, overflow: 'hidden' },
  nome: { fontFamily: 'Fredoka_700Bold', fontSize: 29, letterSpacing: 0.5, color: colors.text },
  amarelo: { color: colors.primary },
  credito: {
    position: 'absolute', bottom: '6%', fontFamily: 'Fredoka_600SemiBold', fontSize: 13, letterSpacing: 3.5, color: colors.text,
  },
  espia: { position: 'absolute', left: '50%', bottom: 0 },
  impacto: { position: 'absolute', left: '50%', marginLeft: -50 },
  queda: { position: 'absolute', left: '50%' },
});
