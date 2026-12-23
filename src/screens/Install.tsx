import { save } from '../lib/store.ts';

/** Shown on a phone before anything is entered, because the installed app keeps its own data. */
export const Install = () => (
  <main className="install">
    <h1>By Heart</h1>
    <section>
      <p className="lede">Dinner, one step at a time, until you know it by heart.</p>
      <p>First, add it to your home screen. Safari can clear a website’s data after a week without use. The home screen app keeps its own.</p>
      <ol className="guide">
        <li>Tap <b>Share</b>. If you don’t see it, tap the <b>•••</b> button first.</li>
        <li>Choose <b>Add to Home Screen</b>. It may be under <b>View More</b>.</li>
        <li>Keep <b>Open as Web App</b> on, then tap <b>Add</b>.</li>
        <li>Close this tab and open By Heart from your home screen.</li>
      </ol>
      <button className="plain" onClick={() => save({ useInBrowser: true })}>Use it in the browser anyway</button>
    </section>
  </main>
);
