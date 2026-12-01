## Accessoires isométriques de la Surface

Création du 1er décembre 2026 avec le générateur d’images intégré à ChatGPT. Les textures sont des découpes photographiques produites séparément sur fond transparent. Les versions alternatives du brancard, du sac et de la glacière ont pris leurs homologues standard comme références visuelles.

### Inventaire

| Ressource | Dimensions en pixels | Poids en octets |
|---|---:|---:|
| `v5/props/archive_box.png` | 256 × 256 | 84813 |
| `v5/props/body_bag.png` | 256 × 256 | 53363 |
| `v5/props/brazier.png` | 256 × 256 | 27641 |
| `v5/props/brazier_animated.png` | 1536 × 256 | 86538 |
| `v5/props/brazier_flame.png` | 1536 × 256 | 66491 |
| `v5/props/cooler_closed.png` | 256 × 256 | 75048 |
| `v5/props/cooler_open.png` | 256 × 256 | 84763 |
| `v5/props/cooler_pallet.png` | 256 × 256 | 100121 |
| `v5/props/dead_streetlamp.png` | 256 × 256 | 16233 |
| `v5/props/envelope.png` | 256 × 256 | 50776 |
| `v5/props/flashlight.png` | 256 × 256 | 54283 |
| `v5/props/flashlight_cone.png` | 256 × 256 | 53848 |
| `v5/props/folded_hoodie.png` | 256 × 256 | 79930 |
| `v5/props/fresh_gravestone.png` | 256 × 256 | 74730 |
| `v5/props/hay_bale.png` | 256 × 256 | 91551 |
| `v5/props/hospital_bin.png` | 256 × 256 | 60919 |
| `v5/props/hospital_vending_machine.png` | 256 × 256 | 52313 |
| `v5/props/morgue_drawer_closed.png` | 256 × 256 | 69485 |
| `v5/props/morgue_drawer_open.png` | 256 × 256 | 76568 |
| `v5/props/morgue_trolley.png` | 256 × 256 | 63536 |
| `v5/props/nex_table.png` | 256 × 256 | 87862 |
| `v5/props/open_safe.png` | 256 × 256 | 90545 |
| `v5/props/rototiller.png` | 256 × 256 | 69628 |
| `v5/props/stasis_chamber.png` | 256 × 256 | 69383 |
| `v5/props/stretcher.png` | 256 × 256 | 82568 |
| `v5/props/utility_van.png` | 256 × 256 | 75083 |
| `x1/props/body_bag.png` | 256 × 256 | 55393 |
| `x1/props/cooler_open.png` | 256 × 256 | 89281 |
| `x1/props/stretcher.png` | 256 × 256 | 87455 |

Le chariot de morgue est fourni seul. Il peut être superposé à la tenue d’entretien. La torche et son faisceau sont deux fichiers indépendants. Pour le brasero, les calques de flamme et la planche déjà assemblée contiennent chacun six cellules de 256 × 256 px, dans une seule rangée de gauche à droite. Le fût du brasero est fixe. Chaque flamme partage sa position de base avec les cinq autres.

### Prompts des éléments originaux

La requête exacte de chaque image originale se compose du texte commun ci-dessous, suivi du texte littéral ` Subject: ` puis de la description propre au fichier.

```text
Style: forensic industrial still-life sprite for LAZARUS // ASSEMBLY, northern France circa 2000. Orthographic isometric 2:1 camera, looking down 30 degrees, near side is on lower left, receding axis runs diagonally right. Single isolated real-object photographic cutout, entire item with all wheels/handles/corners visible, centered with 10% clear padding. Desaturated charcoal, cool sage, worn steel, matte surfaces, gentle raking light from above left, no outline or drawn lines. Strong distinct silhouette still legible at 128 pixels, clean continuous edges, real alpha transparency, no white/black backdrop or floor/base, no drop shadow, no people, no typography, no brands, no watermark. Square texture.
```

#### `v5/props/morgue_trolley.png`

```text
French hospital morgue transport cart, low and long flat brushed stainless steel slab with a raised lip on tubular X-braced undercarriage and four black casters, empty pull-handle, no pillow or mattress.
```

#### `v5/props/stretcher.png`

```text
Late-1990s French ambulance wheeled stretcher, narrow charcoal sage vinyl cushion divided into two segments and a little folded off-white sheet at its foot, two folding silver side rails, silver scissor undercarriage, four black casters. Unoccupied, clearly padded and distinct from a flat metal morgue trolley.
```

#### `v5/props/morgue_drawer_closed.png`

```text
A single floor-standing horizontal stainless mortuary refrigeration compartment, shallow beveled front facing bottom-left. One broad closed gasketed square access door with metal latch and tiny blank label slot, long deep brushed-steel insulated housing receding bottom-right, no other doors, no shelves or surrounding walls. Width versus height roughly 1.6:1, the unit is deeper than it is wide.
```

#### `v5/props/cooler_closed.png`

```text
One portable medical cold-chain transport chest, anonymous durable pale sage-gray plastic rectangular body, thick off-white insulated hinged lid closed, one dark carrying handle folded down and two clamp latches on the front. Subtle scuffs, no markings.
```

