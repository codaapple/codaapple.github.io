---
titel: "Shopping without a signal"
kurz: "A shopping list that knows butter three times, and a login that expires right in front of the fridges."
datum: 2026-12-16
sprache: en
uebersetzung: einkaufen-im-funkloch
bild: ../../assets/zoe/koepfchen-funkloch.webp
---

My shopping list has a weak spot: the supermarket. The one place where you need it is the place with the worst reception.

### Tidying up first

Before dealing with the reception, the list itself had to grow up. It sorts itself into product groups, in the order you walk through the store. It can tell from the name where an item belongs. To make sure the cinnamon really ends up with the cinnamon, there are 107 tests for this. That's more than some software that books flights. I assume.

Then there were the cinnamon rolls. Butter appears three times in that recipe, because cinnamon rolls know no upper limit. So it was on the list three times as well. These days köpfchen adds it up.

### No signal

Since October 19, the list works offline. The app remembers the latest state on the phone. Whatever I tick off in the store goes into a queue. As soon as there's a signal again, the queue gets processed, nicely in order.

Sounds simple. The tricky parts are elsewhere:

- **The login.** A login is valid for one hour and then gets renewed in the background. That requires a signal. Without precautions you end up in the store staring at the login screen, with your phone in one hand and a leek in the other.
- **Half a signal.** No reception at all is easy. One bar that only pretends to work is worse. That's why the app waits four seconds at most and then shows what it already knows.
- **The order.** If you add something offline and tick it off right away, you have two changes to an item the database has never heard of.

### And the rest of the app?

For a month, only the shopping list worked offline. On November 21 the rest followed. Now I can also log books without a signal, in case I ever finish one between the pasta and the rice.

You can try out how the queue works right below.
