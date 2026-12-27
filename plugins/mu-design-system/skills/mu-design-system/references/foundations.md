<!-- Made from the page. Do not edit here. -->

# Foundations

This page and every component on it are built from the values below: quiet surfaces without colour, one colour for what matters, and motion that answers at once.

## System first

This system is for mobile apps first. An app is built from the system's own components, and ours are there for what is missing. The web has no system components, so everything there is ours. It follows UI SDK by Vercel (in beta): UI SDK brings state, keys, focus and events, and we bring the look.

1. **Take the system's.** On iOS and Android, the system's own part comes first. People know it, it speaks to VoiceOver and TalkBack, and its next look arrives by itself.
2. **Give it our values.** The tint, the label, the size: only what the part offers to set. Nothing is drawn over it, and no background goes behind it.
3. **Fill the gap.** Make our own only where the system has nothing, or where what was good in the original would be lost.
4. **In tune with it.** What we add uses the system's text styles, sizes to press, states and settings, and has system parts inside, so that the two stand side by side.

| – | iOS | Android | Web |
| --- | --- | --- | --- |
| Search field | System: .searchable | System: SearchBar | Ours, on UI SDK's Input |
| Segmented control | System: Picker | System: Connected button group | Ours, on UI SDK's Segmented control |
| Button | System: Button | System: Button, FilledTonalButton, TextButton | Ours, on UI SDK's Button |
| Filter chips | System: Toggle, and ours | System: FilterChip | Ours, on UI SDK's Toggle |
| Colour swatches | System: ColorPicker, and ours | Ours | Ours, on UI SDK's Radio group |
| Top bar | System: TabView, NavigationStack | System: TopAppBar, NavigationBar | Ours, on native links |
| Sidebar | System: NavigationSplitView | System: NavigationRail, navigation drawer | Ours, on native links |
| Card | Ours | System: Card, and ours | Ours, on a native article |
| Table | System: Table, List | Ours | Ours, on a native table |
| Code block | Ours, on a system Button | Ours, on a Material Button | Ours, on UI SDK's Button |
| Colour capsules | Ours | Ours | Ours, on UI SDK's Radio group |
| Dialog | System: alert | System: AlertDialog | Ours, on UI SDK's Alert dialog |
| Hover capsule | Ours, on a system Button | Ours | Ours, on UI SDK's definePrimitive |

Each entry says what it is built from on each platform, what it sets, and what is ours. The parts of a landing page are for the web only.

## Bringing in a new UI

1. **Keep.** What it does, the order of its motion and how it answers a touch. That is usually why it was worth keeping, so it carries over as measured.
2. **Look for the system's.** On iOS and Android, find the system part that does this. If there is one, it is used there, and only the web version is drawn.
3. **Replace.** Colour, type, corners, spacing, heights, rim, shadow and springs become the nearest foundation value. Logos and pictures of its own become neutral ones.
4. **Add.** A property on the part we have, when only one thing differs. A new foundation value only when the nearest one loses what was good. No exceptions inside one component.
5. **Compare.** The original and the adapted version sit side by side on the component's page, with what became what, and with how it is made on each platform.

## Not used

Left out even when the original has it. The rules on shape are for surfaces and controls, not for lines inside an icon.

| Not used | Instead | Why |
| --- | --- | --- |
| Ovals | A circle or a continuous capsule, short ones included | Reads as a squashed circle and stands out among even corners |
| Circular-arc corners | Continuous corners, on capsules too | The edge seems to break where the line meets the arc |
| Nested corners with the same radius | Inner radius = outer radius − gap | The gap swells at the corner and the two shapes look unrelated |
| On the web, inputs drawn by the browser | Draw the face here and lay the real input over it, transparent | The same page changes shape from device to device. In an app the system's own part is right |
| A background behind a component | The component alone on a plain card | It hides the shape and colour of the component itself |
| An underline on hover | Nothing, or a change of colour or face | The line jumps in under words that are being read |
| A second accent colour | tintColor and the colours worked out from it | Nothing says which one matters |

## Text size, light and dark

The page follows your device. These stand in for its settings, so you can see what they do to everything here.

