class Book{
    static cnt=0;
    constructor(name,kategory){
      this.id=++Book.cnt;
      this.name=name;
      this.kategory=kategory;
      this.mushal=false; 
    }
   
}
module.exports = { Book };