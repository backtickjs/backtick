import { cs } from "@backtickjs/core";
import { Image } from "expo-image" with { backtick: "client" };
import { SymbolView } from "expo-symbols" with { backtick: "client" };
import { Platform, ScrollView } from "react-native" with { backtick: "client" };
import { useSafeAreaInsets } from "react-native-safe-area-context" with {
  backtick: "client",
};
import {
  Collapsible,
  ExternalLink,
  ThemedText,
  ThemedView,
  WebBadge,
} from "./components.js";
import { BottomTabInset, MaxContentWidth, Spacing, useTheme } from "./theme.js";

const Screen = cs`(props: { origin: string }) => {
  const safeArea = $useSafeAreaInsets();
  const insets = {
    ...safeArea,
    bottom: safeArea.bottom + $BottomTabInset + $Spacing.three,
  };
  const theme = $useTheme();
  const platformPadding = $Platform.select({
    android: {
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
      paddingBottom: insets.bottom,
    },
    web: { paddingTop: $Spacing.six, paddingBottom: $Spacing.four },
  });
  return (
    <$ScrollView
      style={{ flex: 1, backgroundColor: theme.background }}
      contentInset={insets}
      contentContainerStyle={[
        { flexDirection: "row", justifyContent: "center" },
        platformPadding,
      ]}
    >
      <$ThemedView style={{ maxWidth: $MaxContentWidth, flexGrow: 1 }}>
        <$ThemedView
          style={{
            gap: $Spacing.three,
            alignItems: "center",
            paddingHorizontal: $Spacing.four,
            paddingVertical: $Spacing.six,
          }}
        >
          <$ThemedText type="subtitle">Explore</$ThemedText>
          <$ThemedText
            themeColor="textSecondary"
            style={{ textAlign: "center" }}
          >
            {"This starter app includes example\ncode to help you get started."}
          </$ThemedText>
          <$ExternalLink href="https://backtickjs.dev/docs/">
            <$ThemedView
              type="backgroundElement"
              style={{
                flexDirection: "row",
                paddingHorizontal: $Spacing.four,
                paddingVertical: $Spacing.two,
                borderRadius: $Spacing.five,
                justifyContent: "center",
                gap: $Spacing.one,
                alignItems: "center",
              }}
            >
              <$ThemedText type="link">Backtick.js documentation</$ThemedText>
              <$SymbolView
                tintColor={theme.text}
                name={{
                  ios: "arrow.up.right.square",
                  android: "link",
                  web: "link",
                }}
                size={12}
              />
            </$ThemedView>
          </$ExternalLink>
        </$ThemedView>

        <$ThemedView
          style={{
            gap: $Spacing.five,
            paddingHorizontal: $Spacing.four,
            paddingTop: $Spacing.three,
          }}
        >
          <$Collapsible title="Server-driven screens">
            <$ThemedText type="small">
              Every screen comes from your server:{" "}
              <$ThemedText type="code">server/home.tsx</$ThemedText> and{" "}
              <$ThemedText type="code">server/explore.tsx</$ThemedText>
            </$ThemedText>
            <$ThemedText type="small">
              The tabs are set up in{" "}
              <$ThemedText type="code">server/navigator.tsx</$ThemedText>, and
              each route in{" "}
              <$ThemedText type="code">server/index.tsx</$ThemedText>.
            </$ThemedText>
            <$ExternalLink href="https://backtickjs.dev/docs/">
              <$ThemedText type="linkPrimary">Learn more</$ThemedText>
            </$ExternalLink>
          </$Collapsible>

          <$Collapsible title="Android, iOS, and web support">
            <$ThemedView
              type="backgroundElement"
              style={{ alignItems: "center" }}
            >
              <$ThemedText type="small">
                You can open this project on Android, iOS, and the web. To open
                the web version, press{" "}
                <$ThemedText type="smallBold">w</$ThemedText> in the terminal
                running this project.
              </$ThemedText>
              <$Image
                source={{ uri: props.origin + "/assets/tutorial-web.png" }}
                style={{
                  width: "100%",
                  aspectRatio: 296 / 171,
                  borderRadius: $Spacing.three,
                  marginTop: $Spacing.two,
                }}
              />
            </$ThemedView>
          </$Collapsible>

          <$Collapsible title="Images">
            <$ThemedText type="small">
              Images come from your server too: it serves{" "}
              <$ThemedText type="code">server/assets/</$ThemedText>.
            </$ThemedText>
            <$Image
              source={{ uri: props.origin + "/assets/react-logo@3x.png" }}
              style={{ width: 100, height: 100, alignSelf: "center" }}
            />
            <$ExternalLink href="https://reactnative.dev/docs/images">
              <$ThemedText type="linkPrimary">Learn more</$ThemedText>
            </$ExternalLink>
          </$Collapsible>

          <$Collapsible title="Light and dark mode components">
            <$ThemedText type="small">
              This template has light and dark mode support. The{" "}
              <$ThemedText type="code">useColorScheme()</$ThemedText> hook lets
              you inspect what the user's current color scheme is, and so you
              can adjust UI colors accordingly.
            </$ThemedText>
            <$ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
              <$ThemedText type="linkPrimary">Learn more</$ThemedText>
            </$ExternalLink>
          </$Collapsible>

          <$Collapsible title="Animations">
            <$ThemedText type="small">
              This template includes an example of an animated component. The{" "}
              <$ThemedText type="code">Collapsible</$ThemedText> component uses{" "}
              <$ThemedText type="code">react-native-reanimated</$ThemedText> to
              animate opening this hint.
            </$ThemedText>
          </$Collapsible>
        </$ThemedView>
        {$Platform.OS === "web" ? <$WebBadge origin={props.origin} /> : null}
      </$ThemedView>
    </$ScrollView>
  );
}`;

export function Explore({ origin }: { origin: string }) {
  return cs`<$Screen origin={$origin} />`;
}
