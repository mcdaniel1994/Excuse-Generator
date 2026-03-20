
// Array of possible subjects for excuses
const who = [
	"My dog",
	"My grandma",
	"The mailman",
	"A random stranger"
];

// Array of past tense actions for excuses
const action = [
	"ate",
	"lost",
	"broke",
	"hid"
];

// Array of objects or situations for excuses
const what = [
	"my homework",
	"the keys",
	"the report",
	"my phone"
];

// Array of time references for excuses
const when = [
	"today",
	"yesterday",
	"this morning",
	"last night"
];

// Get a random value from the 'who' array
const randomWho = who[Math.floor(Math.random() * who.length)];

// Get a random value from the 'action' array
const randomAction = action[Math.floor(Math.random() * action.length)];

// Get a random value from the 'what' array
const randomWhat = what[Math.floor(Math.random() * what.length)];

// Get a random value from the 'when' array
const randomWhen = when[Math.floor(Math.random() * when.length)];

// Concatenate the random values into a single excuse sentence
const excuse = `${randomWho} ${randomAction} ${randomWhat} ${randomWhen}.`;

// Print the excuse to the console
console.log(excuse);
