

var books = ['fiction', 'horror', 'literary', 'science'];
var Student = { firstName:'joe', university:'bharathiyar', studentid:'007' };

var newArray = [...books, ...Object.values(Student)];

console.log(newArray);

