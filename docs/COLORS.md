# Colors

`src/colors/` holds the six theme colors and nothing else. They are declared
as HSL in [`consts.ts`](../src/colors/consts.ts), and the hex each one ships
as is computed from that:

| Name      | HSL                        | Hex       |
| --------- | -------------------------- | --------- |
| `primary` | `hsl(159.8, 78%, 53.7%)`   | `#2DE5A7` |
| `link`    | `hsl(321.6, 72.3%, 63.1%)` | `#E55DB4` |
| `info`    | `hsl(190.9, 75.7%, 53.1%)` | `#2DC1E2` |
| `success` | `hsl(120, 78%, 53.7%)`     | `#2DE52D` |
| `warning` | `hsl(17, 78%, 53.7%)`      | `#E5612D` |
| `danger`  | `hsl(0, 70.1%, 62%)`       | `#E25A5A` |

HSL is the form a palette is reasoned about in: the six colors share a
saturation and lightness band and differ by hue, which the hex column hides.
Bulma still wants a hex, so [`to-rgb-hex.ts`](../src/colors/to-rgb-hex.ts)
converts each one.

## Why one decimal place

The hues and percentages carry one decimal because that is what reproduces
the palette exactly. Rounded to whole numbers, five of the six colors move:
`primary` becomes `#2EE5A8`, `info` `#2CC1E2`, `warning` `#E5622E`. Only
`danger` survives the rounding. The decimal is not false precision — it is the
difference between the palette and a near miss of it.

## How the hex is computed

[`to-rgb-hex.ts`](../src/colors/to-rgb-hex.ts) takes the three channels from
one formula rather than from six hue cases. For a channel offset `n`:

```text
k    = (n + hue / 30) mod 12
wave = clamp(min(k - 3, 9 - k), -1, 1)
ratio = lightness - saturation * min(lightness, 1 - lightness) * wave
```

Red, green and blue are that formula at offsets `0`, `8` and `4`. Each step
is its own function:
[`compute-hue-step.ts`](../src/colors/internal/compute-hue-step.ts) for `k`,
[`compute-channel-ratio.ts`](../src/colors/internal/compute-channel-ratio.ts)
for the ratio, and
[`to-hex-channel.ts`](../src/colors/internal/to-hex-channel.ts) to pad one
rounded channel to two upper-case digits.

## Why six values are the whole palette

Bulma derives everything else from a theme color. For each of the six it
emits, in both the light and dark schemes:

- the color itself, and its `-rgb` and `-h` / `-s` / `-l` channel parts,
- `-light`, `-dark`, `-invert`, `-on-scheme` variants,
- the `-00-l` … `-100-l` lightness steps,
- the matching `-light-invert`, `-dark-invert`, and hover/active steps used by
  buttons, tags, notifications, and the rest.

Bulma's own Sass functions compute all of that from the one hex value.
Changing a color here changes every variant of it in the compiled stylesheet,
and no other file needs editing.

## How it reaches Sass

[`to-color-configuration.ts`](../src/colors/to-color-configuration.ts) maps
each entry to its Bulma variable, which is the color's own name:

```scss
$primary: #2DE5A7,
$link: #E55DB4,
```

## How it is verified

`verify` does not trust that Bulma consumed the configuration. For each
color,
[`format-theme-color-declaration.ts`](../src/colors/format-theme-color-declaration.ts)
turns the hex into the declaration the compiled CSS must literally contain:

```css
--oen-primary-rgb: 45, 229, 167;
```

The hex is split into decimal channels by
[`to-rgb-channels.ts`](../src/colors/internal/to-rgb-channels.ts), and the
check fails with the expected declaration if it is missing. The `-rgb` form is
used because it is unambiguous — one declaration per color, no rounding, no
scheme to disambiguate.

That check reads the hex, so it covers the HSL conversion too: a wrong
`toRgbHex` shows up as a palette that does not compile to its configured
values, not as a silently different green.

## Changing a color

Edit the HSL in `src/colors/consts.ts`, then:

```bash
nx build && nx verify
```

Nothing else needs to change. The Sass configuration and the expected
declaration are both computed from the same constant, through the same
conversion. Two checks cover it: `theme colors are the configured Oen
palette`, and the equivalence check, which counts `--oen-<name>-*`
declarations as part of the allowed theme delta rather than as drift from
Bulma.
