import SwiftUI

/// A row of filters, one on at a time. Each is the system's toggle in its button style:
///
///     FilterChips([.init("All", value: .all, count: 12), .init("Motion", value: .motion, count: 5)], selection: $filter)
///
/// Colour comes from `.tintColor(_:)`, set on it or anywhere above it. On a phone the row scrolls sideways.
/// Uses the values in DS (foundations page). Not compiled yet. Needs iOS 17 or macOS 14.
struct FilterChips<Value: Hashable & Sendable>: View {
  struct Filter: Identifiable {
    let title: LocalizedStringKey
    let value: Value
    let count: Int?
    var id: Value { value }

    init(_ title: LocalizedStringKey, value: Value, count: Int? = nil) {
      self.title = title
      self.value = value
      self.count = count
    }
  }

  let filters: [Filter]
  @Binding var selection: Value

  init(_ filters: [Filter], selection: Binding<Value>) {
    self.filters = filters
    self._selection = selection
  }

  var body: some View {
    ScrollView(.horizontal) {
      HStack(spacing: DS.Space.s4) {
        ForEach(filters) { filter in
          Toggle(isOn: $selection.is(filter.value)) {
            HStack(spacing: DS.Space.s8) {
              Text(filter.title)
              if let count = filter.count {
                Text(count, format: .number).fontWeight(.regular).monospacedDigit()
              }
            }
          }
        }
      }
      .toggleStyle(.button)
      .buttonBorderShape(.capsule)
    }
    .scrollIndicators(.hidden)
  }
}

extension Binding where Value: Equatable & Sendable {
  /// On while the value is `other`. Turning it off does nothing, so one is always on.
  func `is`(_ other: Value) -> Binding<Bool> {
    Binding<Bool>(get: { wrappedValue == other }, set: { if $0 { wrappedValue = other } })
  }
}

#Preview {
  @Previewable @State var filter = "All"

  FilterChips([.init("All", value: "All", count: 12), .init("Motion", value: "Motion", count: 5)], selection: $filter)
    .padding(40)
    .tintColor(.blue)
}
