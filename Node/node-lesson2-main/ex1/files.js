import fs from 'fs';
import colors from 'colors';
const data=fs.readFileSync('./t.txt', 'utf8');
const words = data.split(/\s+/);
const color=['red', 'green', 'blue', 'yellow', 'cyan'];
for (let index = 0; index < 5; index++) {
     console.log(words[index][color[index]]);
    
}
colors.setTheme({
  custom: ['green', 'underline']
});

console.log('test'.custom);