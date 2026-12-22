// variable scope = where a variable is recognized
//                  and accessible (local vs global)

function function1(){
    let x = 1; // local scope
    console.log(x);
}

function function2(){
    let x = 2; // local scope
    console.log(x);
}

function1();                                            