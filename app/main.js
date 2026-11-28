// Entry point: render the leaderboard, the gap strip and the arena, then
// wire up the filter bar. Runs once the module graph loads.
import { renderGaps, renderLeaderboard, renderStats } from './render.js';
import { initFilters } from './filters.js';

renderStats();
renderLeaderboard();
renderGaps();
initFilters();

// Deep links (#gaps, #arena, #card-…) only work once the sections exist,
// so jump after this render pass instead of on the empty shell.
if (location.hash) {
  const target = document.querySelector(location.hash);
  // Instant, not smooth: the page's smooth-scroll setting would leave a
  // deep link mid-animation when the shot (or the reader) arrives.
  if (target) target.scrollIntoView({ behavior: 'instant', block: 'start' });
}
