import SwiftUI

/// The system's search. It places the field, moves it, clears it and closes it, so there is no field
/// of our own: put `.searchable(text:)` on what is searched, inside a `NavigationStack`.
///
/// Not compiled yet. Needs iOS 17 or macOS 14.
struct SearchExample: View {
  private let names = ["Button", "Card", "Code block", "Filter chip", "Table"]
  @State private var query = ""

  private var found: [String] {
    query.isEmpty ? names : names.filter { $0.localizedStandardContains(query) }
  }

  var body: some View {
    NavigationStack {
      List(found, id: \.self) { Text($0) }
        .overlay {
          if found.isEmpty { ContentUnavailableView.search(text: query) }
        }
        .navigationTitle("Library")
    }
    .searchable(text: $query, prompt: "Search")
    .autocorrectionDisabled()
  }
}

#Preview {
  SearchExample()
}
