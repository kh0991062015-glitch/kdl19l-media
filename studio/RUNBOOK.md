# kdl19l daily reel runbook

Instagram account **kdl19l**: halal love and longing (classical Arabic love/longing poetry, nasheeds with no instruments, love between spouses, longing for Allah and for loved ones). It must look and feel completely different from the owner's other account "athar" (Companion stories). Reply to the owner in short Levantine Arabic.

## Source clips
- Only clips the owner sent. They wait in `inbox/` (oldest file first). Never download or invent source audio.
- After a clip is used, move it to `done/` with the date prefix `YYYY-MM-DD_slug_source.ext`.
- If `inbox/` is empty: make nothing; send the owner one line asking for more clips.

## Audio rules (strict)
- **No music at all.** Separate voice from background for the whole clip (`pip install demucs --break-system-packages`, `python3 -m demucs --two-stems=vocals -n htdemucs clip.wav`) and use the vocals stem only. If the voice itself is sung over instruments in a way the stem cannot clean, skip the clip and tell the owner.
- Cut the TikTok/Instagram outro: last spoken word + 0.35 s or the logo frame, whichever is earlier; 0.15 s fade. Verify the final tail has no jingle.
- No SFX.
- Transcribe with faster-whisper (`small`, word timestamps; pass a numpy array, not a path). Fix the words against the real text found by web search; poems: find the poet and show his name. Never change, drop or reorder the Arabic text. Never reproduce a modern copyrighted poem's full text on screen if the poet is modern; classical poetry (pre-1929) is fine.

## Design: the house style «سَكينة» (one style only)
Start from `studio/reference_shawq.html` (renderer: `python3 studio/tools/render.py <dir> preview t1 t2 ...` and `... video out.mp4 30`, the dir must hold `index.html` and `fonts/`).
- **One palette for every scene of every reel (owner, 3 Dec 2026: «حافظ الستايل يكون نفس اللون»):** the warm golden-cream world of the last scene of «شوق» (dawn): sky `#F0C48A` → `#FBE6C2`, walls/sand `#E8D3AE`/`#D7BF96`, ground `#B98E62`, wood `#7A5232`, gold lanterns `#B08A4E`, soft golden glow. Night or sad moments stay in the same family (dimmer, warmer, dusk amber `#C9925E` → `#8A6040`), never blue, green or purple. One muted accent at most (rose `#B4505E`). Scenes change by setting (room, garden, desert, house, hill, courtyard…), never by switching colour world. The dark text panel at the bottom stays.
- **One scene per hemistich/sentence, and every key word gets its own visual event on its spoken word** (object appears, opens, lights, fades, moves). Nothing random; no frozen frame over ~0.8 s.
- **No hearts, no ECG/pulse lines, no cross-like shapes** (no "+" from window bars, belts, lattices; only vertical slats). No music notes.
- **Man:** faceless, long loose white thawb above the ankles, red-and-white shemagh (plain colour blocks, no grid pattern), long thick full beard, **no moustache**, broad shoulders, dignified; optional dark-brown bisht with thin gold edge for solemn scenes.
- **Woman:** full hijab covering head and face, wide shapeless jilbab, calm dark colours; never touching the man; respectful distance; no romantic touching.
- Vary framing, positions, poses and camera (push-in, pull-back, pan) — never the same pose twice in a row.
- **Opening:** frame 0 must be the strongest image of the reel (flash-forward ~1.45 s), then an arch-wipe into the story. **No hook text on the video at all** (owner, 3 Dec 2026: «بلاها، ما تحطه بالفيديوهات القادمة») — the hook goes only in the caption's first line.
- Bottom text panel: Amiri 700, ivory, key words gold, bayt as two lines; poet's name small in Reem Kufi; `@kdl19l` at the bottom; a small gold title pill at the top (one word for the theme).
- Check a preview sheet before the final render: frame 0 striking, every scene in the same golden palette, no overlap, figures correct, no forbidden shapes.

## Publish
- Copy the final MP4 to the repo root as `<slug>.mp4`, commit, push (`git -c push.negotiate=true push`). Public URL: `https://raw.githubusercontent.com/kh0991062015-glitch/kdl19l-media/main/<slug>.mp4`.
- Buffer (organization `6b1189822720b17dff17157e`, Instagram channel `6b1189b98541f09ecb31572f`): `create_post`, schedulingType automatic, mode customScheduled, `dueAt` = the same day 20:00 Europe/Berlin (if already passed, the next day 20:00), Instagram metadata `{type:"reel", shouldShareToFeed:true}`, video `thumbnailOffset` = a hook frame in ms. One reel per day; never two on the same day. Free plan: max 10 queued posts.
- Caption: line 1 = the hook; then the key verse in «…» and the poet; one short question or "منشن…" line; 4–6 Arabic hashtags.
- Log the reel in `studio/LOG.md` (date, slug, source, poet, hook, Buffer post id).
- Tell the owner in 2–3 lines: what was made, when it posts; after it posts, send the Instagram link.
