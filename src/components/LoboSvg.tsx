import { Animated, StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';

// Cabeça do lobinho da BestMaraGames em camadas (arte lisa, sem contorno).
// Todas as camadas usam o mesmo viewBox e ficam empilhadas, então cada uma pode ser animada sozinha.
const VB_X = 0, VB_Y = 6, VB_W = 386, VB_H = 304;
export const PROPORCAO = VB_H / VB_W;
const OLHO_Y = 180; // centro dos olhos, usado como eixo da piscada

const C = {
  roxo: '#8a4fe0', roxoEsc: '#6c36c2', roxoClaro: '#b892f0', brilho: '#a274ee',
  vermelho: '#ff3b4e', vermelhoEsc: '#c8203a', branco: '#ffffff', pupila: '#1f1030',
  sobrancelha: '#4b2180', bochecha: '#ff7a96', boca: '#7a1430', lingua: '#ff8fa0',
};

function Camada({ children }: { children: React.ReactNode }) {
  return (
    <Svg style={StyleSheet.absoluteFill} viewBox={`${VB_X} ${VB_Y} ${VB_W} ${VB_H}`}>
      {children}
    </Svg>
  );
}

export function ControleSvg({ cor = C.vermelho, detalhe = C.vermelhoEsc }) {
  return (
    <G>
      <Path
        d="M-60,-16 C-60,-38 -36,-38 -22,-28 L22,-28 C36,-38 60,-38 60,-16 C64,14 58,36 40,36 C28,36 24,22 15,16 L-15,16 C-24,22 -28,36 -40,36 C-58,36 -64,14 -60,-16 Z"
        fill={cor}
      />
      <Path d="M-42,-17 h8 v-8 h8 v8 h8 v8 h-8 v8 h-8 v-8 h-8 Z" fill={detalhe} />
      <G fill={detalhe}>
        <Circle cx={34} cy={-21} r={5} />
        <Circle cx={44} cy={-11} r={5} />
        <Circle cx={34} cy={-1} r={5} />
        <Circle cx={24} cy={-11} r={5} />
        <Circle cx={-14} cy={7} r={9} />
        <Circle cx={14} cy={7} r={9} />
      </G>
    </G>
  );
}

/** Controle sozinho (para o que cai na cabeça). */
export function Controle({ style }: { style?: object }) {
  return (
    <Svg style={style} viewBox="-66 -42 132 84">
      <ControleSvg />
    </Svg>
  );
}

const Base = () => (
  <Camada>
    {/* orelhas */}
    <Path d="M72,150 L54,6 L180,76 Z" fill={C.roxo} stroke={C.roxo} strokeWidth={16} strokeLinejoin="round" />
    <Path d="M90,118 L78,42 L146,82 Z" fill={C.vermelho} stroke={C.vermelho} strokeWidth={10} strokeLinejoin="round" />
    <Path d="M314,150 L332,6 L206,76 Z" fill={C.roxo} stroke={C.roxo} strokeWidth={16} strokeLinejoin="round" />
    <Path d="M296,118 L308,42 L240,82 Z" fill={C.vermelho} stroke={C.vermelho} strokeWidth={10} strokeLinejoin="round" />
    {/* topete */}
    <Path d="M150,56 L166,4 L192,34 L214,0 L226,36 L250,18 L240,60 Z" fill={C.roxo} stroke={C.roxo} strokeWidth={12} strokeLinejoin="round" />
    {/* bochechas de pelo + cabeça */}
    <Path d="M70,176 L12,196 L50,214 L14,238 L74,252 Z" fill={C.roxo} stroke={C.roxo} strokeWidth={14} strokeLinejoin="round" />
    <Path d="M316,176 L374,196 L336,214 L372,238 L312,252 Z" fill={C.roxo} stroke={C.roxo} strokeWidth={14} strokeLinejoin="round" />
    <Path d="M58,160 C58,78 118,42 193,42 C268,42 328,78 328,160 L328,206 C328,272 270,304 193,304 C116,304 58,272 58,206 Z" fill={C.roxo} />
    <Path d="M112,84 C142,62 178,56 214,58" stroke={C.brilho} strokeWidth={14} strokeLinecap="round" fill="none" />
    <Ellipse cx={193} cy={246} rx={80} ry={52} fill={C.roxoClaro} />
    {/* sobrancelhas, bochechas, nariz */}
    <Rect x={98} y={116} width={56} height={12} rx={6} fill={C.sobrancelha} transform="rotate(10 126 122)" />
    <Rect x={232} y={116} width={56} height={12} rx={6} fill={C.sobrancelha} transform="rotate(-10 260 122)" />
    <Ellipse cx={96} cy={236} rx={18} ry={11} fill={C.bochecha} opacity={0.7} />
    <Ellipse cx={290} cy={236} rx={18} ry={11} fill={C.bochecha} opacity={0.7} />
    <Path d="M176,220 Q193,210 210,220 Q202,236 193,237 Q184,236 176,220 Z" fill={C.pupila} />
  </Camada>
);

const Brancos = () => (
  <Camada>
    <Ellipse cx={128} cy={OLHO_Y} rx={40} ry={45} fill={C.branco} />
    <Ellipse cx={258} cy={OLHO_Y} rx={40} ry={45} fill={C.branco} />
  </Camada>
);

const Iris = () => (
  <Camada>
    <Ellipse cx={135} cy={186} rx={19} ry={23} fill={C.pupila} />
    <Circle cx={141} cy={177} r={6.5} fill={C.branco} />
    <Circle cx={130} cy={196} r={3} fill={C.branco} />
    <Ellipse cx={251} cy={186} rx={19} ry={23} fill={C.pupila} />
    <Circle cx={257} cy={177} r={6.5} fill={C.branco} />
    <Circle cx={246} cy={196} r={3} fill={C.branco} />
  </Camada>
);

const Felizes = () => (
  <Camada>
    <G stroke={C.pupila} strokeWidth={13} strokeLinecap="round" fill="none">
      <Path d="M100,190 Q128,156 156,190" />
      <Path d="M230,190 Q258,156 286,190" />
    </G>
  </Camada>
);

const Apertados = () => (
  <Camada>
    <G stroke={C.pupila} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" fill="none">
      <Path d="M102,158 L152,182 L102,206" />
      <Path d="M284,158 L234,182 L284,206" />
    </G>
  </Camada>
);

const BocaFechada = () => (
  <Camada>
    <Path d="M172,256 Q193,272 214,256" stroke={C.pupila} strokeWidth={7} strokeLinecap="round" fill="none" />
  </Camada>
);

const BocaSorriso = () => (
  <Camada>
    <Path d="M162,250 Q193,258 224,250 Q222,292 193,294 Q164,292 162,250 Z" fill={C.boca} />
    <Path d="M172,282 Q193,268 214,282 Q205,294 193,294 Q181,294 172,282 Z" fill={C.lingua} />
    <Path d="M200,252 L206,264 L212,251 Z" fill={C.branco} />
  </Camada>
);

const BocaControle = () => (
  <Camada>
    <Path d="M158,250 Q193,258 228,250 Q226,286 193,290 Q160,286 158,250 Z" fill={C.boca} />
    <G transform="translate(193 268) scale(0.9)">
      <ControleSvg />
    </G>
    <Path d="M170,246 L177,262 L184,246 Z M202,246 L209,262 L216,246 Z" fill={C.branco} />
  </Camada>
);

type Valor = Animated.AnimatedInterpolation<number> | number;

export type AnimacaoCabeca = {
  irisX?: Valor; irisY?: Valor; piscada?: Valor;
  olhos?: Valor; felizes?: Valor; apertados?: Valor;
  bocaFechada?: Valor; bocaSorriso?: Valor; bocaControle?: Valor;
};

/** Cabeça montada. Deslocamentos dos olhos (irisX/irisY) em unidades do desenho (386 de largura). */
export function CabecaLobo({ largura, a = {} }: { largura: number; a?: AnimacaoCabeca }) {
  const u = largura / VB_W;
  const px = (v: Valor | undefined) => (v === undefined ? 0 : typeof v === 'number' ? v * u : Animated.multiply(v, u));
  const camada = (opacity: Valor | undefined, filho: React.ReactNode) => (
    <Animated.View style={[StyleSheet.absoluteFill, { opacity: opacity ?? 1 }]}>{filho}</Animated.View>
  );
  return (
    <View style={{ width: largura, height: largura * PROPORCAO }}>
      <Base />
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          {
            opacity: a.olhos ?? 1,
            transformOrigin: `50% ${((OLHO_Y - VB_Y) / VB_H) * 100}%`,
            transform: [{ scaleY: a.piscada ?? 1 }],
          },
        ]}
      >
        <Brancos />
        <Animated.View style={[StyleSheet.absoluteFill, { transform: [{ translateX: px(a.irisX) }, { translateY: px(a.irisY) }] }]}>
          <Iris />
        </Animated.View>
      </Animated.View>
      {camada(a.felizes ?? 0, <Felizes />)}
      {camada(a.apertados ?? 0, <Apertados />)}
      {camada(a.bocaFechada ?? 1, <BocaFechada />)}
      {camada(a.bocaSorriso ?? 0, <BocaSorriso />)}
      {camada(a.bocaControle ?? 0, <BocaControle />)}
    </View>
  );
}
