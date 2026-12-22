// console.time() = tool that allows you to measure the time it takes
//                               for a section of code or process to execute
//                               Great for identifying performance "bottlenecks"

// console.time("label"); = starts a timer with a label
// console.timeEnd("label"); = stops the timer and logs the time elapsed since it started



// console.time("for loop");
// for (let i = 0; i < 1000000; i++) {
//     // some code
// }
// console.timeEnd("for loop");



function loadData(){

    console.time("loadData");

    for(let i = 0; i < 1000000; i++){
        //pretend to load some data
    }

    console.timeEnd("loadData");
}

function processData(){

    console.time("processData");

    for(let i = 0; i < 1000000; i++){
        //pretend to process some data
    }
    
    console.timeEnd("processData");
}

loadData();
processData();