package mu.design

import android.app.UiModeManager
import android.os.Build
import androidx.compose.animation.core.SpringSpec
import androidx.compose.animation.core.spring
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.compositionLocalOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Outline
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.colorspace.ColorSpaces
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.sin
import kotlin.math.sqrt

/*
 * The catalogue's values for Compose. Generated from tokens.js; change them there. Not compiled yet.
 *
 * What is this system's own: the colours, the tint, continuous corners, the springs.
 * What is Material's: type sizes in sp, room to press, roles for its own components, the ripple.
 */

@Immutable
class Palette(val ground: Color, val surface: Color, val fill: Color, val lift: Color, val line: Color, val ink: Color, val soft: Color, val recede: Color, val onFloat: Color)

private val Light = Palette(ground = Color(0xFFF4F4F3), surface = Color(0xFFFFFFFF), fill = Color(0xFFE8E8E6), lift = Color(0xFFFFFFFF), line = Color(0xFFE0E0DD), ink = Color(0xFF141413), soft = Color(0xFF666663), recede = Color(0xFF868682), onFloat = Color(0xFFFFFFFF))
private val Dark = Palette(ground = Color(0xFF111110), surface = Color(0xFF232322), fill = Color(0xFF30302E), lift = Color(0xFF474744), line = Color(0xFF353533), ink = Color(0xFFF2F2F0), soft = Color(0xFFA3A39F), recede = Color(0xFF7C7C78), onFloat = Color(0xFFFFFFFF))

// With more contrast asked for in the system's settings.
private val LightRaised = Palette(ground = Color(0xFFF4F4F3), surface = Color(0xFFFFFFFF), fill = Color(0xFFE8E8E6), lift = Color(0xFFFFFFFF), line = Color(0xFF767673), ink = Color(0xFF141413), soft = Color(0xFF3F3F3C), recede = Color(0xFF666663), onFloat = Color(0xFFFFFFFF))
private val DarkRaised = Palette(ground = Color(0xFF111110), surface = Color(0xFF232322), fill = Color(0xFF30302E), lift = Color(0xFF474744), line = Color(0xFF9A9A96), ink = Color(0xFFF2F2F0), soft = Color(0xFFD2D2CE), recede = Color(0xFFA3A39F), onFloat = Color(0xFFFFFFFF))

/** The tint and the colours worked out from it, so that any tint stays readable. */
@Immutable
class Tint(val color: Color, val on: Color, val fill: Color, val ink: Color, val float: Color, val rim: Color, val edge: Color)

object DS {
  val palette: Palette @Composable get() = LocalPalette.current
  val tint: Tint @Composable get() = LocalTint.current

  /** Heights at the normal text size. Use them as `heightIn(min = )`, so that larger text makes room for itself. */
  object Height {
    val compact = 32.dp
    val regular = 40.dp
    val large = 48.dp
  }

  object Space {
    val s4 = 4.dp
    val s8 = 8.dp
    val s12 = 12.dp
    val s16 = 16.dp
    val s24 = 24.dp
    val s32 = 32.dp
    val s48 = 48.dp
    val s64 = 64.dp
  }

  object Corner {
    val mark = 4.dp
    val small = 8.dp
    val medium = 14.dp
    val card = 22.dp
    val capsule: Shape = ContinuousShape(Dp.Infinity)
    const val CAPSULE_RATIO = 1.8f

    /** The corner of a shape `gap` inside another's corner: both turn around one centre. */
    fun concentric(outer: Dp, gap: Dp, least: Dp = mark): Dp = maxOf(outer - gap, least)
  }

  /** Compose slows these down or skips them by itself when animations are off in the system's settings. */
  object Motion {
    fun <T> open(): SpringSpec<T> = spring(dampingRatio = 0.84f, stiffness = 503.6f)
    fun <T> close(): SpringSpec<T> = spring(dampingRatio = 0.92f, stiffness = 304.6f)
    fun <T> press(): SpringSpec<T> = spring(dampingRatio = 1f, stiffness = 987.0f)
  }
}

