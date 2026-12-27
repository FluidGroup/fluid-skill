import SwiftUI

/// Short facts side by side: the system's table where there is room, its list where there is not.
///
///     FactTable(facts: values)
///
/// Lines, selection, column widths and text sizes are the system's. What is set is which column steps back.
/// Not compiled yet. Needs iOS 17 or macOS 14.
struct Fact: Identifiable {
  let name: String
  let value: String
  let basis: String
  var id: String { name }
}

struct FactTable: View {
  let facts: [Fact]

  #if os(iOS)
  @Environment(\.horizontalSizeClass) private var width
  private var isNarrow: Bool { width == .compact }
  #else
  private let isNarrow = false
  #endif

  var body: some View {
    if isNarrow {
      List(facts) { fact in
        LabeledContent {
          Text(fact.value)
        } label: {
          Text(fact.name)
          Text(fact.basis) // the system shows the second line smaller and quieter
        }
      }
    } else {
      Table(facts) {
        TableColumn("Part", value: \.name)
        TableColumn("Value", value: \.value)
        TableColumn("Basis") { Text($0.basis).foregroundStyle(.secondary) }
      }
    }
  }
}

#Preview {
  FactTable(facts: [
    Fact(name: "Height", value: "44 pt", basis: "Foundations"),
    Fact(name: "Side padding", value: "24 pt", basis: "Foundations"),
    Fact(name: "Pressed", value: "97%", basis: "Chosen"),
  ])
}
