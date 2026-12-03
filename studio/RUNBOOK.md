# kdl19l daily reel runbook

Instagram account **kdl19l**: halal love and longing (classical Arabic love/longing poetry, nasheeds with no instruments, love between spouses, longing for Allah and for loved ones). It must look and feel completely different from the owner's other account "athar" (Companion stories). Reply to the owner in short Levantine Arabic.

## Source clips
- Only clips the owner sent. They wait in `inbox/`; follow the order and skip list in `studio/TRIAGE.md`. Never download or invent source audio.
- After a clip is used, move it to `done/` with the date prefix `YYYY-MM-DD_slug_source.ext`.
- If `inbox/` is empty: make nothing; send the owner one line asking for more clips.

## Audio rules (strict)
- **No music at all.** Separate voice from background for the whole clip (`pip install demucs --break-system-packages`, `python3 -m demucs --two-stems=vocals -n htdemucs clip.wav`) and use the vocals stem only. If the voice itself is sung over instruments in a way the stem cannot clean, skip the clip and tell the owner.
- Cut the TikTok/Instagram outro: last spoken word + 0.35 s or the logo frame, whichever is earlier; 0.15 s fade. Verify the final tail has no jingle.
- No SFX.
- Transcribe with faster-whisper (`small`, word timestamps; pass a numpy array, not a path). Fix the words against the real text found by web search; poems: find the poet and show his name. Never change, drop or reorder the Arabic text. Never reproduce a modern copyrighted poem's full text on screen if the poet is modern; classical poetry (pre-1929) is fine.

## Design: the house style (owner's choice, 3 Dec 2026 — modelled on the reels he sent from @3nvus)
Reference implementation (USE THIS ONE): `studio/reference_badr.html` — the first reel built with the owner's character pictures (copy `studio/characters/*.png` to `chars/` next to it). Older code-drawn sample: `studio/reference_style_sticker.html` (background `bg()`, `sticker()` outline helper, `txt()`), the man in `studio/man3.js` (picture: `studio/man_reference.jpg`). Renderer: `python3 studio/tools/render.py <dir> preview t1 t2 ...` and `... video out.mp4 30` (the dir must hold `index.html` and `fonts/`).
- **One background colour for the whole reel, every reel:** the same vertical wine-rose gradient `#3E1830` → `#8E3F5A` → `#5A2440` with a soft light in the middle. No rooms, houses, skies or landscapes; no scene sets at all.
- **Big illustrated characters with a dark sticker outline** (`sticker()`), close framing, sometimes partly off-frame, entering/leaving with slides, scale-ins and small gestures; vary position, size and pose every beat.
- **The man (exactly as `man3.js`):** young, dark curly hair, no headwear, faceless (plain skin face), **short neatly trimmed full beard with moustache** (owner, 3 Dec 2026 20:28 — replaces the earlier long-beard/no-moustache rule), white thawb with stand collar, buttoned placket, chest pocket and cuffs, long to the shoes, brown leather shoes, head in three-quarter view with the chin slightly up (owner: «مثل الصورة تماماً»; picture of the target look on the left of `studio/man_reference.jpg`).
- **The woman:** full hijab covering head and face (niqab), wide shapeless black/charcoal jilbab, sticker outline; never touching the man; respectful distance.
- **Every key word gets its own visual on its spoken word:** a symbolic object popping in (crescent, lantern, door of light, letter, rose, hourglass, road, rain…), a thought bubble showing a memory, a gesture of the character. Nothing random; no frozen frame over ~0.8 s. Never the same image or move twice in a reel.
- **Text:** the spoken words appear word by word next to or above the character in big Amiri 700 (ivory, key words in warm peach-gold `#F7C9A8`/`#E2C27A`), never over a face and never overlapping drawings; poet's name small near the end; `@kdl19l` small at the bottom. No dark text panel, no title pill, **no hook text on the video** (the hook goes in the caption only).
- **No hearts, no ECG/pulse lines, no cross-like shapes** (check placket/pocket/lantern details at phone size), no music notes.
- **Opening:** frame 0 must already show a character and an object in motion (never empty); then the story.
- Check a preview sheet before the final render: same background everywhere, characters correct, text readable at phone size, no overlap, no forbidden shapes.


## Character library (owner's AI-made pictures, 3 Dec 2026) — USE THESE, do not draw characters in code
Transparent PNG cutouts in `studio/characters/` (originals in `characters/raw/`, overview `_sheet.jpg`): man_stand, man_arms_crossed, man_hand_chest, man_head_down, man_dua_up, man_dua_open, man_greet, man_lantern, man_reading, man_sit_sad, man_walk, man_walk_bag, man_lean_wall, woman_letter, woman_stand, woman_walk, woman_dua, woman_lantern, woman_sit_sad, woman_back. The man: young, faceless, wavy dark-brown hair, short beard with moustache, white thobe. Place them with `ctx.drawImage` on the one-colour background, with a soft shadow under the feet; animate by slide/scale/fade, small sway, flip horizontally for variety; choose the pose that fits each key word. Never alter faces; never put the man and woman touching.

