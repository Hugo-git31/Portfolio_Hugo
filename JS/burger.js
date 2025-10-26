  
    const burger = document.getElementById('burger');
    const navLinks = document.getElementById('nav-links');
    const closeMenu = document.getElementById('close-menu');
    burger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      burger.classList.toggle('toggle');
    });
    closeMenu.addEventListener('click', () => {
      navLinks.classList.remove('active');
      burger.classList.remove('toggle');
    });
    const selectLang = document.getElementById("lang-select");
    const langSwitch = document.getElementById("lang-switch");
    selectLang.addEventListener("change", () => {
      if (selectLang.value === "fr") {
        langSwitch.classList.add("fr");
        langSwitch.classList.remove("en");
      } else {
        langSwitch.classList.add("en");
        langSwitch.classList.remove("fr");
      }
    });
