 const sidebar = document.querySelector(".sidebar");
  const toggleBtn = document.querySelector(".toggle-sidebar");

  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("show");
  });
   const modalRegister = document.getElementById("modal-register");
  const modalLogin = document.getElementById("modal-login");

  const btnRegister = document.querySelector('a[href="#register"]'); 
  const btnLogin = document.querySelector('a[href="#job-gallery"]'); 

  const closeRegister = document.querySelector("[data-close-register]");
  const closeLogin = document.querySelector("[data-close-login]");

  btnRegister.addEventListener("click", e => {
    e.preventDefault();
    modalRegister.style.display = "flex";
  });

  btnLogin.addEventListener("click", e => {
    e.preventDefault();
    modalLogin.style.display = "flex";
  });

  
  closeRegister.addEventListener("click", () => {
    modalRegister.style.display = "none";
  });

  closeLogin.addEventListener("click", () => {
    modalLogin.style.display = "none";
  });

  
  window.addEventListener("click", e => {
    if (e.target === modalRegister) modalRegister.style.display = "none";
    if (e.target === modalLogin) modalLogin.style.display = "none";
  });