function signup() {
    var name = document.getElementById("signupname").value;
    var email = document.getElementById("email").value
    var password = document.getElementById("password").value

    if (name && email && password) {
        var user = {
            name: name,
            email: email,
            password: password,
        };
        localStorage.setItem("user",JSON.stringify(user));
        alert("signup suceefull");
    }
    else{
        alert("please fill all field")
    };
}



function login() {
    var email = document.getElementById("loginemail").value;
    var password = document.getElementById("loginpassword").value;

    var storeddata = JSON.parse(localStorage.getItem("user"));

    if (storeddata && storeddata.email === email && storeddata.password === password
    ) { localStorage.setItem("isLoggedIn", "true");
        alert("Login successful! Welcome, " + storeddata.name);
   
        setTimeout(() => {
      window.location.href = "next.html";  // ← yahan tum apna page likh do
    }, 1000); 
} 
    else {
        alert("Incorrect email or password!");
    };
    
}                                                                                           

// function logout() {
//     localStorage.removeItem("user");
//     window.location.href = "index.html";
//     alert("User data removed (Logout successful).");
// }

// function clearAll() {
//     localStorage.clear();
//     alert("All data cleared from localStorage.");
// }



