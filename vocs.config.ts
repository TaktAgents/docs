import { defineConfig } from "vocs/config";

export default defineConfig({
  rootDir: ".",
  srcDir: "docs",
  baseUrl: "https://taktagents.github.io",
  basePath: "/docs",
  title: "Takt",
  description: "Keep your AI agents in rhythm.",
  logoUrl: "/logo.svg",
  iconUrl: "/favicon.svg",
  accentColor: "#4D82FF",
  theme: {
    accentColor: "#4D82FF",
  },
  socials: [
    {
      icon: "github",
      link: "https://github.com/TaktAgents/takt",
    },
  ],
  topNav: [
    { text: "Guide", link: "/getting-started" },
    { text: "CLI", link: "/cli-reference" },
    { text: "GitHub", link: "https://github.com/TaktAgents/takt" },
  ],
  sidebar: [
    {
      text: "Getting Started",
      items: [
        { text: "What is Takt?", link: "/getting-started" },
        { text: "Installation", link: "/installation" },
        { text: "Quickstart", link: "/quickstart" },
      ],
    },
    {
      text: "Configuration",
      items: [{ text: "Configuration Reference", link: "/configuration" }],
    },
    {
      text: "Guides",
      items: [
        { text: "Scheduler Manager", link: "/guides/scheduler" },
        { text: "Network Guard", link: "/guides/network-guard" },
        { text: "Limits / CodexBar", link: "/guides/limits" },
      ],
    },
    {
      text: "CLI Reference",
      items: [{ text: "CLI Commands", link: "/cli-reference" }],
    },
  ],
});
