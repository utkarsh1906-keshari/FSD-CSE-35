// Switch = can be an efficent replacement of many else if statement

let day =1;

switch(day){
    case 1:
        console.log("It is monday");
        break;
    case 2:
        console.log("It is tuesday");
        break;
    case 3:
        console.log("It is wednesday");
        break;
    case 4:
        console.log("It is thrusday");
        break;
    case 5:
        console.log("It is friday");
        break;
    case 6:
        console.log("It is saturaday");
        break;
    case 7:
        console.log("It is sunday");
        break; 
    default:
        console.log(`${day} is not a day`);

}


let testScore = 33;
let letterGrade;

switch(true){
    case testScore > 90:
        letterGrade = "A";
        break;
    case testScore > 80:
        letterGrade = "B";
        break;
    case testScore >= 70:
        letterGrade = "C";
        break;
    case testScore >= 60:
        letterGrade = "D";
        break;
    default:
        letterGrade = "F";

}

console.log(letterGrade);