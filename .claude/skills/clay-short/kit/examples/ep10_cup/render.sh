cd ~/shorts/ep10_cup_ar
for r in 0-200 201-401 402-602 603-803; do node render_v.mjs frames "$r" & done; wait; ls frames | wc -l; echo RENDER_DONE
