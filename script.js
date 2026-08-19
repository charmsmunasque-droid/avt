let currentPage = 0;

const pages = [
    "birthdayPage",
    "messagePage",
    "questionPage",
    "yesPage"
];


function nextPage() {

    document
        .getElementById(pages[currentPage])
        .classList.remove("active");

    currentPage++;

    document
        .getElementById(pages[currentPage])
        .classList.add("active");
}


function yesClicked() {

    document
        .getElementById("questionPage")
        .classList.remove("active");

    document
        .getElementById("yesPage")
        .classList.add("active");

    currentPage = 3;

    createHearts();
}


function moveNoButton() {

    const button = document.getElementById("noButton");

    const maxX =
        window.innerWidth -
        button.offsetWidth -
        30;

    const maxY =
        window.innerHeight -
        button.offsetHeight -
        30;

    const randomX =
        Math.random() * maxX;

    const randomY =
        Math.random() * maxY;

    button.style.position = "fixed";

    button.style.left =
        randomX + "px";

    button.style.top =
        randomY + "px";
}


function createHearts() {

    for (let i = 0; i < 50; i++) {

        const heart =
            document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = "❤️";

        heart.style.left =
            Math.random() * 100 + "vw";

        heart.style.animationDelay =
            Math.random() * 2 + "s";

        document.body.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 5000);
    }
}