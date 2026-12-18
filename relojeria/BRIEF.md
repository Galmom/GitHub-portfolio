# BRIEF · AURELE (marca ficticia de relojería)

Sitio de marca inmersivo con scroll-driven storytelling. Marca ficticia,
tono editorial y cinematográfico. Copy en español. Sin commit, push ni deploy.
Trabajo confinado a `C:\AI\Porfolio\relojeria`.

## Narrativa (arco emocional único)
Presentación → Ingeniería → Materiales → Precisión → Transformación → Cierre.

## Gramática: filmic one-shot (2.1)
Elección con carga de prueba, y por qué no las otras siete:
- chaptered editorial: el brief pide full-bleed inmersivo y media bajo el type; esa gramática lo prohíbe.
- live surface: no hay producto operable real que demostrar.
- continuous world: el brief no es un viaje por una geografía literal; worldflight exigiría legs de video generados (sin KIE key).
- typographic poster: el activo de la marca es la fotografía macro, no una frase.
- gallery/catalog: es un único protagonista, no una colección.
- split stage: no hay dos lados en tensión.
- rhythmic cutlist: el tono es lento y contemplativo, no pulsado.

## Score de dispositivos (variedad: ≥4 familias, nunca la misma dos veces seguidas, ≤2 scrub)
1. Act 1 hero: `scrub` (clip Ken Burns sobre macro 24) + `kinetic` + cue lead. span 2.2, dwell 0.45.
2. Act 2 ingeniería: `pin` con capas `parallax` (−0.8 y 0.25) + `reveal`. span 2.2.
3. Act 3 materiales: `pan` rail de tres macros (18, 16, 13) + `reveal`. span 2.0.
4. Act 4 precisión: `pin` con `parallax` 0.3 y tres specs estáticas con cue (sin `data-sc-count`: 28.800 alt/h, 72 h, ±2 s/día son `<p>` estáticos). span 1.8.
5. Act 5 transformación: `scrub` (clip xfade 11 → 20 → 25) + dwell 0.5. span 2.8 (pico).
6. Act 6 cierre: `pin` + `spotlight` + `magnet` sobre 3. span 1.6.
Total ≈ 12.6 vh, seis acts. La regla «ninguna familia repetida en acts consecutivos» se cuenta por el dispositivo primario de cada act: scrub → pin → pan → pin → scrub → pin; ninguna familiar se repite en dos acts consecutivos.

## Curva de sentimiento (una línea por acto: emoción + causa)
1. Hero (obertura): asombro-presente — macro full-bleed y segundero vivo; la marca existe en tu instante.
2. Ingeniería: reverencia — 312 piezas terminadas a mano bajo lupa; las capas parallax respiran.
3. Materiales: confianza serena — rail de tres macros: materiales que no envejecen, solo aprenden.
4. Precisión (el silencio antes del pico): rigor quieto — specs medidas, no presuntas; el scroll apenas se mueve.
5. Transformación (pico): catarsis — el xfade piezas→calibre muestra la promesa cumplida.
6. Cierre (el acto más quieto): invitación cálida — un solo CTA con magnet; la página se para con contenido.

## Pico
Frase del visitante en el pico: «De piezas. A calibre.» — Act 5 · transformación.
Pico = mayor cambio visual de la hoja de contactos (piezas en B/N que se encienden en
oro) y mayor `data-sc-span`: Act 5 (2.8 vh), con el dwell más alto del ciclo (0.5).
Silencio antes del pico: Act 4 (1.8 vh, dial oscuro quieto) precede de inmediato.
El cierre (Act 6, 1.6 vh) resuelve parado, con contenido en pantalla.
Diff del feel-check §6: el pico previsto era el Act 1 (hero, span 2.6, dwell 0.45);
en la hoja de contactos el reveal dorado del Act 5 es el mayor cambio visual y el
hero lee como obertura, así que el plan cedió: se reconoce el Act 5 como pico y se le
da el presupuesto (Act 1 2.6→2.2, Act 5 2.4→2.8; total 12.6 vh sin cambio).

## Frase para contar a alguien
«Una página de relojería donde el segundero muestra tu hora real y el scroll es un solo plano secuencia de lo macro a lo hecho a mano.»

## Línea de marca
«Self-authored, not interviewed.»

## Signature move
El reloj muestra la hora real: un segundero SVG vivo (JS real, aria-hidden) ancla la
marca al instante presente; el scroll nunca finge tiempo. Además: barra fija mínima
solo con wordmark y un CTA (patrón nav filmic).

## Identidad visual
- Canvas #0B0A08, surface #141210, ink #EDE8E0, ink-soft #A39C90,
  accent #C8A24B (champagne), accent-ink #0B0A08. Un solo accent.
- Display: Cormorant Garamond (serif justificada: trabajo genuinamente de lujo y
  editorial). Texto: Archivo. font-display: swap, preconnect.
- Motion solo en transform/opacity; reduced-motion conserva el sentido (posters,
  clips se omiten, cues visibles).

## Assets
Fotos reales de Unsplash (sin KIE key, sin spend). Clips scrub sintetizados localmente
con ffmpeg (zoompan y xfade sobre los mismos stills), mp4 + variante móvil, GOP denso
(keyint 8 desktop / 4 mobile, verificado por conteo de keyframes).
Ningún logo de marca real visible en los frames elegidos (verificado en hoja de contactos).
Audición de logos cerrada: se rechazaron portadores de logo (ROLEX, OMEGA, RADO, TITAN,
FOSSIL, DW, Louis Cardin) y se sustituyeron `prec-dial`, `mat-glass`, `tr-done`,
`mat-strap` (crop), `eng-b` y poster/clips del hero por candidatos auditados limpios
(cand-00/02/03/16/18); hoja de contactos regenerada tras la sustitución.

## Fingerprint (registro vacío al inicio; dimensiones a registrar)
grammar=filmic-one-shot; nav=barra-mínima-wordmark-cta; hero=scrub-fullbleed-kinetic-lead;
acts=scrub-pin-pan-pin-scrub-pin; close=pin-spotlight-magnet; signature=segundero-hora-real;
length=12.6vh/6 acts (fuera de la banda 13.6-13.8).