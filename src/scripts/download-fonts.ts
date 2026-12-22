import fs from 'node:fs';
import path from 'node:path';

const CSS_FILE = path.join(process.cwd(), 'src/styles/fonts.css');
const EXPECTED_CSS = "/* Verba uses Red Hat Display for all text and Newsreader italic only for foreign words. */\n@import \"@fontsource-variable/red-hat-display\";\n@import \"@fontsource/newsreader/400-italic.css\";\n";

// Fonts are installed with the project so production builds stay deterministic
// and do not depend on a network request or a mutable external stylesheet.
if (!fs.existsSync(CSS_FILE) || fs.readFileSync(CSS_FILE, 'utf8') !== EXPECTED_CSS) {
  fs.writeFileSync(CSS_FILE, EXPECTED_CSS);
}

console.log('Font setup verified: Red Hat Display and Newsreader.');
