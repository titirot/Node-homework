export default class Employee{
    static cnt = 0;
    constructor(name, salary){
      this.id = ++Employee.cnt;
      this.name = name;
      this.salary = salary;
    }

}