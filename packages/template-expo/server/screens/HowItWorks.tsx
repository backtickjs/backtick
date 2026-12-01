import { cs } from "@backtickjs/core";
import type { ReactNode } from "react";
import { ThemedText } from "../components/ThemedText.js";
import { ThemedView } from "../components/ThemedView.js";
import { useEffect, useState } from "react" with { backtick: "client" };
import {
  Animated,
  ScrollView,
  StyleSheet,
  View,
} from "react-native" with { backtick: "client" };

const styles = cs`$StyleSheet.create({
  page: {
    flex: 1,
  },
  screen: { padding: 20, gap: 14 },
  fact: { padding: 20, gap: 10, borderRadius: 24 },
  heading: { flexDirection: "row", alignItems: "center", gap: 12 },
  step: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#208AEF",
  },
  code: { padding: 12, borderRadius: 12, marginTop: 4 },
})`;

// What to know first, each with the file it's about and a line from it.
const steps = [
  {
    title: "Each route on your server is a screen",
    text: "server/index.tsx sends this screen, and server/screens/Navigator.tsx opens it from Home.",
    code: "render(c.req.raw, <HowItWorks />)",
  },
  {
    title: "Code in cs`…` runs on the phone",
    text: "Everything outside it runs on your server, and server components run once per request. Inside it, ${…} runs on your server first.",
    code: "const Counter = cs`() => { … }`;",
  },
  {
    title: "$ puts a value into client code",
    text: "In server/screens/Home.tsx, $origin is a server value, $useState a client import and $styles a cs value, all used on the phone.",
    code: '$origin + "/assets/logo.png"',
  },
  {
    title: "Client imports come from the app",
    text: 'An import marked backtick: "client" loads from client/runtime.ts on the phone. Adding a package there needs a new version of the app.',
    code: 'with { backtick: "client" }',
  },
  {
    title: "Deploying your server updates screens",
    text: "Set your server's URL in client/runtime.ts. After a deploy, phones get the new screens the next time the app loads them, with no store release.",
    code: '"https://api.yourapp.com"',
  },
];

// Fades and slides its children in, after the cards before it.
const Appear = cs`(props: { index: number; children: ReactNode }) => {
  const [progress] = $useState(() => new $Animated.Value(0));
  $useEffect(() => {
    $Animated
      .timing(progress, {
        toValue: 1,
        duration: 400,
        delay: props.index * 90,
        useNativeDriver: true,
      })
      .start();
  }, [progress, props.index]);
  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [24, 0],
  });
  return (
    <$Animated.View style={{ opacity: progress, transform: [{ translateY }] }}>
      {props.children}
    </$Animated.View>
  );
}`;

// A server component: it runs on your server, once per fact.
function Fact(props: {
  index: number;
  title: string;
  text: string;
  code: string;
}) {
  const step = String(props.index + 1);
  return cs`(
    <$Appear index={$props.index}>
      <$ThemedView type="backgroundElement" style={$styles.fact}>
        <$View style={$styles.heading}>
          <$View style={$styles.step}>
            <$ThemedText type="small" style={{ color: "white" }}>
              {$step}
            </$ThemedText>
          </$View>
          <$ThemedText type="heading" style={{ flex: 1 }}>
            {$props.title}
          </$ThemedText>
        </$View>
        <$ThemedText type="small" color="textSecondary">
          {$props.text}
        </$ThemedText>
        <$ThemedView style={$styles.code}>
          <$ThemedText type="code">{$props.code}</$ThemedText>
        </$ThemedView>
      </$ThemedView>
    </$Appear>
  )`;
}

export function HowItWorks() {
  const facts = steps.map((step, index) => (
    <Fact key={step.title} index={index} {...step} />
  ));
  return cs`(
    <$ThemedView style={$styles.page}>
      <$ScrollView contentContainerStyle={$styles.screen}>{$facts}</$ScrollView>
    </$ThemedView>
  )`;
}
