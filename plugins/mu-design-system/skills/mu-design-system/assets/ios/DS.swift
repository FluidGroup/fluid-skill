import SwiftUI

/// The catalogue's values. Generated from tokens.js; change them there.
/// Not compiled yet. Needs iOS 17 or macOS 14, and Xcode 16.
enum DS {
  enum Colors {
    /// Where tintColor starts. Change it for part of an app, or all of it, with `.tintColor(_:)`.
    static let tintColor = Color(light: 0x141413, dark: 0xF2F2F0)
    static let ground = Color(light: 0xF4F4F3, dark: 0x111110)
    static let surface = Color(light: 0xFFFFFF, dark: 0x232322)
    static let fill = Color(light: 0xE8E8E6, dark: 0x30302E)
    static let lift = Color(light: 0xFFFFFF, dark: 0x474744)
    static let line = Color(light: 0xE0E0DD, dark: 0x353533, moreLight: 0x767673, moreDark: 0x9A9A96)
    static let ink = Color(light: 0x141413, dark: 0xF2F2F0)
    static let soft = Color(light: 0x666663, dark: 0xA3A39F, moreLight: 0x3F3F3C, moreDark: 0xD2D2CE)
    static let recede = Color(light: 0x868682, dark: 0x7C7C78, moreLight: 0x666663, moreDark: 0xA3A39F)
    static let onFloat = Color(light: 0xFFFFFF, dark: 0xFFFFFF)
  }

  /// The system's own text styles in this system's weights, so every size follows Dynamic Type.
  enum Fonts {
    static let display = Font.system(.largeTitle, weight: .bold)
    static let title = Font.system(.title, weight: .bold)
    static let heading = Font.system(.title2, weight: .semibold)
    static let strong = Font.system(.headline, weight: .semibold)
    static let body = Font.system(.body, weight: .regular)
    static let small = Font.system(.subheadline, weight: .regular)
    static let control = Font.system(.subheadline, weight: .medium)
    static let label = Font.system(.footnote, weight: .medium)
  }

  enum Space {
    static let s4: CGFloat = 4
    static let s8: CGFloat = 8
    static let s12: CGFloat = 12
    static let s16: CGFloat = 16
    static let s24: CGFloat = 24
    static let s32: CGFloat = 32
    static let s48: CGFloat = 48
    static let s64: CGFloat = 64
  }

  /// Use with `.rect(cornerRadius:style: .continuous)`; for a capsule, `Capsule(style: .continuous)`.
  enum Corner {
    static let mark: CGFloat = 4
    static let small: CGFloat = 8
    static let medium: CGFloat = 14
    static let card: CGFloat = 22
    /// The corner of a shape `gap` points inside another's corner: both turn around one centre.
    /// From iOS 26, `.containerShape(_:)` on the outer view and `ConcentricRectangle` inside do this.
    static func concentric(in outer: CGFloat, gap: CGFloat, least: CGFloat = mark) -> CGFloat {
      max(outer - gap, least)
    }

    /// The least width of buttons and segments, in heights. Circles and shorter capsules are fine elsewhere.
    static let capsuleRatio: CGFloat = 1.8
  }

  /// At the normal text size. A view multiplies them by its own
  /// `@ScaledMetric(relativeTo: .subheadline) private var scale: CGFloat = 1`, so that they grow with its text.
  enum Height {
    static let compact: CGFloat = 28
    static let regular: CGFloat = 36
    static let large: CGFloat = 44
  }

  enum Motion {
    static let open = Animation.interpolatingSpring(duration: 0.28, bounce: 0.16, initialVelocity: 21)
    static let close = Animation.interpolatingSpring(duration: 0.36, bounce: 0.08, initialVelocity: 9)
    static let press = Animation.interpolatingSpring(duration: 0.2, bounce: 0, initialVelocity: 0)
    static let openDelay = Duration.milliseconds(250)
    static let touchLinger = Duration.milliseconds(1200)
  }
}

extension EnvironmentValues {
  @Entry var tintColor: Color = DS.Colors.tintColor
}

extension View {
  /// Recolours everything emphasised inside: this system's components, and the system's own controls.
  /// SwiftUI has no way to read `.tint` back, and the text on a tint depends on it, so set it here.
  func tintColor(_ color: Color) -> some View {
    environment(\.tintColor, color).tint(color)
  }
}

extension DS {
  /// The colours worked out from the tint, so that any tint stays readable.
  /// In a view: `@Environment(\.self) private var environment`, then `DS.Tint(environment)`.
  struct Tint {
    let color, on, fill, ink, float, rim, edge: Color

