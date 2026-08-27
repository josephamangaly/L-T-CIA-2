//QUESTION 1
console.log("Task Logger Started");


//QUESTION 2
const fs = require('fs');
fs.readFile('tasks.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log(data);
});
console.log("Reading file...");


//QUESTION 3
const fs = require('fs');

fs.readFile('tasks.txt', 'utf8', (err, data) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log(data);
});


//QUESTON 4
const fs = require('fs');

const task = "Complete Node.js assignment";
console.log(new Date(), task);


//QUESTION 5
const task = process.argv[2];

console.log("Task:", task);

process.stdin.setEncoding("utf8");

console.log("Save this task? (y/n)");

process.stdin.on("data", (answer) => {
    if (answer.trim().toLowerCase() === "y") {
        console.log("Task saved:", task);
    } else {
        console.log("Task not saved.");
    }
    process.exit();
});


//QUESTION 6
console.log("Task Logger Started - Updated");


//QUESTION 8
const fs = require('fs');

function saveTaskCallback(task, callback) {
    fs.appendFile('tasks.txt', task + '\n', (err) => {
        if (err) {
            callback(err);
        } else {
            callback(null);
        }
    });
}
saveTaskCallback('Complete Node.js assignment', (err) => {
    if (err) {
        console.log('Failed to save task');
    } else {
        console.log('Task saved successfully');
    }
});


//QUESTION 9
let taskCount = 0;

// Reminder after 5 seconds
setTimeout(() => {
    console.log("Reminder: review your tasks");
}, 5000);

// Print task count every 3 seconds
const interval = setInterval(() => {
    console.log("Tasks logged so far:", taskCount);
}, 3000);

// Stop after 15 seconds
setTimeout(() => {
    clearInterval(interval);
    console.log("Task counter stopped.");
}, 15000);


//QUESTION 10
const fs = require("fs");

// Promise-based function
function saveTaskPromise(task) {
    return fs.promises.appendFile("tasks.txt", task + "\n");
}

// Calling the function
saveTaskPromise("Complete JavaScript assignment")
    .then(() => {
        console.log("Task saved successfully!");
    })
    .catch((error) => {
        console.log("Failed to save task:", error.message);
    });



//QUESTION 11
const fs = require("fs");

function saveTaskPromise(task) {
    return fs.promises.appendFile("wrong-folder/tasks.txt", task + "\n");
}

async function saveTaskAsync(task) {
    try {
        await saveTaskPromise(task);
        console.log("Task saved successfully!");
    } catch (error) {
        console.log("Error:", error.message);
    }
}

saveTaskAsync("Complete Task 11");
