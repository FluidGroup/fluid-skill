import SwiftUI

/// Something live on a plain 4:3 surface, with its name under it:
///
///     Card("Button", detail: "Button, Press", extent: CGSize(width: 79, height: 44)) {
///       Button("Save") {}.actionButton()
///     }
///
/// The content is laid out on 400 x 300 points and scaled as a whole, so a small card and a large view
/// are the same picture. Put it in a `NavigationLink` to open something: a button on it still works.
/// iOS has no card, so this is ours. For plain rows of text, use the system's `List`.
/// Uses the values in DS (foundations page). Not compiled yet. Needs iOS 17 or macOS 14.
struct Card<Content: View>: View {
  /// What the card lies on: the ground of a screen, or a surface itself.
  enum Tone { case ground, surface }

  let title: LocalizedStringKey
  let detail: LocalizedStringKey
  /// The largest size the content ever gets, at the normal text size.
  let extent: CGSize
  let tone: Tone
  @ViewBuilder let content: Content
  @ScaledMetric(relativeTo: .subheadline) private var scale: CGFloat = 1

  init(
    _ title: LocalizedStringKey, detail: LocalizedStringKey, extent: CGSize, tone: Tone = .ground,
    @ViewBuilder content: () -> Content
  ) {
    self.title = title
    self.detail = detail
    self.extent = extent
    self.tone = tone
    self.content = content()
  }

  var body: some View {
    VStack(alignment: .leading, spacing: DS.Space.s12) {
      Rectangle()
        .fill(tone == .ground ? DS.Colors.surface : DS.Colors.fill)
        .aspectRatio(4 / 3, contentMode: .fit)
        .overlay {
          GeometryReader { geometry in
            content
              .fixedSize()
              .scaleEffect(enlargement * geometry.size.width / frame.width)
              .position(x: geometry.size.width / 2, y: geometry.size.height / 2)
          }
        }
        .clipShape(.rect(cornerRadius: DS.Corner.card, style: .continuous))

      ViewThatFits(in: .horizontal) {
        HStack(alignment: .firstTextBaseline, spacing: DS.Space.s16) { words }
        VStack(alignment: .leading, spacing: 0) { words }
      }
      .padding(.horizontal, DS.Space.s4)
    }
  }

  @ViewBuilder private var words: some View {
    Text(title).font(DS.Fonts.strong).foregroundStyle(DS.Colors.ink)
    Spacer(minLength: 0)
    Text(detail).font(DS.Fonts.small).foregroundStyle(DS.Colors.soft)
  }

  private var frame: CGSize { CGSize(width: 400, height: 300) }

  /// At most twice the actual size, and always 28 points inside the frame. With larger text the content
  /// is larger itself, so it is enlarged less and the picture stays whole.
  private var enlargement: CGFloat {
    min(2, (frame.width - 56) / extent.width, (frame.height - 56) / extent.height) / scale
  }
}

#Preview {
  Card("Button", detail: "Button, Press", extent: CGSize(width: 79, height: 44)) {
    Button("Save") {}.actionButton()
  }
  .frame(width: 280)
  .padding(40)
  .background(DS.Colors.ground)
}
