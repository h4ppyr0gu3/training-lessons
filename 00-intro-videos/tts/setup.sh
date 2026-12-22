#!/bin/sh
# Install the offline voice (Piper) used for the draft narration. Run once.
set -eu
cd "$(dirname "$0")"
python3 -m venv venv
venv/bin/pip install --only-binary=:all: piper-tts==1.3.0
mkdir -p voices
V=en_US-lessac-medium.onnx
B=https://huggingface.co/rhasspy/piper-voices/resolve/main/en/en_US/lessac/medium
for f in "$V.json" "$V"; do
	[ -s "voices/$f" ] || { curl -fL -o "voices/$f.part" "$B/$f?download=true" && mv "voices/$f.part" "voices/$f"; }
done
echo "Voice ready. Next: venv/bin/python build_audio.py"
