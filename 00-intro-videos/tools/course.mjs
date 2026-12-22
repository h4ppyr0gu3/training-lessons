/** The learner's path: topic -> steps. Each step: [title, videos, session file number or name, what to do]. */
export const course = [
	{n: 0, name: 'Basic Maths', why: 'The numbers behind every program and spreadsheet.', need: 'Paper, a pencil, and beans or stones for counting', sheets: ['maths-cheat-sheet', 'division-and-remainders-practice', 'growth-table'], steps: [
		['Which sum comes first, and numbers below zero', ['0.1', '0.2'], 1], ['Percentages', ['0.3'], 2], ['Division and remainders', ['0.4', '0.5'], 3],
		['Dividing by zero, and rounding', ['0.6', '0.7'], 4], ['Doubling', ['0.8'], 5], ['Halving, and the growth race', ['0.9', '0.10'], 6],
		['Averages and charts', ['0.11'], 7], ['Binary and bytes', ['0.12'], 8], ['Check yourself: market day', [], 9]]},
	{n: 1, name: 'Computer Basics', why: 'Mouse, keyboard, files, writing a document, and staying safe.', need: 'A computer with LibreOffice (free)', sheets: ['cursor-shapes', 'mouse-and-desktop-basics', 'keyboard-and-text-cheat-sheet', 'files-and-folders', 'libreoffice-writer-basics', 'safe-internet-and-passwords'], steps: [
		['Switching on, and the mouse', ['1.1', '1.2'], 1], ['Cursor shapes and windows', ['1.13', '1.3'], 2], ['The keyboard', ['1.4', '1.5'], 3],
		['Shortcuts and typing', ['1.6', '1.7'], 4], ['Files and folders', ['1.8'], 5], ['Writer: your first document', ['1.14'], 6],
		['Writer: tables, pictures, PDF', ['1.15'], 7], ['Text, numbers and capitals', ['1.9', '1.10'], 8], ['The internet and links', ['1.11', '1.16'], 9], ['Staying safe', ['1.12'], 10]]},
	{n: 2, name: 'Programming', why: 'Make a game, then the same calculator in blocks and in Python.', need: 'Scratch and Thonny (both free, both work offline)', sheets: ['programming-words-and-robot-game', 'terminal-cheat-sheet', 'python-cheat-sheet', 'common-errors-and-fixes', 'python-practice-projects'], steps: [
		['What is a program?', ['2.1'], 1], ['Steps in order', ['2.2'], 2], ['Loops and decisions', ['2.3', '2.4'], 3], ['First steps in Scratch', ['2.5'], 4],
		['Build a game and a calculator', ['2.6', '2.7'], 5], ['The terminal', ['2.8'], 6], ['First steps in Python', ['2.9', '2.10', '2.11'], 7], ['If, loops and lists', ['2.12', '2.13'], 8],
		['Types and errors', ['2.14'], 9], ['Your own projects', [], 10], ['Extra: micro:bit', [], 11], ['Check yourself', [], 'final-check']]},
	{n: 3, name: 'Spreadsheets', why: 'Let formulas do the work of the record book.', need: 'LibreOffice Calc (free)', sheets: ['spreadsheet-basics-step-by-step', 'formula-cheat-sheet', 'practice-exercises-with-answers'], steps: [
		['Cells, rows and columns', ['3.1', '3.2'], 1], ['Your first formulas', ['3.3'], 2], ['SUM, copying and $', ['3.4', '3.5'], 3], ['Sort, filter and charts', [], 4],
		['Sheet tabs and links', ['3.16', '3.17'], 5], ['IF, and error messages', ['3.6', '3.14'], 6], ['Totals with conditions', ['3.7'], 7], ['Lookups', ['3.8'], 8],
		['Cleaning messy text', ['3.9'], 9], ['Dates and money', ['3.10'], 10], ['Live lists and pivot tables', ['3.11', '3.12'], 11], ['Protecting the sheet', ['3.13'], 12], ['Project: the co-op ledger', ['3.15'], 13]]},
	{n: 4, name: 'Databases', why: 'Keep records that many people can use, with no repeats and no mess.', need: 'DB Browser for SQLite (free)', sheets: ['db-browser-step-by-step', 'sql-cheat-sheet', 'normalisation-worked-example', 'practice-exercises-with-answers'], steps: [
		['Why databases?', ['4.1'], 1], ['Tables and keys', ['4.2'], 2], ['Asking questions', ['4.4', '4.5'], 3], ['Counting and totals', ['4.6'], 4], ['One fact, one place', ['4.10', '4.11'], 5],
		['The normal forms', ['4.12'], 6], ['Joining tables', ['4.3', '4.7'], 7], ['Rules, changes and backups', ['4.8', '4.9'], 8], ['From spreadsheet to database', [], 9], ['PostgreSQL and project', [], 10]]},
	{n: 5, name: 'Storage Buckets', why: 'Where photos and files live, and how to keep them safe.', need: 'RustFS and rclone (free)', sheets: ['object-storage-words-and-key-naming', 'rustfs-and-rclone-step-by-step', 'practice-with-answers'], steps: [
		['Where do files live?', ['5.1'], 1], ['Buckets, objects and keys', ['5.2'], 2], ['Run your own storage', ['5.4'], 3], ['Private, public and share links', ['5.5'], 4],
		['Copies and backups', ['5.6'], 5], ['Photo in the bucket, key in the database', ['5.3'], 6], ['Project and check', [], 7]]},
	{n: 6, name: 'Apps', why: 'Build a phone app that keeps records.', need: 'An Android phone and MIT App Inventor (free, needs internet)', sheets: ['app-inventor-quick-guide', 'paper-prototype-templates', 'water-point-log-build-card'], steps: [
		['What is an app?', ['6.1'], 1], ['Draw it first', ['6.2'], 2], ['Your first app', ['6.3', '6.4'], 3], ['Livestock register, part 1', ['6.5'], 4], ['Livestock register: keep the data', [], 5],
		['Water-point log', [], 6], ['Test and share', ['6.6'], 7], ['Apps for everyone', ['6.7'], 8]]},
	{n: 7, name: 'How the Internet Works', why: 'What really happens when a phone goes online.', need: 'A computer with a terminal', sheets: ['internet-words-and-pictures', 'network-commands-cheat-sheet', 'network-shapes', 'role-play-cards'], steps: [
		['What is a network?', ['7.1'], 1], ['Addresses', ['7.2'], 2], ['Packets and routers', ['7.3', '7.4'], 3], ['Switches and network shapes', ['7.8', '7.9'], 4], ['DNS: the phonebook', ['7.5'], 5], ['Clients, servers and ports', ['7.6'], 6], ['Speed and data', ['7.7'], 7], ['Wi-Fi, mobile data and safety', [], 8]]},
	{n: 8, name: 'How Websites Work', why: 'Build a page for the co-op, and learn what makes it easy to use.', need: 'A text editor and a browser', sheets: ['web-page-cheat-sheet', 'farm-site-build-card', 'flask-coop-app-build-card'], steps: [
		['From address to page', ['8.1', '8.2'], 1], ['HTML: your first page', ['8.3'], 2], ['Lists, pictures, links, tables', ['8.9'], 3], ['CSS: the paint', ['8.4'], 4], ['JavaScript: a calculator', ['8.5', '8.6'], 5],
		['Hover, focus and cursors', ['8.10', '8.11'], 6], ['Front end and back end', ['8.7'], 7], ['A small back end', [], 8], ['Going online', ['8.8'], 9]]},
	{n: 9, name: 'Docker', why: 'Pack your whole system so it runs the same everywhere.', need: 'Docker (free) and 8 GB of memory', sheets: ['docker-words-and-pictures', 'docker-cheat-sheet', 'compose-project-build-card'], steps: [
		['Why containers?', ['9.1', '9.2'], 1], ['First commands', ['9.3'], 2], ['Images and containers', [], 3], ['Ports', ['9.4'], 4], ['Volumes: keeping data', ['9.5'], 5], ['Your own image', ['9.6'], 6], ['Compose: the whole system', ['9.7'], 7], ['Good habits', [], 8]]},
	{n: 10, name: 'AI and Algorithms', why: 'How machines learn from examples, and when not to trust them.', need: 'A browser with internet, and Python', sheets: ['how-ai-works-fundamentals', 'ai-basics-and-teachable-machine-guide', 'chatbots-good-questions-and-safety', 'spot-the-ai-scam'], steps: [
		['What is an algorithm?', ['10.1'], 1], ['Rules or learning?', ['10.2', '10.3'], 2], ['How a machine learns', ['10.4'], 3], ['Predict from examples', ['10.4b'], 4], ['Train your first model', ['10.6'], 5], ['Leaf health project', [], 6],
		['Good and bad examples', ['10.5'], 7], ['How chatbots write', ['10.7'], 8], ['Asking good questions', ['10.8'], 9], ['Limits and privacy', ['10.10'], 10], ['AI writes code; you check it', ['10.9'], 11], ['AI in our world', [], 12]]},
	{n: 11, name: 'Speed and Big O', why: 'Why some programs crawl when the data grows, and how to fix them.', need: 'Python', sheets: ['big-o-cheat-sheet', 'speed-lab-code', 'find-the-slow-part-practice'], steps: [
		['Counting steps', ['11.1', '11.2'], 1], ['Big O in plain words', ['11.3'], 2], ['Loops inside loops', ['11.4', '11.5'], 3], ['Binary search', ['11.6'], 4], ['Sorting race', ['11.7'], 5],
		['Dictionaries and sets', ['11.8'], 6], ['Database indexes', ['11.9'], 7], ['The exponential trap', ['11.10'], 8], ['Measure first: final project', ['11.11'], 9]]},
	{n: 12, name: 'Drones', why: 'Fly safely, program a flight, and know the parts.', need: 'A small trainer drone, with an experienced adult beside you for batteries, building and flying', sheets: ['controls-and-safety-card', 'lipo-battery-safety', 'preflight-checklist-and-logbook', 'simulators-to-try'], steps: [
		['Safety and the law', ['12.1'], 1], ['Battery safety', ['12.2'], 2], ['How a drone flies', ['12.3', '12.6'], 3], ['The controls', ['12.4', '12.11'], 4], ['First flights', ['12.5'], 5], ['Program a flight', ['12.8'], 6], ['Building a kit', ['12.7'], 7], ['FPV and other drones', ['12.10'], 8], ['Drones at work', ['12.9'], 9]]},
];
