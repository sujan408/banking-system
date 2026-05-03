let currentUser = null;
let generatedOTP = null;

// Send OTP
function sendOTP() {
    generatedOTP = Math.floor(1000 + Math.random() * 9000);
    alert("Your OTP is: " + generatedOTP); // simulation
}

// Verify OTP and register
function verifyOTP() {
    let otp = document.getElementById("otpInput").value;

    if (otp == generatedOTP) {
        let user = {
            name: document.getElementById("rname").value,
            phone: document.getElementById("rphone").value,
            pass: document.getElementById("rpass").value,
            balance: 1000
        };

        localStorage.setItem(user.phone, JSON.stringify(user));
        alert("Account Created!");
    } else {
        alert("Wrong OTP");
    }
}

// Login
function login() {
    let phone = document.getElementById("lphone").value;
    let pass = document.getElementById("lpass").value;

    let data = localStorage.getItem(phone);

    if (data) {
        let user = JSON.parse(data);

        if (user.pass === pass) {
            currentUser = user;
            showDashboard();
        } else {
            alert("Wrong Password");
        }
    } else {
        alert("User not found");
    }
}

// Show Dashboard
function showDashboard() {
    document.getElementById("dashboard").style.display = "block";
    document.getElementById("login").style.display = "none";
    document.getElementById("register").style.display = "none";

    document.getElementById("userName").innerText = currentUser.name;
    document.getElementById("balance").innerText = currentUser.balance;
}

// Deposit
function deposit() {
    let amount = parseInt(document.getElementById("depositAmount").value);

    if (amount > 0) {
        currentUser.balance += amount;
        updateUser();
    }
}

// Transfer Money
function transfer() {
    let receiverPhone = document.getElementById("receiver").value;
    let amount = parseInt(document.getElementById("amount").value);

    let receiverData = localStorage.getItem(receiverPhone);

    if (!receiverData) {
        alert("Receiver not found");
        return;
    }

    if (amount > 0 && amount <= currentUser.balance) {
        let receiver = JSON.parse(receiverData);

        currentUser.balance -= amount;
        receiver.balance += amount;

        localStorage.setItem(receiver.phone, JSON.stringify(receiver));
        updateUser();

        alert("Transfer Successful!");
    } else {
        alert("Insufficient Balance");
    }
}

// Update user data
function updateUser() {
    localStorage.setItem(currentUser.phone, JSON.stringify(currentUser));
    document.getElementById("balance").innerText = currentUser.balance;
}

// Logout
function logout() {
    location.reload();
}