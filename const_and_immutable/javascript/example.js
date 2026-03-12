const person = {
  "first_name": "hello",
  "last_name": "world",
};

// person itself is const, but its properties can be changed, 
// so this should work without error
try {
  /**
   *  declare a const variable `person_with_same_name` and assign it the value of `person`
   *  assign a new value to the `first_name` property of `person_with_same_name`
   *  since `person_with_same_name` is a reference to the same object as `person`, 
   *  changing the `first_name` property of `person_with_same_name` will also change the `first_name` property of `person`
   */

  const person_with_same_name = person;
  person_with_same_name.first_name = "new hello";
  /**
   * assign new value to a const variable will throw the TypeError: Assignment to constant variable.
   */
  person_with_same_name = {};
} catch (err) {
  console.log(err);
}

console.log(person); // { first_name: 'new hello', last_name: 'world' }
