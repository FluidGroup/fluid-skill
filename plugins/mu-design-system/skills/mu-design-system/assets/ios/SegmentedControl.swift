import SwiftUI

/// The system's segmented picker:
///
///     Picker("Span", selection: $span) {
///       ForEach(Span.allCases) { Text($0.title).tag($0) }
///     }
///     .segments()
///
/// It can be pressed and dragged, and VoiceOver knows it, so nothing is drawn here. The marker keeps the
/// system's colour. The one thing added: at the accessibility text sizes the words no longer fit side by
/// side, so it becomes the system's menu.
/// Not compiled yet. Needs iOS 17 or macOS 14.
extension View {
  func segments() -> some View { modifier(Segments()) }
}

private struct Segments: ViewModifier {
  @Environment(\.dynamicTypeSize) private var textSize

  func body(content: Content) -> some View {
    if textSize.isAccessibilitySize {
      content.pickerStyle(.menu)
    } else {
      content.pickerStyle(.segmented)
    }
  }
}

private enum Span: CaseIterable, Identifiable {
  case day, week, month
  var id: Self { self }

  var title: LocalizedStringKey {
    switch self {
    case .day: "Day"
    case .week: "Week"
    case .month: "Month"
    }
  }
}

#Preview {
  @Previewable @State var span = Span.day

  Picker("Span", selection: $span) {
    ForEach(Span.allCases) { Text($0.title).tag($0) }
  }
  .segments()
  .padding(40)
}