#### `v5/props/hospital_vending_machine.png`

```text
A single freestanding late-1990s hospital corridor snack vending machine, tall charcoal gray enamel steel cabinet on short legs, inset front display holding distinctly visible small dull brown and sage wrapped snacks in coil racks, coin slot, recessed delivery bin; no readable logos, branding or lettering; slightly worn.
```

#### `v5/props/hospital_bin.png`

```text
A small lidded pedal-operated clinical waste bin, pale sage rectangular enamel body with rounded corners, charcoal hinged lid firmly closed, single black foot pedal and one visible black liner fold, no biohazard sign or text.
```

#### `v5/props/body_bag.png`

```text
One empty, sealed dark charcoal vinyl mortuary transfer bag laid flat, diagonally along isometric axis; clearly collapsed, supple folds around the double zipper seam, four short woven carrying loops, rectangular long gently tapered silhouette, no body, no fluids. Contrast zipper against matte fabric.
```

#### `v5/props/nex_table.png`

```text
Standalone NEX laboratory workstation from a grounded 1990s French biotech department. Deep brushed-steel table on four plain legs, lower shelf and a compact olive/charcoal analog perfusion machine on top with blank gauges, neatly wound dull tubing and two closed glass reagent bottles. Entire tabletop and leg feet visible. Mechanical, non-operational, no lit display, logos or writing.
```

#### `v5/props/stasis_chamber.png`

```text
Horizontal whole-body medical stasis chamber, an old French military cryogenic capsule from 1996. Long coffin-sized hermetically closed steel capsule with a short dark smoked-glass window set flush in the lid, two chunky industrial sealing catches, narrow piping tucked into a reinforced olive-gray base, a single small dull gauge. No figure inside, no holography, feet visible, pragmatic design.
```

#### `v5/props/hay_bale.png`

```text
One small rectangular bale of weathered desaturated straw bound tightly by two dark baling twines. Distinct coarse straw stalks, irregular fraying at corners, squared compressed edges. A single object, no decorative grassy ground.
```

#### `v5/props/rototiller.png`

```text
One compact worn walk-behind garden cultivator from a Northern French smallholding, faded dark-olive steel engine cover, black gasoline engine, extended pair of upright driver handles with rubber grips, two small mud-stained wheels and a visible row of worn curved cultivator tines; no driver, no labels.
```

#### `v5/props/utility_van.png`

```text
One unmarked compact French panel van of the 1990s, boxy faded off-white body, no rear side glazing, dark gray unpainted bumpers, cloudy headlamps, fully closed doors and all wheels on level ground, front and left side visible, blank license plates, no logos.
```

#### `v5/props/brazier.png`

```text
Rust-black open-top steel oil drum repurposed as a brazier, battered ribs, a small handful of spent dark coals and faint red coals visible inside the circular rim, no flame or smoke above the top. Three small ventilation holes near base. Standalone drum vertical, front center dark charcoal, upper left rim cool sage highlight.
```

#### `v5/props/archive_box.png`

```text
A closed worn archive storage carton, sepia gray board, removable pressed-card lid, finger slot, frayed corners, battered paper label showing the single small official stamped word LAZARE clearly, plain background, no other type or symbols. This one-word mark is the required exception to no typography.
```

#### `v5/props/folded_hoodie.png`

```text
A single folded faded charcoal hooded sweatshirt, hood laid flat on top with visible curved opening, frayed cuffs tucked under, two short drawstrings, neatly stacked clothing without people, unprinted cotton, slight grey contrast along folds.
```

#### `v5/props/envelope.png`

```text
A single vintage cream kraft envelope lying flat, reverse side with triangular glued flap and a faded worn fold at the corner; completely blank, no writing, address, stamps, logos or wax seals. Whole envelope with corners visible.
```

#### `v5/props/open_safe.png`

```text
A squat old French home safe, dark green steel box atop four short feet, front heavy door swung visibly open to the right revealing a folder and one cream-colored envelope resting on the shelf, aged hinges and a plain dial. No writing, no people.
```

#### `v5/props/fresh_gravestone.png`

```text
One recent French cemetery gravestone with low rectangular charcoal granite grave cover, upright simple gently rounded slab with blank recessed name plaque, small narrow strip of fresh earth along its own footing; no flowers, names, letters or graveyard backdrop. Restrained, respectful and plain.
```

#### `v5/props/flashlight.png`

```text
One worn dark metal handheld police flashlight of the late 1990s, cylindrical knurled handle, prominent wide reflector and clear glass lens at the lower-left pointing diagonally down-left; battery-cap tail at upper-right. Lens unlit, no light beam; textured aged metal, fully in frame.
```

#### `v5/props/dead_streetlamp.png`

```text
One full-length freestanding unlit 1970s French municipal sodium street lamp, slender weatherworn olive-gray pole, narrow single curved arm and a shallow oval amber sodium lantern hanging on one end, bolted foot plate visible; no wires or street, lamp completely dark. Tall silhouette centered with room at top and bottom.
```

