const userservice = require('./userService');
const bookservice = require('./bookService');
const { Book } = require('./book');


userservice.add(9999,"kk","kkk");
bookservice.add("kkb","kkk");
userservice.add(9888,"kk","jjj");
bookservice.add("bbb","kk");

const a=Number(process.argv[2]);
const a1 = bookservice.ById(a);
const b=Number(process.argv[2]);
const b1 = userservice.ById(b);
if(b1.preBook==a1.kategory){
 if(a1.mushal==false){
    if(b1.isMushal==false){
        a1.mushal=true;
        b1.isMushal=true;}
        else
        console.log("user mushal");   
}
else
    console.log("book mushal");}
else
console.log("not prebooked");

