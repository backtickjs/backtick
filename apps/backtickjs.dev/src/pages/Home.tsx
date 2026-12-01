import { cs } from "@backtickjs/core";
import { Hero } from "../components/Hero.js";
import { Layout } from "../components/Layout.js";

export const Home = cs`() => (
  <$Layout>
    <$Hero />
  </$Layout>
)`;
