import SwiftUI

/// Many places in one list, with the system's own sidebar. On iPad and Mac it stands beside the content;
/// on iPhone it is the first screen, and choosing a place pushes it.
///
/// Selection, headings, collapsing and Liquid Glass are the system's.
/// Not compiled yet. Needs iOS 17 or macOS 14.
struct AppSidebar: View {
  private enum Place: Hashable { case library, foundations, part(String) }

  private let groups: [(title: String, parts: [String])] = [
    ("Primitives", ["Search field", "Filter chip", "Button"]),
    ("Components", ["Top bar", "Card", "Table"]),
  ]
  @State private var place: Place? = .library

  var body: some View {
    NavigationSplitView {
      List(selection: $place) {
        Label("Library", systemImage: "square.grid.2x2").tag(Place.library)
        Label("Foundations", systemImage: "ruler").tag(Place.foundations)
        ForEach(groups, id: \.title) { group in
          Section(group.title) {
            ForEach(group.parts, id: \.self) { Text($0).tag(Place.part($0)) }
          }
        }
      }
      .navigationTitle("Library")
    } detail: {
      switch place {
      case .library: Text("Library")
      case .foundations: Text("Foundations")
      case .part(let name): Text(name)
      case nil: ContentUnavailableView("Choose a part", systemImage: "sidebar.left")
      }
    }
  }
}

#Preview {
  AppSidebar()
}
