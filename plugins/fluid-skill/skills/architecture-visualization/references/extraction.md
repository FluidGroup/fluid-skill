# Extracting a board from Swift

The board is only as true as the extraction. Read the declarations themselves;
don't reconstruct them from names or memory. When the scope is large, list the
files first, then read each type's declaration and its extensions.

## What becomes a card

- Every `class`, `struct`, `enum`, `actor` and `protocol` in scope that the
  question needs. Value types that only hold primitives can stay as text in a
  property's type instead of becoming cards, unless the user cares about them.
- Name every card after its module, then `::`, then the type: `PodcastKit::Player`.
  Use the module the type is declared in (the SwiftPM target or framework), even
  when the board covers only one module.
- Nested types get their own card under their full dotted name:
  `PodcastKit::Player.State`, not `State`. Write the parent's property type the same way (`Player.State`)
  so it resolves, even if the code writes `State` inside `Player`.
- A type from outside the scope (Foundation, a dependency, another module) stays
  text in the property's type. Add it as a card when the question runs through
  it, such as a shared `URLSession` or a client from another module that holds
  an in-scope type back. Go one level: give that card the properties that lead
  back into the scope, not its whole graph, and say in its `note` that it lives
  elsewhere and that its other holders are not on the board.
- `final`, `@MainActor`, `@Observable`, `Sendable` and similar attributes are not
  part of the format. Mention one in the `note` when it matters to the question.

## What becomes a row

Only stored state. For each type, in declaration order:

| Code | Row |
| --- | --- |
| `let x: T` / `var x: T` | `"mod": "let"` / `"var"`, `"type": "T"` |
| `weak var x: T?` | `"mod": "weak var"` |
| `unowned let x: T` / `unowned var x: T` | `"mod": "unowned let"` |
| `lazy var x = T()` | `"mod": "var"` with the inferred type |
| `var x: T { didSet { … } }`, `willSet` | stored: `"mod": "var"` |
| `@State var x: T`, `@Published var x: T`, other property wrappers | the declared type, `"mod": "var"` (or `let`) as written |
| `private` / `fileprivate` | `"private": true` |
| `private(set) var x: T` | not private: the property is readable; `"mod": "var"` |
| `case idle` | `"mod": "case"`, `"type": ""` |
| `case playing(Episode)` | `"mod": "case"`, `"type": "Episode"` |
| `case paused(Episode, at: TimeInterval)` | `"mod": "case"`, `"type": "Episode, at: TimeInterval"` |
| protocol `var x: T { get }` | a row with `"mod": "var"` |
| `var make: (A) throws -> B` | the signature as written; it draws no arrow, so put what the closure captures in the `note` |

Leave out:

- Computed properties, methods, initializers and `static` members. A
  `static let shared` is ownership the board can't draw; put it in the type's
  `note` (`Singleton: AppModel.shared`).
- Properties that only hold primitives or Foundation values, when the type has
  many of them and the question is about ownership. Keep at least one or two so
  the card reads as the real type.
- Properties that exist only in `#if DEBUG` or for tests (`_test_` members,
  mocks), unless the question is about them.

Macros such as `@Observable` rewrite stored properties into backing storage;
write the properties as declared in the source, not the generated storage.

## Writing types so they resolve

A property references a card when a word in its type matches the card's full
name, or its last component when exactly one card has that last component.

- Write types as the code does, with optionals, collections and generics:
  `[Episode.ID: Episode]`, `Task<URL, any Error>`, `(any PlayerDelegate)?`. The
  module may stay off a property's type; add it (`PodcastKit::Episode`) only when
  two modules on the board have a type of that name.
- Qualify nested names when two cards share a last component: `Player.State`
  and `Router.State` must be written in full everywhere.
- A type alias resolves only if its name is a card. Write the underlying type
  when that is what the question is about, and mention the alias in the `note`.
- A generic parameter (`T`, `Element`) never resolves. If the concrete type
  matters, write it.
- A type string should name a card only when the property holds an instance of
  it. A phantom type (`Identifier<SessionEntry>`), a metatype (`Episode.Type`)
  or a key path (`KeyPath<Episode, String>`) mentions a card without holding it:
  write the alias or the outer name (`SessionIdentity`) so it does not resolve.

## What the board can't see

Look for these while reading and report them, in the type's `note` and in your
reply, because they change the answer to "who holds whom":

- Closures stored in properties that capture `self` strongly
  (`var onChange: (() -> Void)?` assigned with `{ self.update() }`).
- `Task { }` and `Task.detached { }` stored or not, which hold what they capture
  until they finish.
- Notification, Combine and observation tokens (`AnyCancellable`,
  `NSObjectProtocol` observers) whose closures capture the owner.
- Singletons and environment objects reached globally rather than through a
  stored property, and static registries.
- Paths through types you left off the board, such as an API client whose
  middleware holds an in-scope authentication object.
- Delegates declared `var` instead of `weak var`.

## Source and language

- `source`: the path you read, the commit (`git rev-parse --short HEAD`), and the
  date, such as `Sources/Feature at 1a2b3c4, 2026-12-07`. Note uncommitted
  changes if the working tree had any.
- `lang`: `ja` when the user writes in Japanese; `en` otherwise. It sets the
  page's interface and the exported prompt's language. Write `title` and the
  notes in the user's language too; type and property names stay as in the code.
- `title`: what the board answers, such as `Recording: who owns the session`.
