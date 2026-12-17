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
1. Act 1 hero: `scrub` (clip Ken Burns sobre macro 24) + `kinetic` + cue lead. span 2.6, dwell 0.45.
2. Act 2 ingeniería: `pin` con capas `parallax` (15 + 5) + `reveal`. span 2.2.
3. Act 3 materiales: `pan` rail de tres macros (18, 16, 13) + `reveal`. span 2.0.
4. Act 4 precisión: `pin` con `count` (28.800 alt/h, 72 h, ±2 s/día) sobre parallax 26. span 1.8.
5. Act 5 transformación: `scrub` (clip xfade 11 → 20 → 25) + dwell 0.5. span 2.4.
6. Act 6 cierre: `pin` + `spotlight` + `magnet` sobre 3. span 1.6.
Total ≈ 12.6 vh, seis acts. Familiares: scrub, pin, pan, count, pin. Ninguna repetida en acts consecutivos.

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
con ffmpeg (zoompan y xfade sobre los mismos stills), mp4 + variante móvil.
Ningún logo de marca real visible en los frames elegidos (verificado en hoja de contactos).

## Fingerprint (registro vacío al inicio; dimensiones a registrar)
grammar=filmic-one-shot; nav=barra-mínima-wordmark-cta; hero=scrub-fullbleed-kinetic-lead;
acts=scrub-pin-pan-pin-scrub-pin; close=pin-spotlight-magnet; signature=segundero-hora-real;
length=12.6vh/6 acts (fuera de la banda 13.6-13.8).