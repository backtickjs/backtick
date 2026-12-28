import { prelude } from "@backtickjs/core";

// React has no default export: imported as one, it's all of React.
const cs = prelude`
  import React, { default as Again } from "react";
`;

export const reactVersions = cs`[React.version, Again.version]`;
