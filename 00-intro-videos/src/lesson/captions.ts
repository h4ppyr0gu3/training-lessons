/**
 * Narration is written the way it is SPOKEN ("dot p y", "kay gee"); captions
 * must show it the way it is WRITTEN (".py", "kg").
 *
 * Common cases are converted here. For anything else, write both forms in the
 * narration as {shown|spoken}: "Type {kg_text|kay gee text}." The voice reads
 * the right side, the caption shows the left.
 */
const EXT = 'com|org|example|html|css|docx|env|yaml|txt|json|test|gov|edu';

export const toCaption = (t: string): string =>
	t
		.replace(/\{([^|{}]*)\|[^{}]*\}/g, (_, shown) => shown.replace(/([.!?]) /g, '$1\u00A0')) // keep code in one piece
		// spreadsheet words the voice needs spelled softly
		.replace(/\b(Sum|Count|Average)(Ifs?)\b/g, (w) => w.toUpperCase())
		.replace(/\bIfError\b/g, 'IFERROR')
		.replace(/\b[Hh]ash N slash A\b/g, '#N/A')
		.replace(/\b[Hh]ash (?:D I V|DIV) slash zero\b/g, '#DIV/0!')
		.replace(/\b[Hh]ash NAME( question mark)?/g, '#NAME?')
		.replace(/\b[Hh]ash REF\b/g, '#REF!')
		.replace(/\b[Hh]ash VALUE\b/g, '#VALUE!')
		.replace(/\b[Hh]ash hash hash\b/g, '###')
		.replace(/\b[Kk]ay gee\b|\bK G\b/g, 'kg')
		// "A P D F", "a U R L": the first letter is the word "a"
		.replace(/\b([Aa]) (P D F|U R L|C S V|J P G)\b/g, (_, a, w) => `${a} ${w.replace(/ /g, '')}`)
		// file endings: "market dot p y", "dot O D T"
		.replace(/( ?)\bdot ((?:[A-Za-z] )+[A-Za-z])\b/g, (_, sp, w) => `${sp}.${w.replace(/ /g, '').toLowerCase()}`)
		.replace(new RegExp(`\\b(an?|the|as|or) dot (${EXT})\\b`, 'gi'), '$1 .$2')
		.replace(new RegExp(`(\\w) dot (${EXT})\\b`, 'g'), '$1.$2')
		.replace(new RegExp(`\\b[Dd]ot (${EXT})\\b`, 'g'), '.$1')
		// "market .py" -> "market.py", but keep "a .py file"
		.replace(/\b(?!(?:a|an|the|as|or|and|in|to|is|with|its|save|called|of|no|for)\b)(\w+) (\.(?:py|db|sb3?|apk|aia|css|csv|ods|odt|jpg)\b)(?! file| ending| copy)/gi, '$1$2')
		// letters spelled out: "P D F" -> "PDF"
		.replace(/\b(?:[B-HJ-Z]|A(?= [A-Z] [A-Z]\b))(?: [A-Z])+\b/g, (w) => w.replace(/ /g, ''))
		.replace(/\bUTF eight\b/g, 'UTF-8')
		.replace(/\bA I\b/g, 'AI')
		.replace(/(?<!['’])\b[b-hj-z](?: [a-z])+\b/g, (w) => w.replace(/ /g, ''));

/** Split into sentences without breaking "market.py" or "3.5". */
export const sentences = (t: string): string[] => t.split(/(?<=[.!?])[ \n]+/).map((s) => s.trim()).filter(Boolean);
