import fs from 'fs';
import Employee from './Employee.js';
let e1=new Employee("Moshe",5000);
let e2=new Employee("Yossi",6000);
let e3=new Employee("Dudi",5500);
const file1= `${e1.name}.txt`;
const file2= `${e2.name}.txt`;
const file3= `${e3.name}.txt`;
let content=`ID: ${e1.id} Name: ${e1.name} Salary: ${e1.salary}\n`;
content+=`ID: ${e2.id} Name: ${e2.name} Salary: ${e2.salary}\n`;
content+=`ID: ${e3.id} Name: ${e3.name} Salary: ${e3.salary}\n`;
 fs.appendFileSync(file1, content, 'utf8');
fs.appendFile(file2, content, 'utf8', (err) => {
    if (err) {
        console.error('Error writing file2:', err);
    } else {
        console.log('file2 written successfully');
    }
});
fs.promises.appendFile(file3, content, 'utf8').then(() => {
    console.log('file3 written successfully');
}).catch((err) => {
    console.error('Error writing file3:', err);
});
fs.appendFileSync(file2, 'admire: 3\n', 'utf8');
const data1= fs.readFileSync(file1, 'utf8');
const data2= fs.readFileSync(file2, 'utf8');
const data3= fs.readFileSync(file3, 'utf8');
console.log('Data from file1:\n', data1);
console.log('Data from file2:\n', data2);
console.log('Data from file3:\n', data3);

