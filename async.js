// Javascript is a single-threated language and executes one command at a time.
function main() {
    console.log("First execution");
    console.log("Second execution");
    console.log("Third execution");
}
main(); // First execution, Second execution, Third execution executed one after another

function delayedExecution() {
    console.log("Command 1");
    setTimeout( () => {
        console.log("command 2"), 2000
    });
    console.log("Command 3");
}
delayedExecution(); // Command 1, Command 3, Command 2 (after 2 seconds) because set-timout is last in the event loop.

// async function with a promise
async function asyncFunction() {
    console.log("This is the start of the program");
    
    const newPromise = new Promise( (resolve, reject) => {
        setTimeout( () => {
            console.log("This stops the program until code is excecuted")
            resolve();
        }, 3000)})
    await newPromise;
    console.log("This is the end of the program");
};

asyncFunction(); // This is the start of the program, This stops the program until code is executed (after 3 seconds), This is the end of the program.

// async function with fetch
async function fetchData() {
    console.log("Fetching data...");
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    const data = await response.json();
    console.log("Data fetched:", data);
}
fetchData(); // Fetching data..., Data fetched: {userId: 1, id: 1, title: "...", body: "..."}