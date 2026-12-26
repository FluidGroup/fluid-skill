import SwiftUI

struct Recording: Identifiable {
  enum Upload { case done, failed }

  let id: Int
  let title: String
  let date: Date
  let duration: TimeInterval
  let folder: String
  var upload: Upload
}

struct RecordingStats {
  let recordings: [Recording]

  var totalDuration: TimeInterval { recordings.map(\.duration).reduce(0, +) }
  var averageDuration: TimeInterval { recordings.isEmpty ? 0 : totalDuration / Double(recordings.count) }
}

struct StatTile: View {
  let symbol: String
  let value: String
  let caption: String

  var body: some View {
    VStack(spacing: 4) {
      Image(systemName: symbol).foregroundStyle(.purple)
      Text(value).font(.title3.bold())
      Text(caption).font(.caption2).foregroundStyle(.secondary)
    }
    .frame(maxWidth: .infinity)
    .padding(12)
    .background(.background, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
    .overlay(RoundedRectangle(cornerRadius: 12, style: .continuous).stroke(.purple.opacity(0.3)))
  }
}

struct RecordingsHomeView: View {
  @State private var recordings: [Recording]
  @State private var pendingDelete: Recording?
  @AppStorage("uploadsOverCellular") private var uploadsOverCellular = false

  let open: (Recording) -> Void
  let record: () -> Void
  let retryUpload: (Recording) -> Void

  init(
    recordings: [Recording],
    open: @escaping (Recording) -> Void,
    record: @escaping () -> Void,
    retryUpload: @escaping (Recording) -> Void
  ) {
    _recordings = State(initialValue: recordings)
    self.open = open
    self.record = record
    self.retryUpload = retryUpload
  }

  private var stats: RecordingStats { RecordingStats(recordings: recordings) }

  var body: some View {
    ScrollView {
      VStack(alignment: .leading, spacing: 24) {
        hero
        statTiles
        library
        settings
      }
      .padding(16)
    }
    .navigationTitle("Recordings")
    .confirmationDialog(
      "Delete Recording?",
      isPresented: Binding(get: { pendingDelete != nil }, set: { if !$0 { pendingDelete = nil } }),
      presenting: pendingDelete
    ) { recording in
      Button("Delete Recording", role: .destructive) {
        recordings.removeAll { $0.id == recording.id }
      }
    } message: { _ in
      Text("The audio is removed from all your devices. This cannot be undone.")
    }
  }

  private var hero: some View {
    VStack(alignment: .leading, spacing: 8) {
      Text("01 — YOUR LIBRARY")
        .font(.caption.bold())
        .textCase(.uppercase)
        .foregroundStyle(.purple)
      Text("✨ Your voice, not just recorded, but remembered")
        .font(.title.bold())
      Text("Welcome back! This is your home for every recording. Tap a recording to open it, or start a new one with the button below.")
        .font(.subheadline)
        .foregroundStyle(.secondary)
      Button(action: record) {
        Label("Get Started", systemImage: "sparkles")
          .frame(maxWidth: .infinity)
      }
      .buttonStyle(.borderedProminent)
      .controlSize(.large)
      Text("Trusted by 12,000+ creators")
        .font(.caption)
        .foregroundStyle(.secondary)
    }
    .padding(16)
    .background(
      LinearGradient(colors: [.purple.opacity(0.25), .blue.opacity(0.15)], startPoint: .topLeading, endPoint: .bottomTrailing),
      in: RoundedRectangle(cornerRadius: 24, style: .continuous)
    )
  }

  private var statTiles: some View {
    HStack(spacing: 8) {
      StatTile(symbol: "waveform", value: "\(recordings.count)", caption: "Recordings")
      StatTile(symbol: "clock", value: Self.format(stats.totalDuration), caption: "Total time")
      StatTile(symbol: "chart.bar", value: Self.format(stats.averageDuration), caption: "Average")
    }
  }

  private var library: some View {
    VStack(alignment: .leading, spacing: 12) {
      Text("🎙️ All Recordings (\(recordings.count))").font(.headline)
      Text("Here you can see all of your recordings, sorted by date.")
        .font(.caption)
        .foregroundStyle(.secondary)
      ForEach(recordings) { recording in
        row(recording)
      }
    }
    .padding(16)
    .background(.background.secondary, in: RoundedRectangle(cornerRadius: 24, style: .continuous))
    .overlay(RoundedRectangle(cornerRadius: 24, style: .continuous).stroke(.quaternary))
  }

  private func row(_ recording: Recording) -> some View {
    Button { open(recording) } label: {
      HStack(spacing: 12) {
        Rectangle().fill(.purple).frame(width: 4)
        VStack(alignment: .leading, spacing: 4) {
          Text(recording.title).font(.headline)
          Text("\(recording.date.formatted(date: .abbreviated, time: .shortened)) · \(Self.format(recording.duration)) · \(recording.folder)")
            .font(.caption)
            .foregroundStyle(.secondary)
          HStack(spacing: 4) {
            badge("Audio", color: .blue)
            badge(recording.folder, color: .purple)
            switch recording.upload {
            case .done: badge("Uploaded", color: .green)
            case .failed: badge("Upload failed", color: .red)
            }
          }
        }
        Spacer()
        if recording.upload == .failed {
          Button("Submit") { retryUpload(recording) }
            .buttonStyle(.bordered)
        }
      }
      .padding(12)
      .background(.background, in: RoundedRectangle(cornerRadius: 16, style: .continuous))
      .overlay(RoundedRectangle(cornerRadius: 16, style: .continuous).stroke(.quaternary))
    }
    .buttonStyle(.plain)
    .contextMenu {
      Button("Delete Recording", systemImage: "trash", role: .destructive) { pendingDelete = recording }
    }
  }

  private var settings: some View {
    VStack(alignment: .leading, spacing: 4) {
      Toggle("Upload over cellular", isOn: $uploadsOverCellular)
      Text("Use this switch to turn uploading over cellular on or off.")
        .font(.caption)
        .foregroundStyle(.secondary)
    }
    .padding(16)
    .background(.background.secondary, in: RoundedRectangle(cornerRadius: 16, style: .continuous))
  }

  private func badge(_ text: String, color: Color) -> some View {
    Text(text)
      .font(.caption2.bold())
      .padding(.horizontal, 8)
      .padding(.vertical, 4)
      .background(color.opacity(0.15), in: Capsule())
      .foregroundStyle(color)
  }

  private static func format(_ duration: TimeInterval) -> String {
    Duration.seconds(duration).formatted(.time(pattern: .minuteSecond))
  }
}

#Preview {
  NavigationStack {
    RecordingsHomeView(
      recordings: [
        Recording(id: 0, title: "Standup", date: .now, duration: 540, folder: "Work", upload: .done),
        Recording(id: 1, title: "Melody idea", date: .now.addingTimeInterval(-86_400), duration: 42, folder: "Music", upload: .failed),
        Recording(id: 2, title: "Interview", date: .now.addingTimeInterval(-172_800), duration: 1_860, folder: "Work", upload: .done),
      ],
      open: { _ in },
      record: {},
      retryUpload: { _ in }
    )
  }
}
