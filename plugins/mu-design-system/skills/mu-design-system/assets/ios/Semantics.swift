import SwiftUI

/// What an action does for the person. How that looks is decided here and nowhere else.
enum ActionMeaning {
  /// What this screen is for. At most one on a screen.
  case primary
  /// Another way on, next to it or on its own.
  case secondary
  /// There when it is looked for, silent otherwise.
  case quiet
  /// Says yes to a question. Return does it too.
  case confirm
  /// Leaves everything as it was. Escape does it too.
  case cancel
  /// Removes something that does not come back. The label says what. In a dialog Return does not press it.
  case destructive

  var kind: ActionButtonKind {
    switch self {
    case .primary, .confirm, .destructive: .filled
    case .secondary, .cancel: .soft
    case .quiet: .plain
    }
  }

  /// VoiceOver, menus and alerts use the role too.
  var role: ButtonRole? {
    switch self {
    case .cancel: .cancel
    case .destructive: .destructive
    default: nil
    }
  }
}

/// Where a control stands: its size and its shape.
enum ControlPlace {
  /// On its own, with room around it.
  case page
  /// In a row with other things: a bar, a list of settings.
  case row
  /// Among other things in a box with corners of its own: a dialog, a form.
  case box
  /// Above content that moves under it.
  case over

  var size: ControlSize {
    switch self {
    case .page: .large
    case .row: .regular
    case .box: .regular
    case .over: .small
    }
  }

  var shape: ButtonBorderShape {
    switch self {
    case .page: .capsule
    case .row: .capsule
    case .box: .roundedRectangle
    case .over: .capsule
    }
  }
}

/// A button that is told what it means:
///
///     ActionButton("Save", action: save)
///     ActionButton("Cancel", .cancel, in: .box, action: close)
///
/// It is the system's button with the properties of `actionButton(_:size:shape:)`. Not compiled yet.
struct ActionButton: View {
  let title: LocalizedStringKey
  let meaning: ActionMeaning
  let place: ControlPlace
  let action: () -> Void

  init(_ title: LocalizedStringKey, _ meaning: ActionMeaning = .primary, in place: ControlPlace = .page, action: @escaping () -> Void) {
    self.title = title
    self.meaning = meaning
    self.place = place
    self.action = action
  }

  var body: some View {
    let button = Button(title, role: meaning.role, action: action)
      .actionButton(place == .over ? .floating : meaning.kind, size: place.size, shape: place.shape)
    switch meaning {
    case .confirm: button.keyboardShortcut(.defaultAction)
    case .cancel: button.keyboardShortcut(.cancelAction)
    default: button
    }
  }
}

extension DS {
  /// Colours by what they say. The ones that follow the tint are in `DS.Tint`, by the same meanings:
  /// emphasis is `\.tintColor`.
  /// onEmphasis is `on`.
  /// emphasisSoft is `fill`.
  /// emphasisText is `ink`.
  /// over is `float`.
  /// overRim is `rim`.
  /// overLine is `edge`.
  enum Meaning {
    /// Read this. Words and icons.
    static let text = Colors.ink
    /// Explains, labels, waits to be filled in.
    static let textSecondary = Colors.soft
    /// Stands back around a highlight, in large text only.
    static let textReceding = Colors.recede
    /// What everything lies on.
    static let background = Colors.ground
    /// Holds things that belong together.
    static let container = Colors.surface
    /// A container inside a container.
    static let containerInner = Colors.fill
    /// Can be pressed, chosen or typed in.
    static let control = Colors.fill
    /// The one chosen among its neighbours. Quiet: words and icons on it keep their colour.
    static let selection = Colors.lift
    /// Two things, not one.
    static let separator = Colors.line
    /// What an emphasised figure is measured against.
    static let comparison = Colors.line
    /// The keyboard is here.
    static let focus = Colors.ink
    /// Not now.
    static let disabled = Colors.fill
    /// Words and icons on what is disabled.
    static let onDisabled = Colors.soft
    /// Words and icons on what floats.
    static let onOver = Colors.onFloat
  }
}
