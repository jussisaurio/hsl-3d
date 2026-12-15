import Foundation

let info = ProcessInfo.processInfo
func state() -> String {
  switch info.thermalState {
  case .nominal: return "nominal"
  case .fair: return "fair"
  case .serious: return "serious"
  case .critical: return "critical"
  @unknown default: return "unknown"
  }
}
func sample() {
  print(Int64(Date().timeIntervalSince1970 * 1000),state(),info.isLowPowerModeEnabled ? "low" : "normal",separator:",")
  fflush(stdout)
}
let token = NotificationCenter.default.addObserver(forName: ProcessInfo.thermalStateDidChangeNotification, object: nil, queue: .main) { _ in
  sample()
}
while true {
  sample()
  RunLoop.current.run(until: Date().addingTimeInterval(5))
}
