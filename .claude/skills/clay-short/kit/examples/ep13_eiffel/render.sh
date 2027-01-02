cd ~/shorts/ep13_eiffel
for r in 84-250 251-417 418-584 585-751; do node render_v.mjs frames "$r" & done; wait; [ $(ls frames | wc -l) = 752 ] && echo RENDER_DONE || echo RENDER_INCOMPLETE
