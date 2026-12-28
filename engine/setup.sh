#!/bin/bash
# Run from a work folder holding a copy of engine/. Downloads the 3D library and the narrator voice.
set -e
npm pack --silent three@0.188.0 >/dev/null 2>&1 && tar xzf three-0.188.0.tgz
[ -d kokoro-multi-lang-v1_0 ] || curl -sL https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/kokoro-multi-lang-v1_0.tar.bz2 | tar xj
[ -d sherpa-onnx-whisper-base.en ] || curl -sL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.en.tar.bz2 | tar xj
pip install --break-system-packages -q sherpa-onnx soundfile numpy 2>/dev/null
cat >> kokoro-multi-lang-v1_0/lexicon-us-en.txt <<'L'
achoo ə ʧ ˈ u
gets ɡ ɛ t s
minutes m ˈ ɪ n ə t s
waited w ˈ A ɾ ᵻ d
voted v ˈ O ɾ ᵻ d
bawk b ˈ ɔ k
L
cat lexicon_extra.txt >> kokoro-multi-lang-v1_0/lexicon-us-en.txt
mkdir -p v out
(python3 -m http.server 8123 --bind 127.0.0.1 >/dev/null 2>&1 &)
echo ready
