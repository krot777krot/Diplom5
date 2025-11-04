    document.addEventListener('DOMContentLoaded', function(){
        const id = localStorage.getItem('currentUserId');
        if(!id){
            // Если никто не залогинен — отправляем на вход
            window.location.href = 'vhod.html';
            return;
        }

        let progilBtn = document.getElementById("grofilBtn");
        let ava = document.querySelector(".avater")
        let evaTop = document.querySelector(".avatar")
        let changeAva = document.getElementById("fileInput")

        let li1 = document.querySelector(".li1");
        let li2 = document.querySelector(".li2");
        let li3 = document.querySelector(".li3");

        const overlay = document.querySelector(".overlay");
        const openOverButton = document.querySelector(".open-BtnOverlay");
        const closeOverButton = document.querySelector(".close-btn");
        const modalOverlay = document.querySelector(".modal");

        


        const userFromStorage = JSON.parse(localStorage.getItem("users")) || [];
        const currentUserID = parseInt(localStorage.getItem("currentUserId"))
  

        const currentUSer = userFromStorage.find(user => user.id === currentUserID);
   

        ava.addEventListener("click", () => {
            changeAva.click();
        })

        progilBtn.addEventListener("click", () => {
            window.location.href = "glav.html"
        })

        changeAva.addEventListener("change", () => {
            const file = changeAva.files[0];
            if (!file || !currentUSer) return;

            const reader = new FileReader();
            reader.onload = function(e){
                    const imageUrl = e.target.result;
                    ava.src = imageUrl;
                    evaTop.src = imageUrl;

                    currentUSer.avatar = imageUrl;

                    localStorage.setItem("users", JSON.stringify(userFromStorage))
            }
            reader.readAsDataURL(file);
            
        })
       

        li1.textContent = currentUSer.id;
        li2.textContent = currentUSer.email;
        li3.textContent = currentUSer.createdAt;

        let bg = document.querySelector(".center");
        const bgInput = document.getElementById('bgInput');
        const changeBgBtn = document.getElementById('changeBgBtn');

        
        changeBgBtn.addEventListener('click', () => {
            bgInput.click();
        });

          bgInput.addEventListener('change', () => {
            const file = bgInput.files[0];
            if (!file || !currentUSer) return;

            const reader = new FileReader();
            reader.onload = e => {
            const bgUrl = e.target.result;
            bg.style.backgroundImage = `url(${bgUrl})`;

            // Сохраняем в user
            currentUSer.background = bgUrl;
            localStorage.setItem('users', JSON.stringify(userFromStorage));
            };

        reader.readAsDataURL(file);
        });
        if (currentUSer && currentUSer.avatar) {
            ava.src = currentUSer.avatar;
            evaTop.src = currentUSer.avatar;
        }
        if (currentUSer && currentUSer.background) {
            bg.style.backgroundImage = `url(${currentUSer.background})`;
        }

        openOverButton.addEventListener("click", () => {
            
            overlay.style.display = "flex";
            requestAnimationFrame(() => {
                modalOverlay.classList.add("active");
            })
            

        })

        closeOverButton.addEventListener("click", () => {
            modalOverlay.classList.remove("active");

            overlay.style.display = "none";
            

            
        })
      
    });