private val LocalPalette = staticCompositionLocalOf { Light }
private val LocalTint = compositionLocalOf<Tint> { error("Put the content in MuTheme") }
private val LocalRaised = staticCompositionLocalOf { false }

/** Material's sizes and line heights in sp, which grow with the reader's text size. The weights are this system's. */
private val type = Typography().run {
  copy(
    displaySmall = displaySmall.copy(fontWeight = FontWeight.Bold),
    headlineMedium = headlineMedium.copy(fontWeight = FontWeight.Bold),
    titleLarge = titleLarge.copy(fontWeight = FontWeight.SemiBold),
    titleMedium = titleMedium.copy(fontWeight = FontWeight.SemiBold),
    bodyLarge = bodyLarge.copy(fontWeight = FontWeight.Normal),
    bodyMedium = bodyMedium.copy(fontWeight = FontWeight.Normal),
    labelLarge = labelLarge.copy(fontWeight = FontWeight.Medium),
    labelMedium = labelMedium.copy(fontWeight = FontWeight.Medium),
  )
}

/**
 * The theme. It follows the system's dark theme and contrast. For a tint from the wallpaper, pass
 * `dynamicLightColorScheme(context).primary` or its dark twin as `tintColor` (from Android 12).
 */
@Composable
fun MuTheme(
  dark: Boolean = isSystemInDarkTheme(),
  raised: Boolean = isContrastRaised(),
  tintColor: Color = if (dark) Color(0xFFF2F2F0) else Color(0xFF141413),
  content: @Composable () -> Unit,
) {
  val palette = if (dark) (if (raised) DarkRaised else Dark) else (if (raised) LightRaised else Light)
  CompositionLocalProvider(LocalPalette provides palette, LocalRaised provides raised) {
    TintColor(tintColor, dark) {
      MaterialTheme(colorScheme = MaterialTheme.colorScheme, typography = type, content = content)
    }
  }
}

/** Recolours everything emphasised inside, Material's own components too. */
@Composable
fun TintColor(color: Color, dark: Boolean = isSystemInDarkTheme(), content: @Composable () -> Unit) {
  val palette = LocalPalette.current
  val raised = LocalRaised.current
  val tint = remember(color, dark, raised, palette) { tintOf(color, dark, raised, palette.ground) }
  val base = if (dark) darkColorScheme() else lightColorScheme()
  val scheme = base.copy(
    primary = tint.color, onPrimary = tint.on, primaryContainer = tint.fill, onPrimaryContainer = tint.ink,
    secondaryContainer = tint.fill, onSecondaryContainer = tint.ink,
    background = palette.ground, onBackground = palette.ink, surface = palette.ground, onSurface = palette.ink,
    surfaceVariant = palette.fill, onSurfaceVariant = palette.soft, surfaceContainer = palette.surface,
    surfaceContainerHigh = palette.fill, outline = palette.soft, outlineVariant = palette.line,
  )
  CompositionLocalProvider(LocalTint provides tint) { MaterialTheme(colorScheme = scheme, content = content) }
}

/** The contrast setting, from Android 14: 0 is normal, 0.5 medium, 1 high. */
@Composable
fun isContrastRaised(): Boolean {
  if (Build.VERSION.SDK_INT < Build.VERSION_CODES.UPSIDE_DOWN_CAKE) return false
  val context = LocalContext.current
  val manager = remember(context) { context.getSystemService(UiModeManager::class.java) }
  var contrast by remember { mutableStateOf(manager.contrast) }
  DisposableEffect(manager) {
    val listener = UiModeManager.ContrastChangeListener { contrast = it }
    manager.addContrastChangeListener(context.mainExecutor, listener)
    onDispose { manager.removeContrastChangeListener(listener) }
  }
  return contrast >= 0.5f
}

