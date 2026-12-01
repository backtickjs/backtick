import { cs } from "@backtickjs/core";
import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native" with { backtick: "client" };
import { Spacing } from "../constants/theme.js";
import { ThemedText } from "./ThemedText.js";
import { ThemedView } from "./ThemedView.js";

const styles = cs`$StyleSheet.create({
  stepRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: $Spacing.two,
  },
  codeSnippet: {
    flexShrink: 1,
    borderRadius: $Spacing.two,
    paddingVertical: $Spacing.half,
    paddingHorizontal: $Spacing.two,
  },
})`;

// A row of the home screen's card: what to do, and where.
export const HintRow = cs`(props: { title: string; hint: ReactNode }) => (
  <$View style={$styles.stepRow}>
    <$ThemedText type="small">{props.title}</$ThemedText>
    <$ThemedView type="backgroundSelected" style={$styles.codeSnippet}>
      <$ThemedText themeColor="textSecondary">{props.hint}</$ThemedText>
    </$ThemedView>
  </$View>
)`;
