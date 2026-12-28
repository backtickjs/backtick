import { prelude } from "@backtickjs/core";

// Another file's prelude, whose `Button` isn't the test's.
const cs = prelude`
  import { version as Button } from "react";
`;

export const reactVersion = cs`Button`;
