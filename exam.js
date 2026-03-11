class student {
    constructor(name, age, grade) {
        this.name = name;
        this.age = age;
        this.grade = grade;
    }
   info () {
    console.log("Name " + this.name);
    console.log("Age " + this.age);
    console.log("Grade " + this.grade);
    }

}
const students = [
    new student("Ali",20,90),
    new student("sara",21,85),
    new student("Ahmad",18,95),
];
const printStudents = () => {

  students.forEach(student => {
    student.info();
  });

};
printStudents(students);