| Setting | What changes |
| --- | --- |
| Larger text | Text, heights and icons grow together, and columns give way. Words wrap and nothing is cut off. On the cards a component is shown whole; choose Actual size to see it as large as it gets. |
| Dark | Every colour has a pair. tintColor has one too, and the text on it is chosen again. |
| More contrast | Secondary text reaches 7 to 1, lines and outlines 3 to 1, and the text on a tint takes black or white by ratio alone, at least 4.5 to 1. |
| Normal contrast | Text on the neutral colours has at least 4.5 to 1. Large text around a highlight has at least 3 to 1. White on a mid-bright tint can be lower, down to 3 to 1 with the tints offered here, because white is seen better there than black. |

## iOS, Android and Web

It should be recognised anywhere and still feel at home where it runs.

### Colour

The neutral colours, one tintColor, and text on a tint that fits it, in light and in dark. System parts take them through their tint or theme.

### Shape

System parts keep the system's shape. Ours have continuous corners and capsules, concentric when nested, drawn by hand where the platform has no such curve.

### Motion

System parts keep the system's motion. Ours use the same springs everywhere: quick to answer, a little past the goal when something opens.

| Follows the platform | iOS | Android | Web |
| --- | --- | --- | --- |
| Goes by | Human Interface Guidelines | Material 3 | WCAG 2.2, and the browser's settings |
| Components | The system's own first | Material 3's own first | Ours, on UI SDK |
| Text size | The system's text styles, through Dynamic Type | sp, from Material's type scale. Android enlarges up to 200%, large text less than small | rem, from the browser's own size. text-scale brings in the size set on the phone; Safari on iPhone gets it from the system's body style |
| Reading text | 17 pt, body | 16 sp, bodyLarge | 16 px |
| Heights | The system's control sizes. Ours grow with the text, through ScaledMetric | Material's. Ours grow with the text | Grow with the text |
| Room to press | 44 pt | 48 dp | 44 px for a finger; WCAG asks for 24 |
| Light and dark | Light and Dark Mode | The system's dark theme. A colour from the wallpaper can be the tintColor | prefers-color-scheme |
| More contrast | Increase Contrast | The contrast setting, from Android 14 | prefers-contrast, and forced colours |
| Less motion | Reduce Motion | Remove animations | prefers-reduced-motion |
| Typeface | SF Pro | The system's | The system's |
| Press | The system's. Ours shrink to 97% | Material's ripple. Ours shrink to 97% too | Shrinks to 97% |

## tintColor

One variable holds the colour that marks what matters. Change it and the colours below, and everything that uses them, change with it. A colour you try here goes back to black and white on reload.

- **tintColor**: --tint-color. The colour you pick. The rest follow from it
- **on-tint-color**: --on-tint-color. Text on tintColor: white or black, whichever is seen better
- **tint-fill**: --tint-fill. Quiet buttons and quiet selections
- **tint-ink**: --tint-ink. Text in the tint, moved until it reads
- **float**: --float. Controls above content
- **rim**: --rim. The lit rim of what floats
- **edge**: --edge. The hairline around what floats

Text, surfaces, dividers and focus rings stay as they are. Set `--tint-color` on the web, or `.tintColor(_:)` on iOS, on the whole page or on any part of it.

## Colour

Light on the left, dark on the right.

- **ground**: #f4f4f3 / #111110. The page behind everything
- **surface**: #ffffff / #232322. Cards, code
- **fill**: #e8e8e6 / #30302e. Things to press or choose
- **lift**: #ffffff / #474744. The chosen one among things on fill
- **line**: #e0e0dd / #353533. Dividers
- **ink**: #141413 / #f2f2f0. Text, icons, focus rings
- **soft**: #666663 / #a3a39f. Secondary text
- **recede**: #868682 / #7c7c78. Around a highlight, in large text only
- **on-float**: #ffffff / #ffffff. Text and icons on what floats

## Type