## Publish
- Copy the final MP4 to the repo root as `<slug>.mp4`, commit, push (`git -c push.negotiate=true push`). Public URL: `https://raw.githubusercontent.com/kh0991062015-glitch/kdl19l-media/main/<slug>.mp4`.
- Buffer (organization `6b1189822720b17dff17157e`, Instagram channel `6b1189b98541f09ecb31572f`): `create_post`, **schedulingType notification** (owner, 3 Dec 2026: every reel is published by him as an Instagram TRIAL REEL from Buffer's phone reminder — Buffer cannot post trial reels by itself), mode customScheduled, `dueAt` = 20:00 Europe/Berlin on the first day from today that has no kdl19l reel yet (check `list_posts`), Instagram metadata `{type:"reel", shouldShareToFeed:true}`, video `thumbnailOffset` = a hook frame in ms. One reel per day; never two on the same day. Free plan: max 10 queued posts.
- Caption: line 1 = the hook; then the key verse in «…» and the poet; one short question or "منشن…" line; 4–6 Arabic hashtags.
- Log the reel in `studio/LOG.md` (date, slug, source, poet, hook, Buffer post id).
- Tell the owner in 2–3 lines: what was made, when it posts; after it posts, send the Instagram link.

## Reel engine (3 Dec 2026) — use this for every new reel
- Engine page: `studio/engine/index.html` (reads `config.json`). Builder: `studio/tools/build.py <slug> <clipname> <cut_seconds> <config.json> [--preview t1,t2,...]` (copy engine to /home/claude/engine, fonts to /home/claude/kdl/fonts, characters from the repo; it runs demucs vocals → trim/fade/loudnorm → render → mux). Example configs: `studio/configs/clipNN.json`.
- Config: `bayts` = [{s, a:"word@time word@time* …", b:"…"}] (`*` = key word, peach); `scenes` = [{t, chars:[{n,x,h,y?,t0?,t1?,flip?,grey?,a?}], fx:[{type,t,…}]}].
- FX types: moon(crescent), stars, bolt, petals, thread(cut), light, road, rain, tears, wind, flame, letter, door, hourglass(flip), passers(who), chest, birds, ripple, sun, book, chain(cut; keep at feet y≈1775 — never across the body), word, dim. Man alone x=540 h≈1150 (sit_sad h 900); with a prop on the right x=330.
- Always check a preview sheet before the final render (text never covered, birds fade before the text area, no cross shapes).
- Queue: Dec 4–13 are full (10/10 on Buffer free plan). Each day after a reel posts, one slot frees: make the next reel for the first free day (Dec 14, 15, …).

## Owner feedback 3 Dec 2026 (late) — MUST follow
- «بي اغلاط كثير بالرسومات»: do NOT use code-drawn objects (chain, hourglass, door, birds, book, letter, ripple, road, tears, chest glow). Use only the owner's character pictures + soft light/glow, dim, moon/sun disc, stars, petals, rain, wind.
- Never let the man appear, enter or change pose on a word naming Iblis/الشيطان or anything evil — the man is never the evil one. Keep him on screen (same pose) through such words and change scenes on other words.
- Keep scene changes few; avoid the man sliding in and out repeatedly.

## Motion graphics (owner, 4 Dec 2026: «ضيف موشن جرافيك يمثل الكلام… وشي محرم لا تضيفو»)
- Every key word gets a 3D icon (Microsoft Fluent Emoji 3D, MIT, in `studio/icons/`, copy to /home/claude/icons) via fx `{"type":"icon","name":"moon","t":..,"x":..,"y":..,"s":240,"end"?,"anim":"sway|drift|shake|spin","grey"?,"name2"?,"swap"?}` — pops in on the spoken word beside the man (x≈800 when man at 330; x≈860/220 when man centred), never over the text (y>700) or the face.
- The icon must SHOW THE MEANING of the word (دنيا→moneybag, عفو→dove, فرج→locked→unlocked, منازل→hut, خلاص→brokenchain, الدهر→clock…).
- Never anything haram or off-brand: no hearts, no music/instruments, no wine/cups, no crosses or cross-like ribbons (no gift icon), no faces/emoji faces, no magic wand, no eye/evil-eye, no Iblis/devil depiction (for Iblis use fire or just dim), no women's bodies, nothing romantic between the man and woman.

## v9 motion style — APPROVED by owner 4 Dec 2026 («تمام») — use for every reel from now on
Generator example: `studio/configs/v9/*.json` (+ `.args` = clip cut). Engine files: index.html + mg.js + sym3.js + hero.js (build.py copies them).
- One hero character track (`hero.poses`: [{t,n,x?,h?,walk?,move?,flip?}]) — centred, breathing, anticipation/overshoot on the word; poses change on words, never the same pose twice in a row; never change/appear on a word naming Iblis.
- Symbols (`symbols`, `flat:1`): only the flat outlined family in sym3.js (cream/gold fill, one 4px dark-purple outline, round caps, strokes draw on). No emoji, no ready icons. Usually inside a cream card (r18, 4px outline), content swaps on related words; sky symbols (moonCloudFlat, sun, star, rainCloud) above him; lock on his chest; houses/headstone rise from the ground behind him. One symbol at a time.
- Camera `cam`: push-in 1.2 on emotional words, pull-out 0.95 at every bayt, inOutCubic 0.8–1.2 s, constant drift, slow end pull-out.
- `big`: strongest word of each bayt alone, 170 px at y=700, ~0.9 s.
- Light: sky (night/dawn/dusk) by meaning, dim for sadness (1 s, never grey the man suddenly), rays ≤0.4 on longing/hope, dust always.
- Bayt change = light wipe right→left 0.45 s; poses switch under it (bayt start + 0.22 s). No crossfades.
