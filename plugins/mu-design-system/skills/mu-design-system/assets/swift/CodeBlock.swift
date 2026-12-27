import SwiftUI

/// Code to take away, with a button that copies all of it:
///
///     CodeBlock("In SwiftUI", code: source)
///
/// iOS has no code block, so the surface is ours; the button, the scrolling and the selection are the system's.
/// Uses the values in DS (foundations page). Not compiled yet. Needs iOS 17 or macOS 14.
struct CodeBlock: View {
  /// What the block lies on: the ground of a screen, or a surface itself.
  enum Tone { case ground, surface }

  let note: LocalizedStringKey
  let code: String
  let tone: Tone

  @State private var copies = 0
  @State private var isCopied = false

  init(_ note: LocalizedStringKey, code: String, tone: Tone = .ground) {
    self.note = note
    self.code = code
    self.tone = tone
  }

  var body: some View {
    VStack(spacing: DS.Space.s12) {
      ViewThatFits(in: .horizontal) {
        HStack(spacing: DS.Space.s16) { head }
        VStack(alignment: .leading, spacing: DS.Space.s8) { head }
      }
      ScrollView([.horizontal, .vertical]) {
        Text(verbatim: code)
          .font(.system(.footnote, design: .monospaced))
          .lineSpacing(5)
          .foregroundStyle(DS.Colors.ink)
          .textSelection(.enabled)
          .fixedSize()
          .padding(DS.Space.s24)
      }
      .scrollBounceBehavior(.basedOnSize, axes: [.horizontal, .vertical])
      .frame(maxHeight: 480)
      .fixedSize(horizontal: false, vertical: true)
      .background(tone == .ground ? DS.Colors.surface : DS.Colors.fill, in: .rect(cornerRadius: DS.Corner.medium, style: .continuous))
      .clipShape(.rect(cornerRadius: DS.Corner.medium, style: .continuous))
    }
    .task(id: copies) {
      guard copies > 0 else { return }
      isCopied = true
      try? await Task.sleep(for: .seconds(1.6))
      if !Task.isCancelled { isCopied = false }
    }
  }

  @ViewBuilder private var head: some View {
    Text(note).font(DS.Fonts.small).foregroundStyle(DS.Colors.soft).frame(maxWidth: .infinity, alignment: .leading)
    Button(isCopied ? "Copied" : "Copy", action: copy).actionButton(.soft, size: .regular)
  }

  private func copy() {
    #if canImport(UIKit)
    UIPasteboard.general.string = code
    #else
    NSPasteboard.general.clearContents()
    NSPasteboard.general.setString(code, forType: .string)
    #endif
    copies += 1
  }
}

#Preview {
  CodeBlock("In SwiftUI", code: "Button(\"Save\", action: save)\n  .actionButton()")
    .frame(width: 344)
    .padding(40)
    .background(DS.Colors.ground)
}
