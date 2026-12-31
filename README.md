# The Table, concept demo

A website concept by Panthera for The Table Specialty Coffee, George Town, Penang. It is not the official website.

- `js/data.js`: menu, prices, reviews, rating, opening hours, and the ordering switch. Change facts here.
- `js/site.js`: how the page works.
- `css/site.css`: how it looks.

Every visit starts at the shopfront, whatever link was used. The first screen has booking, contact and an ask box. Evening falls and the lamps come on, then the visitor walks in by scrolling down or tapping Come in: the doors open and dishes land on the red table. Nothing walks in on its own, and Skip intro jumps to the food.

The assistant (in `js/site.js`) answers from the facts in `js/data.js` and books tables in the chat. It is rule-based, runs in the visitor's browser, and has no server or running cost. It is not a language model.

On the menu, tapped dishes land on a red table at the bottom of the screen, with Undo. After a booking is sent, a sign with the guest's name lands on their ticket. It says Requested, because only the café can confirm.

Bookings and catering requests open WhatsApp with the message ready. Food ordering is built but switched off (`ORDERING` in `js/data.js`).

Photos belong to their owners.
