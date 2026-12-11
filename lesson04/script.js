//JSON is a format / way to write text (looks like JavaScript Objects)
//both wrap in {}
//pairs sepearated by comma (none at end bc nothing is coming next)
//objects wrapped in {}
//arrays wrapped in []

let text = '{"name": "Biscuit", "age": 4}'; //string of an object
let pet = JSON.parse(text);
console.log(pet.name);
console.log(pet.age);
//parse it to use dot notation to access the values (e.g. pet.name, pet.age)

let pet2 = '{"name": "Biscuit", "age": 4}';
let text2 = JSON.stringify(pet2);
console.log(text2);

let text3 = '{"name": "Maya", "grade": 12, "classes": ["Web", "Math"]}';
let student = JSON.parse(text3);
console.log(student.name);
console.log(student.grade);
console.log(student.classes[0]);
console.log(student.classes.length);

let xhr = new XMLHttpRequest();
xhr.open('GET', 'data.json');
xhr.onload = function() {
    let data = JSON.parse(this.responseText);
    console.log(data);
    console.log(data[0].address.city);
    console.log(data[1].address.city);
    console.log(data[2].address.city);
    console.log(data[1].email);
    console.log(`${data[4].firstName} ${data[4].lastName} lives at ${data[4].address.street} in ${data[4].address.city}, ${data[4].address.state}`);
}

xhr.send();

