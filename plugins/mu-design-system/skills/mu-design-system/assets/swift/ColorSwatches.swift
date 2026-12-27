import SwiftUI

/// A few colours to choose from, with the name of the chosen one under them:
///
///     ColorSwatches("Tint", selection: $tint, options: [("Blue", .blue), ("Green", .green)])
///
/// The row of presets is ours, since iOS has none. Any other colour comes from the system's `ColorPicker`.
/// Uses the values in DS (foundations page). Not compiled yet. Needs iOS 17 or macOS 14.
struct ColorSwatches: View {
  let title: LocalizedStringKey
  @Binding var selection: Color
  private let options: [Option]
  @ScaledMetric(relativeTo: .footnote) private var scale: CGFloat = 1

  private struct Option {
    let name: LocalizedStringKey
    let color: Color
  }

  init(_ title: LocalizedStringKey, selection: Binding<Color>, options: [(LocalizedStringKey, Color)]) {
    self.title = title
    self._selection = selection
    self.options = options.map { Option(name: $0.0, color: $0.1) }
  }

  var body: some View {
    VStack(alignment: .leading, spacing: 0) {
      // Goes on to a second line when the wells no longer fit side by side.
      LazyVGrid(columns: [GridItem(.adaptive(minimum: DS.Height.large * scale, maximum: DS.Height.large * scale), spacing: 0)], alignment: .leading, spacing: 0) {
        ForEach(options.indices, id: \.self) { index in
          let option = options[index]
          let isChosen = option.color == selection

          Button { selection = option.color } label: { Well(isChosen: isChosen, scale: scale) }
            .buttonStyle(Press())
            .tintColor(option.color)
            .accessibilityLabel(option.name)
            .accessibilityAddTraits(isChosen ? .isSelected : [])
        }
      }
      // The wells line up with the text; their pressable areas reach further out.
      .padding(.leading, -DS.Space.s8)

      Text(options.first { $0.color == selection }?.name ?? "Your colour").font(DS.Fonts.small).foregroundStyle(DS.Colors.ink)
      ColorPicker("Choose your own", selection: $selection, supportsOpacity: false)
        .font(DS.Fonts.control)
        .frame(minHeight: DS.Height.large * scale)
    }
    .accessibilityElement(children: .contain)
    .accessibilityLabel(title)
  }

  private struct Well: View {
    let isChosen: Bool
    let scale: CGFloat
    @Environment(\.self) private var environment

    var body: some View {
      let tint = DS.Tint(environment)

      Circle()
        .fill(tint.color)
        .frame(width: DS.Height.compact * scale, height: DS.Height.compact * scale)
        .overlay {
          if isChosen {
            Image(systemName: "checkmark").font(.system(.footnote, weight: .semibold)).foregroundStyle(tint.on)
          }
        }
        .frame(width: DS.Height.large * scale, height: DS.Height.large * scale)
        .contentShape(.rect)
    }
  }

  private struct Press: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
      PressBody(label: configuration.label, isPressed: configuration.isPressed)
    }
  }

  private struct PressBody<Label: View>: View {
    let label: Label
    let isPressed: Bool
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    var body: some View {
      label
        .scaleEffect(isPressed && !reduceMotion ? 0.97 : 1)
        .animation(reduceMotion ? nil : DS.Motion.press, value: isPressed)
    }
  }
}

#Preview {
  @Previewable @State var tint = Color.blue

  ColorSwatches("Tint", selection: $tint, options: [("Blue", .blue), ("Green", .green), ("Yellow", .yellow)])
    .padding(60)
}
