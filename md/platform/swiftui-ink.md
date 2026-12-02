---
name: swiftui-ink
description: SwiftUI starter kit for this style. An adaptive monochrome Ink palette, Geist + Instrument Serif type helpers, InkButtonStyle, PressStyle, the Liquid Glass with fallback pattern, and rules for native-first iOS/macOS apps. Use when starting or restyling any SwiftUI or AppKit app.
---

# SwiftUI · Ink

## Reference captures

- [Ink palette, dark](../../previews/img/loocal-settings-dark.jpg) · Loocal · iOS Simulator
- [Ink palette, light](../../previews/img/loocal-errand-light.jpg) · Loocal · iOS Simulator

Native first. Use system components and materials, then restyle them with a tiny monochrome palette. Add zero third-party packages unless a capability truly needs one (MLX, a codec), and vendor those pinned.

## Palette

```swift
import SwiftUI
import UIKit

/// Monochrome palette. Every colour adapts between light (ink on paper) and dark (paper on ink).
enum Ink {
    static let paper     = adaptive(light: 0xFFFFFF, dark: 0x0A0A0A)  // use 0x000000 for true-OLED screens
    static let primary   = adaptive(light: 0x111111, dark: 0xF4F4F4)
    static let secondary = adaptive(light: 0x6B6B6B, dark: 0x9A9A9A)
    static let tertiary  = adaptive(light: 0x9A9A9A, dark: 0x6B6B6B)
    static let fill      = adaptive(light: 0xF2F2F2, dark: 0x1C1C1C)  // bubbles, selected pill, cards
    static let hairline  = adaptive(light: 0xE8E8E8, dark: 0x262626)

    private static func adaptive(light: UInt32, dark: UInt32) -> Color {
        Color(UIColor { $0.userInterfaceStyle == .dark ? UIColor(hex: dark) : UIColor(hex: light) })
    }
}

private extension UIColor {
    convenience init(hex: UInt32) {
        self.init(red: CGFloat((hex >> 16) & 0xFF) / 255, green: CGFloat((hex >> 8) & 0xFF) / 255, blue: CGFloat(hex & 0xFF) / 255, alpha: 1)
    }
}
```

## Type

```swift
extension Font {
    /// Geist, the interface face (bundled variable font, SIL OFL).
    static func geist(_ size: CGFloat, _ weight: Font.Weight = .regular, relativeTo style: Font.TextStyle = .body) -> Font {
        let name = switch weight {
        case .light, .thin, .ultraLight: "Geist-Light"
        case .medium: "Geist-Medium"
        case .semibold: "Geist-SemiBold"
        case .bold, .heavy, .black: "Geist-Bold"
        default: "Geist-Regular"
        }
        return .custom(name, size: size, relativeTo: style)   // keeps Dynamic Type
    }
    /// Instrument Serif, for display moments only.
    static func serif(_ size: CGFloat, italic: Bool = false, relativeTo style: Font.TextStyle = .largeTitle) -> Font {
        .custom(italic ? "InstrumentSerif-Italic" : "InstrumentSerif-Regular", size: size, relativeTo: style)
    }
    /// Uppercase mono label: pair with `.tracking(size * 0.08)` and `.textCase(.uppercase)`.
    static func label(_ size: CGFloat = 10.5) -> Font { .system(size: size, weight: .medium, design: .monospaced) }
}
```

## Buttons

```swift
/// Primary button: ink capsule with paper text.
struct InkButtonStyle: ButtonStyle {
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.geist(15, .medium)).foregroundStyle(Ink.paper)
            .padding(.horizontal, 20).frame(minHeight: 50).frame(maxWidth: .infinity)
            .background(Ink.primary, in: .capsule)
            .scaleEffect(configuration.isPressed ? 0.97 : 1).opacity(configuration.isPressed ? 0.85 : 1)
            .animation(.snappy(duration: 0.2), value: configuration.isPressed)
    }
}

/// Gentle press for everything else: a small squeeze and dim, released with a spring.
struct PressStyle: ButtonStyle {
    var scale: CGFloat = 0.96
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .scaleEffect(configuration.isPressed ? scale : 1).opacity(configuration.isPressed ? 0.8 : 1)
            .animation(.spring(response: 0.3, dampingFraction: 0.7), value: configuration.isPressed)
    }
}
```

## Liquid Glass with a fallback

```swift
extension View {
    /// Real Liquid Glass on iOS/macOS 26, a system material before that. Never fake glass with blur + white.
    @ViewBuilder func glassCapsule() -> some View {
        if #available(iOS 26, macOS 26, *) { self.glassEffect(.regular.interactive(), in: .capsule) }
        else { self.background(.ultraThinMaterial, in: .capsule).overlay(Capsule().strokeBorder(Ink.hairline)) }
    }
}
```

## Rules

- **Appearance setting**: System / Light / Dark, applied with `.preferredColorScheme`.
- **Section labels**: Geist 13 medium in `Ink.secondary`, sentence case, leading aligned.
- **Corners are continuous** (`RoundedRectangle(cornerRadius:, style: .continuous)`).
- **Shadows only in light mode** and only for floating things: `.shadow(color: .black.opacity(0.05–0.14), radius: 10–14, y: 4–5)`. In dark mode use a hairline instead.
- **Tap to dismiss the keyboard** with a *simultaneous* gesture, so buttons, links, scrolling and text selection keep working. Never put it over a text field.
- **Reduced motion**: check `@Environment(\.accessibilityReduceMotion)` and swap springs for no animation.
- **Widgets and extensions read shared state** through an App Group. They never call the network on their own.
- **Haptics are light** (`.sensoryFeedback(.selection, …)`) and only for real state changes.
- **Demo data**: a `-uiDemo` launch argument loads sample content (never saved), for screenshots and review.
- **AppKit apps**: build with `swift build` + a `scripts/build.sh --install` that signs with the first Apple Development identity, so permissions survive rebuilds.

<sub>Distilled from Loocal's `Theme.swift`, Soma, Peek and Unified.</sub>
