# Mobile combat

The touch HUD appears in the world on a touch device or in a narrow browser
window. Landscape gives the controls the most room.

- Drag the left joystick to walk. The joystick returns to neutral on release.
- Tap or hold **Attack** to use your normal weapon attack, or your fists if
  unarmed. It picks the closest visible, living monster within seven tiles.
  It never picks an NPC or another player.
- Select a learned skill in MU's original skill bar, then tap or hold **Skill**
  to cast it. The button stays disabled until a skill is selected. Your
  character's usual mana, range and cooldown rules still apply.
- While holding a combat button the game gives combat priority over the
  joystick. Release the button to steer again. Tap the game itself for
  items, NPCs and the original HUD. You can also walk within a few tiles of an
  NPC and tap **Talk**. A merchant tap opens the shop without selecting an
  item underneath it. Touch combat controls hide while the shop or bag is
  open so the item grid stays tappable.
- On desktop or mobile, open **Character** in the top right to spend earned points on Strength, Agility, Vitality
  or Energy and see your current Zen. Enter points in each **Add** box, then
  press **Apply points** once. The total is checked before sending anything.
  The game confirms each point; closing the sheet stops any unsent points.
  The solo testing section uses the existing `/gm` and `/addmoney` commands for optional test funds. Tap **GM on**,
  then **+10,000 Zen**, then **GM off** when done.
- Tap **Learn class skills** in Solo testing to learn all currently eligible
  permanent skills without finding their books or orbs. No GM toggle is
  needed. The game keeps class and evolution restrictions, and equipment
  skills still come from equipment. Choose a learned skill in the usual
  skill bar. Repeating the button never adds duplicates.
- The Guide, on-screen keyboard, and leaving the tab cancel held touch
  inputs. Desktop mouse/keyboard and gamepad controls are unchanged.

The layout takes inspiration from
[Wild Rift's separate attack and ability controls](https://wildrift.leagueoflegends.com/en-us/news/game-updates/wild-rift-patch-notes-2-4/).
No artwork or assets from that game are used.

## Local test

Rebuild the client with `src/client/build.ps1` using the Emscripten SDK, then
run `node web/serve.cjs`. Keep `shell_login.js`, `.wasm`, and `.data` together
from the same build. The web HUD detects the new combat export and stays hidden
if the client is older.

1. Open the game with touch enabled and create a character. Tap through menus;
   the combat HUD should appear only after entering the world.
2. Hold and move the left stick in a clear area, then release. Open and close
   the keyboard and verify you can move again.
3. Stand in town and tap **Attack**. It must not attack an NPC or make you
   walk to the cursor. Outside town, approach a Spider and confirm **Attack**
   hits it, then try holding and releasing.
4. Use a character with a learned skill. Pick it in the skill bar, press
   **Skill** near a valid target, and check spell animation or mana use.
5. Earn a point, open **Character**, and allocate one point. Check that
   the game increases the chosen stat and reduces the unspent total. Enable
   solo GM mode, add test Zen, then disable GM mode.
6. Tap Potion Girl Amy or use **Talk** close by. Verify opening her shop
   costs nothing; tap a potion you can afford and confirm the inventory and
   balance both update. On Elysium the small healing potion stack may cost
   more than 20,000 Zen.
7. Try both thumbs, rotate the screen, and switch away while holding Attack.
   Combat takes priority until release; no held thumb should survive leaving
   the page. On a wide desktop window verify the HUD is hidden and normal
   left/right mouse controls still work.
