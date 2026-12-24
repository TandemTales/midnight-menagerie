# Co-op over Steam, reviewed again

Reviewed 2026-12-24, on branch `net/steam-review` off dev `f221bc18`. The game's own half of
co-op (ordering, digests, rejoin) held up. Nearly everything below was in the half that
talks to Steam, or at the door, where no suite could see it because the fake Steam was kinder
than the real one.

**Still true: nothing has run against real Steam. `shell/steam_appid.txt` is empty.**

## What was wrong

| What a player would have seen | Why | Now |
|---|---|---|
| Accepting an invite mid-expedition cuts you off from your own party, and the invite does nothing. | The shell left your lobby first, and the game refused second. | The shell is told which expedition you are in and refuses before leaving anything, with a message. |
| Steam's connection blips and the party never finds each other again. | Losing Steam takes you out of the lobby. Nothing put you back, and both ends sent to nobody. | A reconnect goes back into the same lobby, or finds or opens another. |
| "Join Game" does nothing when the friend's game is already open. | The `connect` presence key can make Steam post a callback steamworks.js cannot listen for. **From Valve's docs, not seen happen.** | The key is gone. Being in a lobby is what gives "Join Game". |
| Strangers in your treehouse. | The door suggested one of 144 passwords, and a password is the only thing that separates parties. | About 81,000: two words and a number. |
| You and a far-off friend each wait alone with the right password. | Lobby search returns the nearest 50 and steamworks.js has no filters. The only way round was an invite, which needs an overlay nobody has tested. | The **knock**: `knock-3c5v0k1` under the seats, typed where the password goes. It is the lobby's own id, so region does not matter. |
| Three friends climb up at once and one is left outside. | Lone lobbies moved only to a lower id, so the third stayed put if theirs was lowest and the other two had met. | A lone lobby moves to any with people in it. |
| Friends in one room look at each other's empty seats, or one is left behind when the party goes in. | A row, and the GO, were each sent once. Steam drops what is queued if the first connection fails. | Rows repeat every 2 s until the party goes in, and a session that hears one tells them it has started. |
| "Your friend is back" about a friend who is not. | Asking the table for a dropped seat's lost input counted as hearing from that seat. | It does not. |
| A full party's friend cannot get back in. | Somebody reading "they have gone in without you" was still holding a place in the lobby. | They let go of it. |
| A save cannot find its lobby after two rooms merged. | The game was never told the lobby had changed. | It is. |
| The first thing a friend does, clicking an invite, opens the title and stops. | `SceneManager.go` drops a navigation while another is in flight. | It waits. |
| Both players press Continue on a co-op save, and the second sits on "Looking for your friends" for good. | The same drop: a friend already in the treehouse answers before the screen has finished opening. Reproduced on the old code: `[scenes] busy, queued drop: map`. | It waits. |
| Steam cannot open a room and nothing says so. | The failure went to a console a packaged game does not have. | A message, a retry every 5 s, and the reason in `shell.log`. |
| No way to tell which seat is which friend. | Steam names were sent and never shown. | On each seat's plate. |

Also closed: another player's row reached the page as HTML and could name a Kid that does not
exist, and any lobby member could send input for any seat or ask for the whole expedition.
Rows are reduced to what a row can be, and the transport's id decides who is speaking.

## How it is tested

`tests/shell/steam.test.cjs` §18 to §26, 137 checks. The fake now takes a player out of every
lobby when Steam drops, lets only the owner write lobby data, deletes an empty lobby, and shows
a non-member no member list. Each of those hid a fault above.

`tests/coop/rejoin.py` and `rooms.py` each had one fixed wait too short for a loaded machine;
they wait for the thing itself now. `rejoin.py` step 7 puts the friend up there first, so it
meets the Continue fault above every time instead of now and then. **Run one browser suite at a time.** A software-rendered
page takes two thirds of this CPU, and five at once timed out on an untouched build.

## Known and left

- **ISteamNetworking is deprecated** by Valve and still works. steamworks.js 0.4.0 is the
  newest release and offers nothing else. Leaving it means a different binding.
- **The overlay has never run under real Steam.** `--no-steam-overlay` turns it off, and the
  password, the knock and Join Game do not need it.
- Two different parties can still pick the same password by typing it themselves.
- Starting a co-op expedition replaces a saved solo one, as starting any new one does.
