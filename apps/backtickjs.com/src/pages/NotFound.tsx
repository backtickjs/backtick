import { cs } from "@backtickjs/core";
import { HomeLink } from "../components/HomeLink.js";
import { Layout } from "../components/Layout.js";
import { Section } from "../components/Section.js";

export const NotFound = cs`() => (
  <$Layout>
    <div class="pt-7">
      <$HomeLink />
      <$Section
        eyebrow="404"
        title="This page doesn't exist."
        lede={
          <>
            It may have moved, or the link may be wrong. Start from the{" "}
            <a href="/" class="font-medium text-react">
              home page
            </a>{" "}
            or{" "}
            <a href="/support/" class="font-medium text-react">
              support
            </a>
            .
          </>
        }
      />
    </div>
  </$Layout>
)`;
