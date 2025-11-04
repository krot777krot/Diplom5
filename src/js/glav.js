    document.addEventListener('DOMContentLoaded', function(){
        const id = localStorage.getItem('currentUserId');
        if(!id){
            // Если никто не залогинен — отправляем на вход
            window.location.href = 'vhod.html';
            return;
        }

        let progilBtn = document.getElementById("grofilBtn");


        progilBtn.addEventListener("click", () => {
            window.location.href = "profil.html"
        })








        let evaTop = document.querySelector(".avatar")

        const userFromStorage = JSON.parse(localStorage.getItem("users")) || [];
        const currentUserID = parseInt(localStorage.getItem("currentUserId"))
        const currentUSer = userFromStorage.find(user => user.id === currentUserID);


        if (currentUSer && currentUSer.avatar) {
            evaTop.src = currentUSer.avatar;
            }
      
    });