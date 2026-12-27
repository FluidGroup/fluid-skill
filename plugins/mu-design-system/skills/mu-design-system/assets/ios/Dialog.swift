import SwiftUI

/// The system's alert, with its own shape, buttons and motion:
///
///     Button("Quit", action: { asks = true })
///       .quitQuestion(isPresented: $asks, always: $always, quit: quit)
///
/// Nothing is drawn here. The system rounds the buttons to suit its alert, so no shape is set.
/// The roles do the rest: `.cancel` answers to Escape, and `.keyboardShortcut(.defaultAction)` marks
/// the answer that Return gives. An answer that removes something for good gets `role: .destructive`
/// and never that shortcut, so it is not the default. On the Mac an answer that stands apart is the system's checkbox.
/// Not compiled yet. Needs iOS 17 or macOS 14.
extension View {
  func quitQuestion(isPresented: Binding<Bool>, always: Binding<Bool>, quit: @escaping () -> Void) -> some View {
    alert("Quit Loaf?", isPresented: isPresented) {
      Button("Quit", action: quit).keyboardShortcut(.defaultAction)
      Button("Cancel", role: .cancel) {}
    } message: {
      Text("A timer is still running.")
    }
    .dialogSuppressionToggle("Always quit", isSuppressed: always)
  }
}

#Preview {
  @Previewable @State var asks = false
  @Previewable @State var always = false

  Button("Quit") { asks = true }
    .actionButton()
    .quitQuestion(isPresented: $asks, always: $always) {}
    .padding(60)
}
