async function fetchUserData() {
    const response = await fetch("data/user.json");
    const data = await response.json();
    console.log(data);
    displayUsersData(data); // fixed name
}

fetchUserData();

function displayUsersData(usersArray) {
    const container = document.getElementById("user-container");
    let htmlOutput = "";

    usersArray.forEach(user => {
        htmlOutput += `
            <p>
            <b>${user.firstName}</b><br>
            Last Name: ${user.lastName}<br>
            Premium: ${user.isActive ? "Yes" : "No"}<br>
            Age: ${user.age}
            </p>
        `;
    });

    container.innerHTML = htmlOutput;
}