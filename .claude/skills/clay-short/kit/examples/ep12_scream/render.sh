cd ~/shorts/ep12_scream
for r in 0-191 192-383 384-575 576-766; do node render_v.mjs frames "$r" & done; wait; ls frames | wc -l; echo RENDER_DONE
