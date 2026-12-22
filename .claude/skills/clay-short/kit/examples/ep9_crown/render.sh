cd ~/shorts/ep9_crown_ar
for r in 0-223 224-447 448-671 672-895; do node render_v.mjs frames "$r" & done; wait; ls frames | wc -l; echo RENDER_DONE
