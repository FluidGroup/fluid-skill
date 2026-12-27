import SwiftUI

/// One filter out of several, with how many it finds. It is the system's toggle in its button style:
///
///     ForEach(filters) { filter in
///       FilterChip(filter.name, count: filter.count, isChosen: $chosen.is(filter))
///     }
///
/// Its colour comes from `.tintColor(_:)`, set on it or anywhere above it.
/// Uses the values in DS (foundations page). Not compiled yet. Needs iOS 17 or macOS 14.
struct FilterChip: View {
  let title: LocalizedStringKey
  let count: Int?
  @Binding var isChosen: Bool

  init(_ title: LocalizedStringKey, count: Int? = nil, isChosen: Binding<Bool>) {
    self.title = title
    self.count = count
    self._isChosen = isChosen
  }

  var body: some View {
    Toggle(isOn: $isChosen) {
      HStack(spacing: DS.Space.s4) {
        Text(title)
        if let count {
          Text(count, format: .number).fontWeight(.regular).monospacedDigit()
        }
      }
    }
    .toggleStyle(.button)
    .buttonBorderShape(.capsule)
  }
}

extension Binding where Value: Equatable & Sendable {
  /// On while the value is `other`. Turning it off does nothing, so one is always chosen.
  func `is`(_ other: Value) -> Binding<Bool> {
    Binding<Bool>(get: { wrappedValue == other }, set: { if $0 { wrappedValue = other } })
  }
}

#Preview {
  @Previewable @State var chosen = "All"

  HStack(spacing: DS.Space.s8) {
    ForEach(["All", "Motion", "Press"], id: \.self) { name in
      FilterChip(LocalizedStringKey(name), count: name.count, isChosen: $chosen.is(name))
    }
  }
  .padding(60)
  .tintColor(.blue)
}
