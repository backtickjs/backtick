import { useState } from "react" with { backtick: "client" };
import { Link, StackActions, NavigationContainer } from "@react-navigation/native" with { backtick: "client" };
import { createNativeStackNavigator } from "@react-navigation/native-stack" with { backtick: "client" };
import data from "./data.json" with { type: "json" };
import { cs } from "@backtickjs/core";

export const Counter = cs`() => $useState(0)`;
