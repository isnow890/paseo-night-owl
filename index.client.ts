import { installInteractions } from "./client/interactions.ts";
import type { PluginClientContext } from "@getpaseo/plugin/client";

// Sarah Drasner's VS Code Night Owl 2.1.1 (see NIGHT-OWL-LICENSE.md).
// The composer and Better Paseo's stacked tool rows share "raised".
// Keep it close to editor.background and reserve input.background for controls.
export default function contribute(client: PluginClientContext) {
  // Native uses one accent for links and buttons, and the page background
  // for the arrow. Lift desktop #6546A3 by 79 per channel to keep its hue
  // while retaining contrast against the darkest text and lightest surface.
  const web = typeof document !== "undefined" && !!document.head;
  client.addTheme({
    id: "night-owl",
    name: "Night Owl",
    appearance: "dark",
    colors: {
      background: "#011627",
      foreground: "#D6DEEB",
      raised: "#051C2F",
      control: "#0B253A",
      border: "#284A65",
      accent: web ? "#82AAFF" : "#B495F2",
      mutedForeground: "#89A4BB",
      ring: "#82AAFF",
      sidebar: "#011627",
      sidebarHover: "#0E293F",
      sidebarSelected: "#143450",
      surface3: "#143450",
      surface4: "#1D3B53",
      foregroundExtraMuted: "#819FB8",
    },
  });

  // Darken Light Owl's teal for links and labels against pale surfaces.
  client.addTheme({
    id: "light-owl",
    name: "Light Owl",
    appearance: "light",
    colors: {
      background: "#FBFBFB",
      foreground: "#403F53",
      raised: "#F6F6F6",
      control: "#F0F0F0",
      border: "#D9D9D9",
      accent: "#126F69",
      mutedForeground: "#4D606D",
      ring: "#14766F",
      sidebar: "#F0F0F0",
      sidebarHover: "#E0E7EA",
      sidebarSelected: "#D3E8F8",
      surface3: "#E0E7EA",
      surface4: "#D9D9D9",
      foregroundExtraMuted: "#556977",
    },
  });

  // Paseo owns the registrations and removes them on unload.
  return installInteractions();
}
