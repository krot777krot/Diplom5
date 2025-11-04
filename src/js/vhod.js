document.addEventListener("DOMContentLoaded", function(){

    const emailEl = document.querySelector(".reg__place1");
    const pwEl = document.querySelector(".reg__place2");
    const btn = document.querySelector(".reg__a1 button");
    const errEmail = document.getElementById("loginEmailError");
    const errPw = document.getElementById("loginPasswordError");

    function show(el, text) {el.textContent = text || el.textContent; el.classList.add("visible");}


    async function hashPassword(pw) {
        const enc = new TextEncoder();
        const data = enc.encode(pw);
        const hashBuffer = await crypto.subtle.digest('SHA-256', data);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        return hashArray.map(b => b.toString(16).padStart(2,'0')).join('');
    }

    btn.addEventListener("click", async function(e) {
        e.preventDefault();
        const email = emailEl.value.trim();
        const pw = pwEl.value;
        const usersJson = localStorage.getItem('users');
        console.log(usersJson);

        const users = usersJson ? JSON.parse(usersJson) : [];
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

        if (!user) {
            show(errPw, "Пользователь с такой почтой не найден");
            emailEl.focus();
            return;
        }

        const hashed = await hashPassword(pw);

        if (hashed !== user.passwordHash) {
            show(errPw, "Неверный пароль");
            pwEl.focus();
            return;
        }

        localStorage.setItem('currentUserId', String(user.id));
        window.location.href = 'glav.html';

    })







})