- **display**: 30 to 56 pt, weight 700, leading 1.15. The first heading. iOS largeTitle, Android displaySmall
- **title**: 26 to 34 pt, weight 700, leading 1.25. Title of a view. iOS title, Android headlineMedium
- **heading**: 24 pt, weight 600, leading 1.3. Heading of a section. iOS title2, Android titleLarge
- **strong**: 16 pt, weight 600, leading 1.5. Names. iOS headline, Android titleMedium
- **body**: 16 pt, weight 400, leading 1.7. Reading text. iOS body, Android bodyLarge
- **small**: 14 pt, weight 400, leading 1.6. Notes. iOS subheadline, Android bodyMedium
- **control**: 15 pt, weight 500, leading 1.3. Labels in 36 and 44 pt controls. iOS subheadline, Android labelLarge
- **label**: 13 pt, weight 500, leading 1.3. Labels in 28 pt controls. iOS footnote, Android labelMedium

## Highlight in text

To make words stand out inside a large text, leave them as they are and let the rest step back.

1. **Ink and recede**. The highlight is ink, the rest is recede. No third tone, and no tintColor in the sentence.
2. **Only the colour differs**. Size and weight stay the same, so it is still one text.
3. **One highlight** in a text, a whole phrase or sentence. Read alone, it still makes sense.
4. **24 pt and up**. recede has at least 3 to 1, which is enough only for large text. Smaller text uses soft.
5. **More contrast** brings recede up to at least 4.5 to 1.
6. **In an app**, the system's own pair: .primary and .secondary on iOS, onSurface and onSurfaceVariant on Android.

## Shapes

A control is a continuous capsule of any length, or a circle for an icon alone. A button can also be rounded, by its shape property: among other things in a box with corners of its own, such as a dialog.

- **Circle**: 44 × 44pt
- **Short capsule**: 52 × 44pt
- **Capsule**: 104 × 44pt
- **Rounded**: 104 × 44pt, corner 14

## Corners

- **mark**: 4 pt. 16 pt pictures
- **small**: 8 pt. Small surfaces
- **medium**: 14 pt. Code, containers
- **card**: 22 pt. The 4:3 card
- **capsule**: Half the height. What is pressed, what floats

## Concentric corners

A shape in another shape's corner turns around the same centre: inner radius = outer radius − gap.

1. **Same gap on both sides** of the corner. If the two differ, or the shape is away from the corner, it takes its own corner from the list above.
2. **Outside in**: the outer corner is set first. Building outwards, add the gap instead.
3. **Never under 4 pt**. When the gap uses up the radius, the inner corner stops there.
4. **A capsule in a capsule** stays a capsule. The marker of the segmented control sits 4 pt in, the rim of a floating button 1 pt.
5. **Both are continuous**. Rims and hairlines are insets of the outer curve itself.

## Balance without a shared centre

A square mark in a capsule has no centre to share with it. Blur it, and place the shape that is left.

- 16 pt: too close
- 22 pt: in balance

1. **Blur what lies inside**, by a sixteenth of the outer height. Its details go and its weight stays.
2. **Even out the room**: move it until the blur comes as near to the curve as to the straight edge above.
3. **By eye or by number**. The same blur puts the capsule on the right at 10 pt, exactly where it is concentric, and the mark on the left at 22.
4. **Or round it**. A mark in a circle or a capsule of its own can be concentric again.
5. From Apple's session Design dynamic Live Activities, WWDC23.

## Spacing

4 pt, 8 pt, 12 pt, 16 pt, 24 pt, 32 pt, 48 pt, 64 pt

## Floating

1. **Face** float
2. **Lit rim** rim, 1 pt inside
3. **Hairline** edge, 0.5 pt outside
4. **Shadow** black 8%, 4.5 pt down, 14 pt blur
5. Face, rim and hairline are insets of one continuous curve, never shapes stacked by eye.

## Motion

Press one to see its spring.

- **open**: duration 0.28, bounce 0.16, push 21. Appear, open
- **close**: duration 0.36, bounce 0.08, push 9. Disappear, return, move
- **press**: duration 0.2, bounce 0, push 0. Press, release

## Code

- iOS: `assets/ios/DS.swift`
- Android: `assets/android/DesignSystem.kt`
- Web, writes the CSS variables: `assets/web/tokens.js`
