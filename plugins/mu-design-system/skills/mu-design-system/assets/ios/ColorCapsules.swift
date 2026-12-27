import SwiftUI

/// The colours a thing comes in. The chosen one is a capsule, the others are circles:
///
///     ColorCapsules("Colour", selection: $colour, choices: [
///       .init("Navy", value: .navy, paint: Color(hex: 0x1C3F7C)),
///       .init("Steel", value: .steel, paint: LinearGradient(colors: [.white, .black], startPoint: .leading, endPoint: .trailing)),
///     ])
///
/// Custom, since iOS has no row of colours. Any colour at all is the system's `ColorPicker`.
/// Uses the values in DS (foundations page). Not compiled yet. Needs iOS 17 or macOS 14.
struct ColorCapsules<Value: Hashable>: View {
  struct Choice: Identifiable {
    let name: LocalizedStringKey
    let value: Value
    let paint: AnyShapeStyle
    var id: Value { value }

    init(_ name: LocalizedStringKey, value: Value, paint: some ShapeStyle) {
      self.name = name
      self.value = value
      self.paint = AnyShapeStyle(paint)
    }
  }

  let title: LocalizedStringKey
  @Binding var selection: Value
  let choices: [Choice]
  @ScaledMetric(relativeTo: .subheadline) private var scale: CGFloat = 1
  @Environment(\.accessibilityReduceMotion) private var reduceMotion

  init(_ title: LocalizedStringKey, selection: Binding<Value>, choices: [Choice]) {
    self.title = title
    self._selection = selection
    self.choices = choices
  }

  private var height: CGFloat { DS.Height.regular * scale }
  /// 36 points to see, 44 to press.
  private var reach: CGFloat { (DS.Height.large - DS.Height.regular) / 2 * scale }

  var body: some View {
    VStack(alignment: .leading, spacing: 0) {
      if let chosen = choices.first(where: { $0.value == selection }) {
        Text(chosen.name)
          .font(DS.Fonts.strong)
          .foregroundStyle(DS.Colors.ink)
          .accessibilityHidden(true) // the row says it
      }

      ScrollViewReader { proxy in
        ScrollView(.horizontal) {
          HStack(spacing: DS.Space.s4) {
            ForEach(choices) { choice in
              let isChosen = choice.value == selection

              Button { selection = choice.value } label: {
                Capsule(style: .continuous)
                  .fill(choice.paint)
                  // Keeps a pale colour from melting into the page.
                  .overlay { Capsule(style: .continuous).strokeBorder(DS.Colors.ink.opacity(0.12)) }
                  .frame(width: isChosen ? 2 * height : height, height: height)
                  .padding(.vertical, reach)
                  .contentShape(.rect)
              }
              .buttonStyle(Press())
              .accessibilityLabel(choice.name)
              .accessibilityAddTraits(isChosen ? .isSelected : [])
            }
          }
          // What one gives up in width the other takes, on one spring, so the row keeps its length.
          .animation(reduceMotion ? nil : DS.Motion.close, value: selection)
        }
        .scrollIndicators(.hidden)
        .scrollClipDisabled()
        .onChange(of: selection) { _, chosen in
          withAnimation(reduceMotion ? nil : DS.Motion.close) { proxy.scrollTo(chosen) }
        }
        .onAppear { proxy.scrollTo(selection) }
      }
      .accessibilityElement(children: .contain)
      .accessibilityLabel(title)
    }
    .sensoryFeedback(.selection, trigger: selection)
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
  @Previewable @State var colour = "Rose"

  ColorCapsules("Colour", selection: $colour, choices: [
    .init("Graphite", value: "Graphite", paint: Color(hex: 0x33363A)),
    .init("Navy", value: "Navy", paint: Color(hex: 0x1C3F7C)),
    .init("Rose", value: "Rose", paint: Color(hex: 0xF2B8C4)),
    .init("Steel", value: "Steel", paint: LinearGradient(colors: [Color(hex: 0xFAFAFA), Color(hex: 0x2A2A2A)], startPoint: .leading, endPoint: .trailing)),
  ])
  .padding(40)
}
