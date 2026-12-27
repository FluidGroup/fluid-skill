import SwiftUI

/// A capsule with an icon and an arrow that opens its label between them on hover.
/// The system has nothing like it, so the face is ours, around a system `Button`. It is for a pointer: where
/// there is only a finger, use a plain `Button` whose label is always shown.
/// Uses the values in DS (foundations page). Not compiled yet. Needs iOS 17 or macOS 14.
/// What floats takes a deep shade of the tint: put `.tintColor(_:)` on this view or above it.
struct RevealCapsule<Icon: View>: View {
  let label: LocalizedStringKey
  let action: () -> Void
  let icon: Icon

  @State private var isHovering = false
  @State private var isPressed = false
  @State private var labelWidth: CGFloat = 0
  @State private var pending: Task<Void, Never>?
  @FocusState private var isFocused: Bool
  @Environment(\.accessibilityReduceMotion) private var reduceMotion
  @ScaledMetric(relativeTo: .footnote) private var scale: CGFloat = 1

  init(_ label: LocalizedStringKey, action: @escaping () -> Void, @ViewBuilder icon: () -> Icon) {
    self.label = label
    self.action = action
    self.icon = icon()
  }

  private var metrics: Metrics { Metrics(scale: scale) }
  private var isOpen: Bool { isHovering || isPressed || isFocused }

  var body: some View {
    Button(action: action) {
      // The number that animates. Everything in the face is placed from it.
      RevealCapsuleFace(
        width: isOpen ? metrics.openWidth(labelWidth) : metrics.closed,
        openWidth: metrics.openWidth(labelWidth),
        metrics: metrics,
        icon: icon,
        label: Text(label)
      )
      .animation(reduceMotion ? nil : (isOpen ? DS.Motion.open : DS.Motion.close), value: isOpen)
    }
    .buttonStyle(PressStyle(isPressed: $isPressed))
    .focused($isFocused)
    .onHover(perform: hover)
    // As wide as the open state, so nothing around it moves and the centre stays put.
    .frame(width: metrics.openWidth(labelWidth), height: metrics.height)
    .background {
      Text(label).font(DS.Fonts.label).fixedSize().hidden()
        .onGeometryChange(for: CGFloat.self, of: \.size.width) { labelWidth = $0 }
    }
    .accessibilityLabel(Text(label))
  }

  private func hover(_ inside: Bool) {
    pending?.cancel()
    guard inside else {
      isHovering = false
      return
    }
    pending = Task {
      try? await Task.sleep(for: DS.Motion.openDelay)
      if !Task.isCancelled { isHovering = true }
    }
  }
}

/// Everything is placed by hand, so all of it is multiplied by the reader's text size.
private struct Metrics {
  let scale: CGFloat
  var height: CGFloat { DS.Height.compact * scale }
  var closed: CGFloat { 52 * scale }
  var labelX: CGFloat { 36 * scale }
  var arrowInset: CGFloat { 14 * scale }

  func openWidth(_ label: CGFloat) -> CGFloat {
    (labelX + label + 10 * scale + arrowInset).rounded()
  }
}

private struct RevealCapsuleFace<Icon: View>: View, Animatable {
  var width: CGFloat
  let openWidth: CGFloat
  let metrics: Metrics
  let icon: Icon
  let label: Text

  @Environment(\.self) private var environment

  var animatableData: CGFloat {
    get { width }
    set { width = newValue }
  }

  var body: some View {
    let scale = metrics.scale
    let arrowX = width - metrics.arrowInset
    let shown = max(0, arrowX - 5.2 * scale - metrics.labelX)
    let fade = min(20 * scale, 0.63 * max(0, openWidth - width))
    let shape = Capsule(style: .continuous)
    let tint = DS.Tint(environment)

    ZStack(alignment: .topLeading) {
      shape.fill(tint.edge).padding(-0.5)
      shape.fill(tint.rim)
      shape.fill(tint.float).padding(1)

      icon
        .frame(width: 16, height: 16)
        .background(DS.Colors.onFloat, in: .rect(cornerRadius: DS.Corner.mark, style: .continuous))
        .scaleEffect(scale)
        .frame(width: 16 * scale, height: 16 * scale)
        .offset(x: DS.Space.s12 * scale, y: 6 * scale)
        .accessibilityHidden(true)

      label
        .font(DS.Fonts.label)
        .fixedSize()
        .frame(width: shown, height: metrics.height, alignment: .leading)
        .mask {
          HStack(spacing: 0) {
            Rectangle()
            LinearGradient(colors: [.black, .clear], startPoint: .leading, endPoint: .trailing)
              .frame(width: min(fade, shown))
          }
        }
        .offset(x: metrics.labelX)

      Arrow()
        .stroke(style: StrokeStyle(lineWidth: scale, lineCap: .round, lineJoin: .round))
        .frame(width: 6 * scale, height: 8.1 * scale)
        .offset(x: arrowX - 3 * scale, y: 9.9 * scale)
    }
    .foregroundStyle(DS.Colors.onFloat)
    .frame(width: width, height: metrics.height, alignment: .topLeading)
    .contentShape(shape)
    .shadow(color: .black.opacity(0.08), radius: 7, y: 4.5)
  }
}

private struct Arrow: Shape {
  func path(in rect: CGRect) -> Path {
    Path { path in
      path.move(to: CGPoint(x: rect.midX, y: rect.minY))
      path.addLine(to: CGPoint(x: rect.midX, y: rect.maxY))
      path.move(to: CGPoint(x: rect.minX, y: rect.maxY - rect.height * 0.383))
      path.addLine(to: CGPoint(x: rect.midX, y: rect.maxY))
      path.addLine(to: CGPoint(x: rect.maxX, y: rect.maxY - rect.height * 0.383))
    }
  }
}

/// Shows the label while a finger is down, and for a moment after it lifts.
private struct PressStyle: ButtonStyle {
  @Binding var isPressed: Bool

  func makeBody(configuration: Configuration) -> some View {
    configuration.label
      .scaleEffect(configuration.isPressed ? 0.97 : 1)
      .animation(DS.Motion.press, value: configuration.isPressed)
      .task(id: configuration.isPressed) {
        if configuration.isPressed {
          isPressed = true
        } else if isPressed {
          #if !os(macOS)
          try? await Task.sleep(for: DS.Motion.touchLinger)
          #endif
          if !Task.isCancelled { isPressed = false }
        }
      }
  }
}

#Preview {
  RevealCapsule("Scroll to tab", action: {}) {
    Image(systemName: "globe").font(.system(size: 10)).foregroundStyle(.black)
  }
  .padding(60)
  .background(DS.Colors.surface)
}