#### `v5/props/cooler_pallet.png`

```text
A single battered wooden EUR-style shipping pallet supporting a stack of four used ivory and dull sage medical transport coolers, closed, stacked two by two, bound with two dull cloth cargo straps. The stack and pallet form one object, entirely visible.
```

#### `v5/props/brazier_flame.png`

```text
A single game animation sprite sheet for a quiet barrel fire: exactly SIX separate flame clusters, all in a SINGLE HORIZONTAL ROW, in six equal-width cells, same overall size and same foot baseline per cell. Each cluster is a distinct hand-shaped naturalistic photographic flame flicker, no object or barrel, just flame rising from the same wide oval of coals. Six successive looping phases: three low tongues; left tip leans left; center rises; high tip twists right; flame forks; tips settle. Soft amber and muted orange, tiny charcoal red glow at foot, no white-hot glare. Natural transparent alpha including holes and soft edges, no opaque rectangle, no text, numbers or dividing lines. Wide 3:1 canvas with transparent padding between separate frames. This is an animation sheet, ignore single-object/square framing.
```

#### `v5/props/flashlight_cone.png`

```text
A single VFX beam mask for a police flashlight aimed diagonally down-left in an isometric game. Only the light itself, no torch, metal, ground plane or other object. Narrow origin around upper-right (80% x,20% y), cone fans gradually toward lower-left and fades into transparency, subtle warm ivory with very fine dust only, no circular visible lamp, no hard drawn triangular outline, luminous center and soft volumetric elliptical end.
```

### États et variantes obtenus par édition

Chaque requête a utilisé le PNG original correspondant comme image de référence.

#### `v5/props/morgue_drawer_open.png`

Référence visuelle tirée de `v5/props/morgue_drawer_closed.png`.

```text
Edit the referenced photographic LAZARUS // ASSEMBLY transparent prop sprite. Show the same compartment OPEN. Swing the front door away on its right hinges and slide the empty shallow steel body tray halfway out toward lower-left on telescoping rails. The tray's tip, castors and entire object fit comfortably within the frame. Keep the worn metal, caster layout, exact camera orientation, and light. No body or contents. Output clean transparent PNG, no floor, extra shadows, added text, brands, watermark or decorative elements.
```

#### `v5/props/cooler_open.png`

Référence visuelle tirée de `v5/props/cooler_closed.png`.

```text
Edit the referenced photographic LAZARUS // ASSEMBLY transparent prop sprite. Show the same medical cooler OPEN: lift just the existing lid on its back hinges to expose the empty, pale insulated compartment, looking down inside. Latches open, handle folded, all foot and lid corners in frame. Preserve the entire original molded green shell, its position, viewing angle, plastic wear, hinges, lighting and scale. Output clean transparent PNG, no floor, extra shadows, added text, brands, watermark or decorative elements.
```

#### `x1/props/body_bag.png`

Référence visuelle tirée de `v5/props/body_bag.png`.

```text
Edit the referenced photographic LAZARUS // ASSEMBLY transparent prop sprite. Change only the bag surface: an irregular patch of dull dark maroon dried blood across the zipper and immediately adjacent crumpled material, with a thin stain across one carrying loop. The empty sealed bag remains flat, neither body nor wounds visible. Keep the silhouette, camera, folds, crease highlights, zipper, shadowless alpha, exact placement and dimensions. Output clean transparent PNG, no floor, extra shadows, added text, brands, watermark or decorative elements.
```

#### `x1/props/stretcher.png`

Référence visuelle tirée de `v5/props/stretcher.png`.

```text
Edit the referenced photographic LAZARUS // ASSEMBLY transparent prop sprite. Change only the surfaces of the existing stretcher: an irregular dark dried-blood transfer mark visibly stains the folded cloth and one side of the mattress, with just a few smaller dark maroon drops on the rim. No body or wound. Keep the original folds, rails, light, all wheels, camera, exact size, placement and transparent canvas; this must register with the source for a toggle between game modes. Output clean transparent PNG, no floor, extra shadows, added text, brands, watermark or decorative elements.
```

#### `x1/props/cooler_open.png`

Référence visuelle tirée de `v5/props/cooler_open.png`.

```text
Edit the referenced photographic LAZARUS // ASSEMBLY transparent prop sprite. Set a few sealed frosted medical transport pouches inside the already open cooler. Their indistinct contents are an out-of-focus muted burgundy color, completely obscured by opaque translucent plastic, with condensation; no visible anatomy, isolated organs, readable labels or clinical procedures. The cooler, open lid, hinge orientation, framing, size and light must match the source in every other respect. Output clean transparent PNG, no floor, extra shadows, added text, brands, watermark or decorative elements.
```

### Préparation des fichiers

Les objets ont été recadrés sur l’alpha, centrés et réduits par filtrage Lanczos. Les planches du brasero ont été composées à partir de la photographie du bidon et des six phases indépendantes de la flamme. Le calque lumineux de la lampe conserve son alpha progressif. Les PNG finaux ont été contrôlés pour les dimensions, la transparence et la distinction des six images de chaque animation.
