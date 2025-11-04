
document.addEventListener("DOMContentLoaded", function() {
    const email = document.querySelector(".reg__place1");
    const password = document.querySelector(".reg__place2");
    const confirmPassword = document.querySelector(".reg__place3");

    const errorEmail = document.getElementById("emailError");
    const errorPassword = document.getElementById("passswordError");
    const errorConfirmPassword = document.getElementById("passwordConfirmError");

    const registerBtn = document.querySelector(".reg__a1 button");

    const regWindow = document.querySelector(".reg");

    function isEmail(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);}
    function show(el) {el.classList.add("visible");}
    function hide(el) {el.classList.remove("visible");}

    let currentHeight = 545;
    let EXTRA_PER_ERROR = 25;

    function adjustHeight() {
        const errors = [errorEmail, errorPassword, errorConfirmPassword];
        let visibleCount = 0;
        for (const e of errors) {
            if (window.getComputedStyle(e).display !== "none") visibleCount++;
        }
        let newHeight = currentHeight + EXTRA_PER_ERROR * visibleCount;
        regWindow.style.height = newHeight + "px";
    }

    function validate(){

        let ok = true;
        if(!isEmail(email.value.trim())) {
            show(errorEmail); ok = false; errorEmail.textContent = "почта невведена или введена некорректно"; 
        } else{hide(errorEmail);
        }
        if(!password.value || password.value.length<8){
            show(errorPassword); ok = false;
        } else{hide(errorPassword);

        }
        if(password.value !== confirmPassword.value){show(errorConfirmPassword); ok = false;} else{hide(errorConfirmPassword);}

        adjustHeight()
        return ok;
    }

    async function hashPassword(pw) {
        const enc = new TextEncoder();
        console.log(enc);
        const data = enc.encode(pw);
        console.log(data);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        console.log(hashBuffer);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        console.log(hashArray);
        console.log(hashArray.map(b => b.toString(16).padStart(2,'0')).join(''));
        return hashArray.map(b => b.toString(16).padStart(2,'0')).join('');
        
    }

    async function saveUser(emailValue, passwordValue) {
        const hashed = await hashPassword(passwordValue);
        const usersJson = localStorage.getItem('users');
        const users = usersJson ? JSON.parse(usersJson) : [];
        // Проверка существования
        const existing = users.find(u => u.email.toLowerCase() === emailValue.toLowerCase());
        if (existing) {
            // показываем простую ошибку на почту
            errorEmail.textContent = "Пользователь с такой почтой уже существует";
            show(errorEmail);
            adjustHeight();
            return { ok: false, reason: 'exists' };
        }
        const user = {
            id: Date.now(),
            email: emailValue,
            passwordHash: hashed,
            createdAt: new Date().toISOString()
        };
        users.push(user);
        localStorage.setItem('users', JSON.stringify(users));
        // Сохраняем текущую сессию
        localStorage.setItem('currentUserId', String(user.id));
        return { ok: true, user };
    }

    registerBtn.addEventListener("click", async function(e){
        hashPassword(password.value);
        e.preventDefault();
        if(validate()){
            const emailVal = email.value.trim();
            const pwVal = password.value;
            const res = await saveUser(emailVal, pwVal);
            if(res.ok) {
                window.location.href = 'glav.html';
            } else {
                email.focus();
            }
        } else {
            if(errorEmail.classList.contains("visible")) email.focus();
            else if(errorPassword.classList.contains("visible")) password.focus();
            else confirmPassword.focus();
        }
    });

    [email, password, confirmPassword].forEach(function(el){
        el.addEventListener("input", validate);
    });
});

