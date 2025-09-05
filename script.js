// ############## OBJECT LITERAL ##################
// ############## OBJECT LITERAL ##################

let personOne = {
  fName: "shanto",
  lName: "kumar",
  fullName: () => {
    return `${personOne.fName} ${personOne.lName}`;
  },
};

// ############# OBJECT INSTANCE ####################
// ############# OBJECT INSTANCE ####################

let person = Object();

(person.fName = "shanto"),
  (person.fullName = () => {
    return `${person.fName}`;
  });

// ############# OBJECT CONSTRUCTORS ####################
// ############# OBJECT CONSTRUCTORS ####################

function More() {
  (this.fName = "shanto"),
    (this.lName = "kumar"),
    (this.fullName = () => {
      return `${this.fName} ${this.lName}`;
    });
}

const CreateBio = More(); //TODO: ########## This is object instance

// ################### CLASS ###################
// ################### CLASS ###################

class personTwo {
  fName = "shanto";
  lName = "kumar";
  fullName = () => {
    return `${this.fName} ${this.lName}`;
  };
}

const personBio = new personTwo(); //TODO: ########## This is object instance

// ################### CLASS REDECLARE USING CLASS EXPRESSION  but Failed ###################
// ################### CLASS REDECLARE USING CLASS EXPRESSION but Failed ###################

let personThree = class {
  fName = "shanto";
  lName = "kumar";
  fullName = () => {
    return `${this.fName} ${this.lName}`;
  };
};

// ################### CLASS CONSTRUCTOR ###################
// ################### CLASS CONSTRUCTOR ###################

class personFour {
  constructor(fName, lName) {
    this.fName = fName;
    this.lName = lName;
  }

  fullName = () => {
    return `${this.fName} ${this.lName}`;
  };
}
const personBio2 = new personFour("shanto", "kumar");

// ################### CHANGE CLASS PROPERTY VALUE BY CONSTRUCTOR  ###################
// ################### CHANGE CLASS PROPERTY VALUE BY CONSTRUCTOR  ###################

class personFive {
  fName = "miraz";
  lName = "uddin";

  constructor(fN, lN) {
    this.fName = fN;
    this.lName = lN;
  }

  fullName = () => {
    return `${this.fName} ${this.lName}`;
  };
}
const personBio3 = new personFive("shanto", "kumar");

// ################### GETTER AND SETTER  ###################
// ################### GETTER AND SETTER  ###################

class product {
  set SetPrice(value) {
    this.price = value;
  }

  get GetPrice() {
    return this.price;
  }
}
const personBio4 = new product();
personBio4.SetPrice = 500;

// ################### STATIC KEYWORD  ###################
// ################### STATIC KEYWORD  ###################

class product2 {
  static pName = "potato";
  static pPrice = 50;

  static GetPrice() {
    return ` ${this.pName} - ${this.pPrice}`;
  }
}

//console.log(product2.GetPrice()); // TODO: without object call

// ################### INHERITANCE  ###################
// ################### INHERITANCE  ###################

class Father {
  resources = "10 kata jomi";
  num = 1;
}

class Son extends Father {
  req() {
    return `i get ${this.resources}`;
  }
}

const SonObj = new Son();

// ################### INHERITANCE STATIC ###################
// ################### INHERITANCE STATIC ###################

class Father1 {
  static getFather() {
    return "i am your father";
  }
}

class Son2 extends Father1 {
  static getSon() {
    return "i am your son";
  }
}

// console.log(Father1.getFather());

// console.log(Father1.getSon());

// console.log(Son2.getFather());

// console.log(Son2.getSon());

// ################### OVERRIDING ###################
// ################### OVERRIDING ###################

class Father3 {
  addNumber() {
    let num = 10;
    let num2 = 20;
    console.log(num + num2);
  }
}

class Son3 extends Father3 {
    addNumber() {
        let num = 100;
        let num2 = 200;
        console.log(num + num2);
      }
}

const sum = new Son3()
sum.addNumber()
