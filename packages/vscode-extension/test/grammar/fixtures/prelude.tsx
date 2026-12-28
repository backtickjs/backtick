const cs = prelude`
  import { useState, type FC } from "react";
  import type { ViewProps } from "react-native"; // a comment
  import {
    Text,
    View as Box,
  } from "react-native";
  import * as Haptics from "expo-haptics"
  import Icon from "@expo/vector-icons";
`;
const Counter = cs`() => useState($start)`;
