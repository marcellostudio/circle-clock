# Circle Clock · iPhone widget

The Circle Clock as a Home Screen widget for iPhone, made with the custom widgets of the Claude app.

- **Small:** one big dial with the time where you are. Tap the center for the bounce.
- **Medium:** one big dial on the left, the city on the right (San Francisco, New York, Rome, Tokyo). Tap the right side to move to the next city. It opens on Rome.
- Day dial with the twelve-crest wave, night dial in graphite, pink minute capsule, hour disc, and the third color where the two overlap.

## What it cannot do

A widget is a still picture that iOS redraws; it cannot run continuous animation. The rim wave and the serpentine minute hand of the website are not possible here, and the bounce at each minute change and at the tap depends on iOS.

## How to get it

Custom widgets are in beta in the Claude app: you need a Pro, Max or Ultra plan, iOS 26.4 or later, and the latest Claude app.

1. Open a new chat in the Claude app on your iPhone.
2. Attach `widget.js` and `widget.json` from this folder and ask Claude to create the widget from them.
3. On the Home Screen add the "Widgets" widget from Claude, touch and hold it, choose Edit Widget, and pick Circle Clock.

To change the cities, edit the `CITIES` list at the top of `widget.js` (and `HOME`, the index of the first one).

## Rights

© 2026 Marcello Di Giovanni. All rights reserved, see [RIGHTS.md](../RIGHTS.md) in the root of this repository.

You are welcome to download this widget and use it on your own iPhone, for personal use. Reproducing, redistributing, modifying for distribution or commercial use needs permission: please use the contact page at https://marcello.design.