// The same sums as in tokens.js, in Oklab.
private fun tintOf(color: Color, dark: Boolean, raised: Boolean, ground: Color): Tint {
  val lab = color.convert(ColorSpaces.Oklab)
  val (l, a, b) = Triple(lab.red, lab.green, lab.blue)
  val chroma = hypot(a, b)
  // Darkened yellow looks olive, so yellows turn towards orange on the way down.
  val hue = (atan2(b, a) * 180f / PI.toFloat() + 360f) % 360f
  val turned = (hue - 22f * maxOf(0f, 1f - abs(hue - 100f) / 25f)) * PI.toFloat() / 180f
  fun shade(l: Float, a: Float, b: Float) = Color(l, a, b, 1f, ColorSpaces.Oklab).convert(ColorSpaces.Srgb)
  fun deep(grey: Float, full: Float): Color {
    val to = grey + min(chroma / 0.12f, 1f) * (full - grey)
    val kept = chroma * min(1f, to / maxOf(l, 0.01f))
    return shade(to, kept * cos(turned), kept * sin(turned))
  }
  return Tint(
    color = color,
    // White as long as it is seen better than black. With more contrast, whichever has the higher ratio.
    on = if (color.luminance() < (if (raised) 0.179f else 0.36f)) Color.White else Color.Black,
    fill = lerp(ground, color, if (dark) 0.2f else 0.12f), // Compose mixes in Oklab
    ink = if (dark) shade(maxOf(l, if (raised) 0.92f else 0.8f), a, b) else shade(min(l, if (raised) 0.38f else 0.46f), a, b),
    float = deep(if (dark) 0.359f else 0.226f, 0.545f),
    rim = deep(if (dark) 0.467f else 0.336f, 0.605f),
    edge = deep(if (dark) 0.195f else 0.154f, 0.4f),
  )
}

/**
 * Continuous corners, which Compose does not have: the curvature rises without a step, from 1.53 radii
 * before the corner. `Dp.Infinity` is a capsule. The same curve as on the web and very close to iOS.
 */
class ContinuousShape(private val radius: Dp) : Shape {
  override fun createOutline(size: Size, layoutDirection: LayoutDirection, density: Density): Outline {
    val (w, h) = size
    val r = minOf(if (radius == Dp.Infinity) Float.MAX_VALUE else with(density) { radius.toPx() }, w / 2, h / 2)
    if (r <= 0f) return Outline.Rectangle(androidx.compose.ui.geometry.Rect(Offset.Zero, size))
    // From the left edge to the top edge. An edge that is too short eases to an arc and leaves the other alone.
    val quarter = halfCorner(min(1.53f * r, h / 2) / r).map { Offset(it.y * r, it.x * r) }.reversed() +
      halfCorner(min(1.53f * r, w / 2) / r).drop(1).map { Offset(it.x * r, it.y * r) }
    val back = quarter.reversed()
    val points = quarter + back.map { Offset(w - it.x, it.y) } +
      quarter.map { Offset(w - it.x, h - it.y) } + back.map { Offset(it.x, h - it.y) }
    return Outline.Generic(Path().apply {
      points.forEachIndexed { i, point -> if (i == 0) moveTo(point.x, point.y) else lineTo(point.x, point.y) }
      close()
    })
  }

  /** Half a corner of radius 1, from the 45 degree line to the edge: an arc, then a shoulder that takes the curvature to zero. */
  private fun halfCorner(reach: Float): List<Offset> {
    val ease = (reach - 1f) / 0.53f
    val rho = 1f - 0.1f * ease * ease
    val turn = PI.toFloat() / 9f * ease
    val half = sqrt(0.5f)
    val centre = 1f - half + rho * half
    fun on(angle: Float) = Offset(centre - rho * sin(angle), centre - rho * cos(angle))
    val arcs = if (turn > 1e-3f) 9 else 16
    val quarterTurn = PI.toFloat() / 4f
    val points = (0..arcs).map { on(quarterTurn + (turn - quarterTurn) * it / arcs) }
    if (arcs == 16) return points.dropLast(1) + Offset(reach, 0f)
    val start = on(turn)
    val handle = start.y / sin(turn)
    val x1 = start.x + handle * cos(turn)
    val x2 = x1 + 3f * handle * handle / (2f * rho * sin(turn))
    return points + (1..7).map {
      val t = it / 7f
      val u = 1f - t
      Offset(u.pow(3) * start.x + 3f * u * u * t * x1 + 3f * u * t * t * x2 + t.pow(3) * reach, u.pow(3) * start.y)
    }
  }
}