    init(_ environment: EnvironmentValues) {
      let dark = environment.colorScheme == .dark
      let tint = Lab(environment.tintColor.resolve(in: environment))
      let ground = Lab(DS.Colors.ground.resolve(in: environment))
      let chroma = hypot(tint.a, tint.b)
      // Darkened yellow looks olive, so yellows turn towards orange on the way down.
      let angle = atan2(tint.b, tint.a) * 180 / .pi
      let hue = angle < 0 ? angle + 360 : angle
      let turned = (hue - 22 * max(0, 1 - abs(hue - 100) / 25)) * .pi / 180
      /// A deep shade: from a grey, for a tint without colour, to a full one.
      func floating(from grey: Double, to full: Double) -> Color {
        let lightness = grey + min(chroma / 0.12, 1) * (full - grey)
        let kept = chroma * min(1, lightness / max(tint.l, 0.01))
        return Lab(l: lightness, a: kept * cos(turned), b: kept * sin(turned)).color
      }
      color = environment.tintColor
      let more = environment.colorSchemeContrast == .increased
      // White as long as it is seen better than black. With Increase Contrast on, whichever has the higher ratio.
      on = tint.luminance < (more ? 0.179 : 0.36) ? .white : .black
      let share = dark ? 0.2 : 0.12
      fill = Lab(
        l: ground.l + (tint.l - ground.l) * share,
        a: ground.a + (tint.a - ground.a) * share,
        b: ground.b + (tint.b - ground.b) * share
      ).color
      ink = Lab(l: dark ? max(tint.l, more ? 0.92 : 0.8) : min(tint.l, more ? 0.38 : 0.46), a: tint.a, b: tint.b).color
      float = floating(from: dark ? 0.359 : 0.226, to: 0.545)
      rim = floating(from: dark ? 0.467 : 0.336, to: 0.605)
      edge = floating(from: dark ? 0.195 : 0.154, to: 0.4)
    }
  }

  /// Oklab, for the sums above.
  private struct Lab {
    var l, a, b: Double

    init(l: Double, a: Double, b: Double) {
      (self.l, self.a, self.b) = (l, a, b)
    }

    init(_ color: Color.Resolved) {
      let (red, green, blue) = (Double(color.linearRed), Double(color.linearGreen), Double(color.linearBlue))
      let x = cbrt(0.4122214708 * red + 0.5363325363 * green + 0.0514459929 * blue)
      let y = cbrt(0.2119034982 * red + 0.6806995451 * green + 0.1073969566 * blue)
      let z = cbrt(0.0883024619 * red + 0.2817188376 * green + 0.6299787005 * blue)
      l = 0.2104542553 * x + 0.7936177850 * y - 0.0040720468 * z
      a = 1.9779984951 * x - 2.4285922050 * y + 0.4505937099 * z
      b = 0.0259040371 * x + 0.7827717662 * y - 0.8086757660 * z
    }

    private var linear: (red: Double, green: Double, blue: Double) {
      let x = pow(l + 0.3963377774 * a + 0.2158037573 * b, 3)
      let y = pow(l - 0.1055613458 * a - 0.0638541728 * b, 3)
      let z = pow(l - 0.0894841775 * a - 1.2914855480 * b, 3)
      return (
        4.0767416621 * x - 3.3077115913 * y + 0.2309699292 * z,
        -1.2684380046 * x + 2.6097574011 * y - 0.3413193965 * z,
        -0.0041960863 * x - 0.7034186147 * y + 1.7076147010 * z
      )
    }

    var luminance: Double {
      0.2126 * linear.red + 0.7152 * linear.green + 0.0722 * linear.blue
    }

    var color: Color {
      let (red, green, blue) = linear
      return Color(.sRGBLinear, red: min(max(red, 0), 1), green: min(max(green, 0), 1), blue: min(max(blue, 0), 1))
    }
  }
}

extension View {
  /// An outline for a quiet face, only while Increase Contrast is on.
  func contrastOutline(_ isOn: Bool = true) -> some View { modifier(ContrastOutline(isOn: isOn)) }
}

private struct ContrastOutline: ViewModifier {
  let isOn: Bool
  @Environment(\.colorSchemeContrast) private var contrast

  func body(content: Content) -> some View {
    content.overlay {
      if isOn, contrast == .increased { Capsule(style: .continuous).strokeBorder(DS.Colors.line) }
    }
  }
}

extension Color {
  /// Follows light and dark, and Increase Contrast where there is a stronger pair.
  init(light: UInt32, dark: UInt32, moreLight: UInt32? = nil, moreDark: UInt32? = nil) {
    func pick(isDark: Bool, isRaised: Bool) -> Color {
      Color(hex: isDark ? (isRaised ? moreDark ?? dark : dark) : (isRaised ? moreLight ?? light : light))
    }
    #if canImport(UIKit)
    self.init(uiColor: UIColor {
      UIColor(pick(isDark: $0.userInterfaceStyle == .dark, isRaised: $0.accessibilityContrast == .high))
    })
    #else
    self.init(nsColor: NSColor(name: nil) {
      let match = $0.bestMatch(from: [.aqua, .darkAqua, .accessibilityHighContrastAqua, .accessibilityHighContrastDarkAqua])
      return NSColor(pick(
        isDark: match == .darkAqua || match == .accessibilityHighContrastDarkAqua,
        isRaised: match == .accessibilityHighContrastAqua || match == .accessibilityHighContrastDarkAqua
      ))
    })
    #endif
  }

  init(hex: UInt32) {
    self.init(
      red: Double(hex >> 16 & 0xFF) / 255,
      green: Double(hex >> 8 & 0xFF) / 255,
      blue: Double(hex & 0xFF) / 255
    )
  }
}
