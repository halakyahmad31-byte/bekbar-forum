function register() {
  let user = {
    name: regName.value,
    email: regEmail.value,
    password: regPassword.value
  };
  localStorage.setItem("user", JSON.stringify(user));
  alert("تم إنشاء الحساب");
  window.location = "index.html";
}

function login() {
  let user = JSON.parse(localStorage.getItem("user"));
  if (!user) return alert("لا يوجد حساب");

  if (
    loginEmail.value === user.email &&
    loginPassword.value === user.password
  ) {
    localStorage.setItem("loggedIn", "true");
    window.location = "forum.html";
  } else {
    alert("بيانات خاطئة");
  }
}

function logout() {
  localStorage.removeItem("loggedIn");
  window.location = "index.html";
}

function addPost() {
  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.push(postContent.value);
  localStorage.setItem("posts", JSON.stringify(posts));
  postContent.value = "";
  loadPosts();
}

function loadPosts() {
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location = "index.html";
  }

  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  postsDiv = document.getElementById("posts");
  postsDiv.innerHTML = "";

  posts.forEach(p => {
    let div = document.createElement("div");
    div.className = "post";
    div.innerText = p;
    postsDiv.appendChild(div);
  });
}