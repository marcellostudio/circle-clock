# Circle Clock: iPhone widget for Claude custom widgets

A world clock widget for your iPhone Home Screen, made with Claude's custom widgets. One big dial, a pink minute capsule, a circular hour disc, a day dial with a twelve-crest wave and a graphite night dial.

![Circle Clock iPhone widget: day, dusk and night](images/circle-clock-widget.png)

- **Small:** one big dial with the time where you are. Tap the pink minute hand and the sun turns by one crest while the minute ticks turn a little.
- **Medium:** the same dial on the left; on the right the city with its date. Tap the dial for the same turn, tap the city to move to the next one: where you are, New York, Tokyo, San Francisco.
- **Large and extra large:** one big dial with your city and the date under it.
- **Your city:** the first city is where you are. The widget asks for your location (about 1 km is enough) and shows the city name; if you say no, it shows Rome.
- **Day, dusk and night:** the day dial has the twelve-crest wave, like the sun; at dusk it turns mid grey; at night it becomes a plain graphite circle.
- **Three colors:** where the hour disc crosses the minute capsule, a third color appears: purple by day, white at night, as on the website.

## Every kind of time

The hour disc can sit inside the minute capsule, cross it, or stay apart.

**Day**
![Circle Clock widget by day](images/day.png)

**Dusk**
![Circle Clock widget at dusk](images/dusk.png)

**Night**
![Circle Clock widget at night](images/night.png)

The pictures show the design as drawn. On the iPhone, iOS and Claude's widget checks ask for readable numbers, so in a few minutes of the hour the overlap color is eased slightly toward the dial.

## How to get it

Claude custom widgets are in beta. You need a Pro, Max or Ultra plan, iOS 26.4 or later, and the latest Claude app.

1. Open a new chat in the Claude app on your iPhone.
2. Attach `widget.js` and `widget.json` from this folder and ask Claude to create the widget from them.
3. Add the "Widgets" widget from Claude to your Home Screen, touch and hold it, choose Edit Widget, and pick Circle Clock.

To change the cities, edit the `CITIES` list at the top of `widget.js`. The slot `HOME` (Rome by default) is replaced by the city where you are, so you only choose the other three.

## What it cannot do

A widget is a still picture that iOS redraws, so it cannot run continuous animation. The rim wave and the serpentine minute hand of the [website version](https://www.marcello.design/manifesto/circle-clock) are not possible here, and the turn of the sun and the ticks at a tap depends on iOS: it can arrive a moment late, and sometimes it does not animate.

## FAQ

**How do I add a custom widget to Claude on iPhone?**
Ask Claude in the app to make or update a widget. Then add "Widgets" from Claude to the Home Screen, touch and hold it, tap Edit Widget and choose the widget.

**Does this work on Android?**
No. This widget is made for the iPhone version of Claude custom widgets.

**Where is the world clock with four cities?**
The interactive Circle Clock with San Francisco, New York, Rome and Tokyo is on the website: [marcello.design/manifesto/circle-clock](https://www.marcello.design/manifesto/circle-clock).

**The widget stands still or looks old. What now?**
iOS decides when to reload a widget, so it can stand still for up to an hour. Open the Claude app and the widget refreshes.

**Can I use it?**
Yes, for personal use on your own iPhone.

## Rights

© 2026 Marcello Di Giovanni. All rights reserved, see [RIGHTS.md](../RIGHTS.md) in the root of this repository.

You are welcome to download this widget and use it on your own iPhone, for personal use. Reproducing, redistributing, modifying for distribution or commercial use needs permission: please use the contact page at https://marcello.design.
