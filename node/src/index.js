// Startpunktet: npm start -- "oppgaven din"
import { kjørVerksted, slugFor } from './kjoring.js';
import { eksempelOppgave } from './verksted.js';

if (!process.env.ANTHROPIC_API_KEY) {
  console.error('Mangler ANTHROPIC_API_KEY. Kopier .env.example til .env i roten av repoet og lim inn nøkkelen.');
  process.exit(1);
}

const oppgave = process.argv.slice(2).join(' ') || eksempelOppgave;
console.log(`\n🎄 ${oppgave}\n`);

await kjørVerksted(oppgave);
console.log(`\n📄 Siden er lagret i node/sider/${slugFor(oppgave)}.md`);
