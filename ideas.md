# Ideas de Diseño — Yani Pro Services & Travel

## Requisitos del cliente
- Fondo crema (#F8F6F1), títulos azul marino (#001A5E), fuente Playfair Display
- Cuerpo Source Sans 3, dorado ámbar (#F1BB4C) solo como acento en botones
- Estética limpia, con aire, profesional pero cercana
- Tono cálido, de tú a tú

---

<response>
<text>
## Idea 1: "Papel y Tinta" — Estética Editorial Clásica

**Design Movement:** Editorial Print Design / Old-World Stationery
**Core Principles:**
1. Jerarquía tipográfica dramática con tamaños contrastantes
2. Espacios generosos que evocan la calma de un documento bien elaborado
3. Líneas finas decorativas y separadores tipográficos como ornamentos
4. Asimetría controlada en la disposición de bloques de texto

**Color Philosophy:** El crema (#F8F6F1) actúa como papel envejecido de calidad, el azul marino (#001A5E) es la tinta de una pluma estilográfica, y el dorado ámbar (#F1BB4C) son los sellos y lacres que autentican.

**Layout Paradigm:** Disposición editorial con columnas asimétricas, texto alineado a la izquierda con amplios márgenes derechos para respirar. Secciones divididas por líneas finas horizontales doradas.

**Signature Elements:**
- Líneas decorativas finas doradas como separadores entre secciones
- Letras capitulares en Playfair Display al inicio de párrafos clave
- Bordes sutiles tipo "certificado" en las tarjetas de servicio

**Interaction Philosophy:** Transiciones suaves y elegantes, como pasar páginas. Hover states que revelan información adicional con fade-in delicado.

**Animation:** Entrada de elementos con fade-in desde abajo (translateY 20px → 0) a 400ms con ease-out suave. Líneas decorativas que se "dibujan" de izquierda a derecha al entrar en viewport.

**Typography System:** Playfair Display Bold para títulos (48-64px), Playfair Display Regular para subtítulos (28-36px), Source Sans 3 Regular para cuerpo (18px, line-height 1.7), Source Sans 3 SemiBold para labels y botones.
</text>
<probability>0.07</probability>
</response>

<response>
<text>
## Idea 2: "Brisa Mediterránea" — Calidez Orgánica Moderna

**Design Movement:** Organic Modernism / Mediterranean Warmth
**Core Principles:**
1. Formas suaves y redondeadas que transmiten acogida
2. Capas de profundidad con sombras difusas y sutiles
3. Espacios amplios que evocan claridad y transparencia
4. Elementos visuales que sugieren movimiento y progreso

**Color Philosophy:** El crema es la arena cálida de una playa mediterránea, el azul marino es el mar profundo que conecta continentes (metáfora de migración), el dorado ámbar es la luz del atardecer que promete un nuevo día.

**Layout Paradigm:** Secciones de ancho completo con contenido centrado pero con offset visual. Tarjetas flotantes con sombras suaves. Hero sections con formas orgánicas de fondo (blobs suaves en tonos crema más claros).

**Signature Elements:**
- Formas blob orgánicas como fondos decorativos en tonos crema variados
- Iconografía personalizada con líneas redondeadas y suaves
- Gradientes sutiles de crema a blanco en transiciones de sección

**Interaction Philosophy:** Micro-interacciones que dan feedback inmediato. Botones que "respiran" con un scale sutil. Cards que se elevan al hover.

**Animation:** Elementos que flotan suavemente (translateY oscilante 3px), entrada con scale(0.96) → scale(1) + opacity. Stagger de 60ms entre cards al entrar en viewport.

**Typography System:** Playfair Display Bold para títulos principales (42-56px), Source Sans 3 SemiBold para subtítulos (24-32px), Source Sans 3 Regular para cuerpo (17px, line-height 1.65), tracking ligeramente amplio en títulos.
</text>
<probability>0.08</probability>
</response>

<response>
<text>
## Idea 3: "Puente Dorado" — Arquitectura de Confianza

**Design Movement:** Neo-Classical Digital / Trust Architecture
**Core Principles:**
1. Estructura vertical clara con columnas visuales de contenido
2. Contraste deliberado entre elementos pesados (títulos) y ligeros (cuerpo)
3. Uso del espacio negativo como elemento de lujo y seriedad
4. Progresión visual que guía al usuario como un camino claro

**Color Philosophy:** El crema es el mármol pulido de una institución confiable, el azul marino es la autoridad serena y accesible, el dorado ámbar es el puente metafórico — la conexión entre donde estás y donde quieres llegar.

**Layout Paradigm:** Grid asimétrico con una columna principal (60%) y una columna de apoyo (40%) que alterna lados. Secciones con padding vertical generoso (120px+). Hero con split layout — texto a un lado, imagen/visual al otro.

**Signature Elements:**
- Línea dorada vertical que actúa como "hilo conductor" entre secciones
- Números grandes decorativos (estilo step-counter) para procesos
- Badges/sellos sutiles que refuerzan credibilidad

**Interaction Philosophy:** Movimientos precisos y confiables. Nada excesivo. Transiciones que comunican solidez — sin bounces ni efectos juguetones.

**Animation:** Fade-in con translateX desde el lado correspondiente (izquierda o derecha según la columna), duración 350ms, ease-out: cubic-bezier(0.23, 1, 0.32, 1). Línea dorada que crece en height al scroll.

**Typography System:** Playfair Display Bold para H1 (52-68px con letter-spacing -0.02em), Playfair Display Medium para H2 (36-44px), Source Sans 3 Regular para párrafos (18px, line-height 1.75), Source Sans 3 Bold para CTAs y labels (16px, uppercase, letter-spacing 0.05em).
</text>
<probability>0.06</probability>
</response>

---

## Decisión: Idea 3 — "Puente Dorado"

Selecciono la Idea 3 porque su arquitectura de confianza es la más adecuada para un servicio de inmigración donde la credibilidad, la claridad del proceso y la sensación de acompañamiento son fundamentales. El layout asimétrico con split sections evita la monotonía, los números de pasos comunican proceso claro, y la metáfora del "puente" conecta emocionalmente con la experiencia migratoria.
