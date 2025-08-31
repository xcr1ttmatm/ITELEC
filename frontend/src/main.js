import JSConfetti from 'js-confetti'

const jsConfetti = new JSConfetti()


// Fetch and display all users
async function fetchAllUsers() {
  try {
    const response = await axios.get("http://localhost:3000/api/users");
    const users = response.data.users;
    let usersHtml = '<div id="usersList" style="max-width:350px;margin:30px auto 0 auto;padding:18px 24px;background:#fff;border-radius:12px;box-shadow:0 2px 12px rgba(0,0,0,0.07);"><h4 style="color:#0078d7;">All Users</h4>';
    if (users.length === 0) {
      usersHtml += '<div style="color:#888;">No users yet.</div>';
    } else {
      usersHtml += '<ul style="padding-left:0;list-style:none;">';
      users.forEach(u => {
        usersHtml += `<li style="margin-bottom:14px;"><span style='color:#333;font-weight:500;'>Name:</span> ${u.name}<br><span style='color:#333;font-weight:500;'>Mail:</span> ${u.mail}</li>`;
      });
      usersHtml += '</ul>';
    }
    usersHtml += '</div>';
    let usersBox = document.getElementById("usersList");
    if (usersBox) {
      usersBox.outerHTML = usersHtml;
    } else {
      document.body.insertAdjacentHTML('beforeend', usersHtml);
    }
  } catch (error) {
    console.error("Error fetching users:", error);
  }
}
import axios from "axios";


const app = document.querySelector("#app");

// Add simple chatbox UI
app.innerHTML += `
  <div id="chatbox">
    <label>Name: <input type="text" id="nameBox" /></label><br>
    <label>Mail: <input type="email" id="mailBox" /></label><br>
    <button id="sendBtn">Send</button>
    <div id="chatMessages"></div>
  </div>
`;


async function fetchUser() {
  try {
    const response = await axios.get("http://localhost:3000/api/user");
    const message = response.data.message;
    document.getElementById("chatMessages").innerHTML = message;
  } catch (error) {
    console.error("Error fetching user:", error);
  }
}


async function addUser(name, mail) {
  try {
    const response = await axios.post("http://localhost:3000/api/addUser", { name, mail });
    const message = response.data.message;
    document.getElementById("chatMessages").innerHTML = message;
  } catch (error) {
    console.error("Error adding user:", error);
  }
}



fetchUser();
fetchAllUsers();

// Handle chatbox send button
document.getElementById("sendBtn").addEventListener("click", async () => {
  const name = document.getElementById("nameBox").value;
  const mail = document.getElementById("mailBox").value;
  if (!name || !mail) {
    alert("Please enter both name and mail.");
    return;
  }
  await addUser(name, mail);
  jsConfetti.addConfetti()
  await fetchAllUsers();
});