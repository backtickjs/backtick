import { cs } from "@backtickjs/core";
import { useColors } from "./look.js";
import { assistants } from "./assistants.js";
import type { Assistant } from "./assistants.js";
import { Button } from "./Button.js";
import { sheetStyles } from "./Sheet.js";
import { Pulse } from "./Skeleton.js";
import { useNavigation } from "@react-navigation/native" with { backtick: "client" };
import { useState } from "react" with { backtick: "client" };
import {
  Linking,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native" with { backtick: "client" };

const styles = cs`$StyleSheet.create({
  idea: {
    flexShrink: 1,
    minHeight: 120,
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginTop: 16,
    marginBottom: 18,
    fontSize: 17,
    lineHeight: 24,
    textAlignVertical: "top",
  },
  note: { fontSize: 13, lineHeight: 19, textAlign: "center", marginTop: 4 },
})`;

// Under the sheet's button, loaded or not.
const note = "Opens a new chat with what you wrote.";

// What to ask the assistant: a new app, or a change to one.
export type Ask = { title: string; placeholder: string; prompt: string };

// An app made or changed by the user's assistant: a new chat there, the
// prompt written in and not yet sent. It names Backtick (and the app, for a
// change), so the assistant uses Backtick rather than answering in text. The
// card's Open in Backtick brings the app back here. A sheet's contents: the
// navigator draws the sheet.
export const AskSheet = cs`(props: { ask: Ask; assistant: Assistant }) => {
  const { ask: what, assistant } = props;
  const navigation = $useNavigation();
  const { name, chat } = $assistants[assistant];
  const colors = $useColors();
  const [idea, setIdea] = $useState("");
  const ready = idea.trim().length > 0;
  return (
    <>
      <$Text style={[$sheetStyles.sheetTitle, { color: colors.ink }]}>
        {what.title}
      </$Text>
      <$TextInput
        value={idea}
        onChangeText={setIdea}
        placeholder={what.placeholder}
        placeholderTextColor={colors.muted}
        multiline
        style={[
          $styles.idea,
          {
            color: colors.ink,
            borderColor: colors.line,
            backgroundColor: colors.wash,
          },
        ]}
      />
      <$Button
        label={"Ask " + name}
        kind="filled"
        disabled={!ready}
        onPress={() => {
          navigation.goBack();
          $Linking.openURL(
            chat + encodeURIComponent(what.prompt + idea.trim()),
          );
        }}
      />
      <$Text style={[$styles.note, { color: colors.muted }]}>{$note}</$Text>
    </>
  );
}`;

// The sheet as it loads, drawn on the phone while its contents are fetched:
// its title and note, known already, and between them the same field and
// button, from the same styles, blank.
export const AskSkeleton = cs`(props: { title: string }) => {
  const colors = $useColors();
  return (
    <>
      <$Text style={[$sheetStyles.sheetTitle, { color: colors.ink }]}>
        {props.title}
      </$Text>
      <$Pulse>
        <$View
          style={[
            $styles.idea,
            { borderColor: colors.line, backgroundColor: colors.wash },
          ]}
        />
        <$Button label=" " kind="filled" disabled onPress={() => {}} />
      </$Pulse>
      <$Text style={[$styles.note, { color: colors.muted }]}>{$note}</$Text>
    </>
  );
}`;
