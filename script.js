console.log("Script Started");

function start() {
    console.log("click");

    // Create heading h1
    let heading = document.createElement("h1");
    
    //Set the text of the heading
    heading.innerText = "Attendance";
    // Set some style
    heading.style.color = "blue"
    heading.style.textDecoration = "underline";

    //Add heading to the page
    document.body.appendChild(heading);

    // Prompt for name
    let userName = prompt("Enter your name");
    console.log("User name: " + userName);

    addName(userName);

    
}

function addName(newName) {
    let subHeading = document.createElement("h2");

    subHeading.innerText = newName;
    document.body.appendChild(subHeading);
}