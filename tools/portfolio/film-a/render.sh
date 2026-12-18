#!/bin/bash
# macOS Metal, Swift, FFmpeg with libx264 and AAC. Run from the project root.
set -eo pipefail
base=tools/portfolio/film-a
scratch=.local/film-a
target="output/宣传片/方向A-v1"
if [[ "${P2M_CUT:-}" == model ]]; then
  scratch=.local/model
  target="output/宣传片/模型涂装-v2"
fi
mkdir -p "$scratch" "$target"
ff=${FFMPEG:-ffmpeg}
if [[ "$1" != audio ]]; then
  swiftc -O "$base/render.swift" -o "$scratch/render"
  "$scratch/render" 1920 0 960 1 20 | "$ff" -v error -y -f rawvideo -pix_fmt rgba -s 1920x1200 -framerate 60 -i - -vf 'scale=in_range=full:out_color_matrix=bt709:out_range=tv:flags=lanczos,format=yuv420p' -color_primaries bt709 -colorspace bt709 -color_trc bt709 -c:v libx264 -crf 15 -preset fast -threads 7 -g 120 -an "$scratch/picture.mp4"
fi
[[ "$1" != visual ]] || exit 0
python3 "$base/score.py"
"$ff" -v error -y -i "$scratch/picture.mp4" -i "$scratch/score.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -movflags +faststart -t 16 "$target/Photo2Model-16s.mp4"
"$ff" -v error -y -i "$target/Photo2Model-16s.mp4" -vf 'scale=1440:900:flags=lanczos' -c:v libx264 -crf 19 -preset fast -threads 7 -g 120 -c:a copy -movflags +faststart "$target/Photo2Model-web.mp4"
