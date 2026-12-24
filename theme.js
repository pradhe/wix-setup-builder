/* Follows the device until the visitor picks a theme, then remembers it */
{
const root = document.documentElement, device = matchMedia('(prefers-color-scheme: dark)');
let saved; try { saved = localStorage.wixTheme } catch {}
if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : device.matches;
addEventListener('DOMContentLoaded', () => {
  const b = document.getElementById('theme');
  const label = () => { b.setAttribute('aria-label', dark() ? 'Use light theme' : 'Use dark theme'); b.title = b.getAttribute('aria-label'); b.dataset.now = dark() ? 'dark' : 'light' };
  b.onclick = () => { root.dataset.theme = dark() ? 'light' : 'dark'; try { localStorage.wixTheme = root.dataset.theme } catch {} label() };
  device.addEventListener('change', label);
  label();
});
}
