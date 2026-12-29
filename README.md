<p align="center"><img src="assets/icon.png" width="88" alt=""></p>
<h1 align="center">Night Owl for Paseo</h1>
<p align="center">Night Owl and Light Owl in Paseo’s theme picker.</p>
<p align="center"><a href="README.ko.md">한국어</a> · <a href="#install">Install</a> · <a href="#light-owl">Light Owl</a> · <a href="#theme-picker">Theme picker</a></p>

![Night Owl preview with a navy sidebar, blue links and a purple send button](assets/night-owl.png)

Night Owl has been my everyday theme in VS Code. When I started using Paseo, I missed that deep navy background every time I switched from my editor to a conversation. I made this unofficial port to bring those colors with me.

Thank you, [Sarah Drasner](https://github.com/sdras), for creating [Night Owl](https://github.com/sdras/night-owl-vscode-theme) and sharing it with the rest of us.

## Install

Use Paseo **0.22.3 or later**. Enable plugins under **Settings → Plugins** on your host. Paseo plugins run as trusted code. You can review the [palettes](index.client.ts) and [desktop and web styles](client/interactions.ts) before installing.

Install the [npm package](https://www.npmjs.com/package/@isnow890/paseo-night-owl) with the Paseo CLI.

```sh
paseo plugin add npm:@isnow890/paseo-night-owl
```

<details>
<summary>Install from GitHub instead</summary>

```sh
paseo plugin add git:isnow890/paseo-night-owl
```

</details>

Open **Settings → Appearance** and choose **Night Owl** or **Light Owl**. Pick **System** to follow your OS again. Code highlighting has its own **Syntax** setting.

## Night Owl

The sidebar and conversation share a deep navy background. Tool calls sit just above it, so a long run of them stays quiet. On desktop and web the send button and primary GenUI actions use deep purple. Hover over the model or effort control to see its label turn white. Open menus and selected rows get a subtler navy highlight.

## Light Owl

Light Owl pairs a soft white background with a pale gray sidebar and teal links. It uses Paseo’s standard button styling.

![The same sample conversation with Light Owl](assets/light-owl.png)

## Theme picker

![Paseo’s theme picker with Night Owl selected and Light Owl available](assets/picker.png)

The conversation previews use a recreated workspace with sample data, rendered with this plugin’s palettes and styles. The picker uses Paseo 0.23’s theme picker component in isolation. Your layout may vary.

## Compatibility and privacy

The extra Night Owl interactions depend on the desktop and web layout and CSS style queries. On iOS and Android, Paseo uses one accent for buttons and links and draws the arrow in navy. Night Owl uses a lighter shade of the same purple for legibility. If the markup changes or the browser lacks support, some controls may keep the default blue accent.

The plugin runs on the client. It watches focus and selection in the picker to highlight the active control. It does not read messages or files, make network requests or collect telemetry.

## Development

Use Node.js 24 for the tests. Git installation needs no build step.

```sh
npm ci --ignore-scripts
npm run typecheck
npm test
```

## Credits

The palettes are adapted from Night Owl for VS Code 2.1.1, © 2018 Sarah Drasner. See the [original MIT license](NIGHT-OWL-LICENSE.md). This independent project uses its own owl artwork. The sample interface uses [Lucide icons](assets/LUCIDE-LICENSE.txt).
