import SwiftUI

/// Places to go and a search, with the system's own tabs. On iPhone they stand at the bottom, on iPad at
/// the top or in a sidebar, and the search tab stands apart from the others.
///
/// No background or colour of our own is put behind them: on iOS 26 they are Liquid Glass.
/// Not compiled yet. Needs iOS 18 or macOS 15, and Xcode 26.
struct AppTabs: View {
  private enum Place { case library, foundations, search }

  @State private var place = Place.library
  @State private var query = ""

  var body: some View {
    TabView(selection: $place) {
      Tab("Library", systemImage: "square.grid.2x2", value: Place.library) {
        screen("Library")
      }
      Tab("Foundations", systemImage: "ruler", value: Place.foundations) {
        screen("Foundations")
      }
      Tab(value: Place.search, role: .search) {
        screen("Search").searchable(text: $query)
      }
    }
    .tabViewStyle(.sidebarAdaptable)
    .barStepsBack()
  }

  private func screen(_ title: LocalizedStringKey) -> some View {
    NavigationStack {
      List(0..<40, id: \.self) { Text($0, format: .number) }
        .navigationTitle(title)
    }
  }
}

private extension View {
  /// From iOS 26 the tabs shrink while the reader scrolls down.
  @ViewBuilder func barStepsBack() -> some View {
    #if os(iOS)
    if #available(iOS 26, *) { tabBarMinimizeBehavior(.onScrollDown) } else { self }
    #else
    self
    #endif
  }
}

#Preview {
  AppTabs()
}
