const user = {
  name: 'John Smith',
  age: 35,
};

const json = JSON.stringify(user);

const user2 = JSON.parse(json);


function serializeCircular() {
  const room = {
    number: 23,
  };

  const meetup = {
    title: 'Conference',
    occupiedBy: [{ name: 'John' }, { name: 'Alice' }],
    place: room,
  };

  room.occupiedBy = meetup;
  meetup.self = meetup;

  return JSON.stringify(meetup, function replacer(key, value) {
    return (key !== '' && value === meetup) ? undefined : value;
  });
}