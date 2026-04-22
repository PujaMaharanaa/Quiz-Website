function register() {
    let u = username.value;
    let e = email.value;
    let p = password.value;

    let users = getUsers();

    if (users.find(user => user.email === e)) {
        alert("Email already exists");
        return;
    }

    users.push({ username: u, email: e, password: p });
    saveUsers(users);

    location = "index.html";
}

function login() {
    let e = email.value;
    let p = password.value;

    let user = getUsers().find(
        user => user.email === e && user.password === p
    );

    if (!user) {
        alert("Invalid Login");
        return;
    }

    localStorage.setItem("isLoggedIn", true);
    localStorage.setItem("currentUser", user.username);

    location = "dashboard.html";
}

function logout() {
    localStorage.clear();
    location = "index.html";
}

if (document.getElementById("welcome")) {
    welcome.innerText =
        "Welcome " + localStorage.getItem("currentUser");
}