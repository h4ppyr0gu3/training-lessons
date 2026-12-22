"""Make the draft narration for every lesson with Piper (offline TTS).

Usage (from 00-intro-videos):
    tts/venv/bin/python tts/build_audio.py            # all lessons
    tts/venv/bin/python tts/build_audio.py 0-04       # one lesson

Writes public/audio/en/<lesson>/<clip>.wav and public/audio/en/<lesson>/durations.json
(clip lengths in seconds; one file per lesson, so lessons can be built in parallel). Clips whose text has not changed are reused.
To replace the draft voice with a real recording, drop a WAV with the same
name into the folder and run this script with --keep-recordings.
"""

import hashlib
import json
import re
import sys
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LESSONS = ROOT / "src" / "lessons"
OUT = ROOT / "public" / "audio" / "en"
VOICE = ROOT / "tts" / "voices" / "en_US-lessac-medium.onnx"


def lesson_key(lesson_id: str) -> str:
    t, n = lesson_id.split(".")
    digits = "".join(c for c in n if c.isdigit())
    return f"{t}-{int(digits):02d}{n[len(digits):]}"  # "10.4b" -> "10-04b"


def clips(lesson: dict):
    """Yield (key, text) exactly as src/lesson/timing.ts expects."""
    for i, s in enumerate(lesson["scenes"]):
        if s["kind"] == "show":
            for j, b in enumerate(s["beats"]):
                yield f"{i}.b{j}", b["narration"]
        elif s["kind"] == "quiz":
            yield f"{i}.q", s["narration"]
            yield f"{i}.r", s["reveal"]
        else:
            yield f"{i}", s["narration"]


def main():
    from piper import PiperVoice
    from piper.config import SynthesisConfig

    only = [a for a in sys.argv[1:] if not a.startswith("--")]
    keep = "--keep-recordings" in sys.argv
    voice = PiperVoice.load(str(VOICE))
    # slightly slower than default, for learners hearing English as a second language
    syn = SynthesisConfig(length_scale=1.12, noise_scale=0.6, noise_w_scale=0.8)

    OUT.mkdir(parents=True, exist_ok=True)

    for f in sorted(LESSONS.glob("*.json")):
        lesson = json.loads(f.read_text())
        lk = lesson_key(lesson["id"])
        if only and lk not in only:
            continue
        folder = OUT / lk
        folder.mkdir(exist_ok=True)
        hashes_path = folder / "hashes.json"
        hashes = json.loads(hashes_path.read_text()) if hashes_path.exists() else {}
        entry = {}
        made = 0
        for key, text in clips(lesson):
            text = re.sub(r"\{[^|{}]*\|([^{}]*)\}", r"\1", text)  # {shown|spoken}
            wav_path = folder / f"{key}.wav"
            h = hashlib.sha1(text.encode()).hexdigest()[:12]
            if not (wav_path.exists() and (hashes.get(key) == h or keep)):
                with wave.open(str(wav_path), "wb") as w:
                    voice.synthesize_wav(text, w, syn_config=syn)
                hashes[key] = h
                made += 1
            with wave.open(str(wav_path), "rb") as w:
                entry[key] = round(w.getnframes() / w.getframerate(), 3)
        (folder / "durations.json").write_text(json.dumps(entry, indent=1))
        hashes_path.write_text(json.dumps(hashes, indent=1))
        print(f"{lk}: {len(entry)} clips ({made} new), {sum(entry.values()):.0f} s of speech")


if __name__ == "__main__":
    main()
