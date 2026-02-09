let messages = [
  { text: 'Hello', from: 'John' },
  { text: 'How goes?', from: 'Alice' },
  { text: 'See you soon', from: 'Alice' },
];

const readMessages = new WeakSet();

readMessages.add(messages[0]);
readMessages.add(messages[1]);

messages.shift();


const readMap = new WeakMap();

function markAsRead(message) {
  readMap.set(message, new Date());
}
