function cekUsername() {
    const username = document.getElementById("username").value;
    console.log("Username diketik:", username);
}

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "" || password === "") {
        alert("Username dan password tidak boleh kosong!");
        return;
    }

    if (username === "uyab" && password === "botak") {
        alert("Login Berhasil!");
        console.log("User login:", username);
    } else {
        alert("Username atau password salah!");
        console.log("Login gagal");
    }
}
