
// =====================================
// MENU DE NAVEGAÇÃO
// =====================================

// Busca o botão do menu no HTML
const menuToggle = document.getElementById("menuToggle");

// Busca a lista de links do menu
const navLinks = document.getElementById("navLinks");


// Quando clicar no botão, abre ou fecha o menu
menuToggle.addEventListener("click", function() {

    // Adiciona ou remove a classe "active"
    navLinks.classList.toggle("active");

});


// =====================================
// FECHAR MENU AO CLICAR EM UM LINK
// =====================================

// Busca todos os links que estão dentro do menu
const menuItems = navLinks.querySelectorAll("a");

// Percorre cada link
menuItems.forEach(function(item) {

    // Quando clicar em um link, fecha o menu
    item.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});

