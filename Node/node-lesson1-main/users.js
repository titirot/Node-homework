class User{
    static cnt=0;
    constructor(tz,userName,preBook){
      this.id=++User.cnt;
     this.tz=tz;
     this.userName=userName;
     this.preBook=preBook;
     this.isMushal=false; 
    }
   
}
module.exports = { User };