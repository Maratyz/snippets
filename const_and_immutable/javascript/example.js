const number = 42;
const person = {
  "first_name": "hello",
  "last_name": "world",
};

// expect error as number is declared as const
try {
  number = 99;
} catch (err) {
  console.log(err);
}

// expect error as person is declared as const
try {
  person = {
    "first_name": "no hello",
    "last_name": "no world",
  };
} catch (err) {
  console.log(err);
}

// person itself is const, but its properties can be changed, 
// so this should work without error
try {
  person.first_name = "new hello";
} catch (err) {
  console.log(err);
}

console.log(number); // 42
console.log(person); // { first_name: 'new hello', last_name: 'world' }
