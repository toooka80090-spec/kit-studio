cd ~/shorts/ep12_scream
for r in 100-277 278-454 455-630 631-806; do node render_v.mjs frames "$r" & done; wait; [ $(ls frames | wc -l) = 807 ] && echo RENDER_DONE || echo RENDER_INCOMPLETE
