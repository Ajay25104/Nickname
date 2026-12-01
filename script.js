
const styles = ["King", "Hero", "Legend", "Rockstar", "Gamer", "Queen", "Master"];

function generateNickname() {
    const name = document.getElementById("nameInput").value.trim();
    const output = document.getElementById("nicknameOutput");

    if (name === "") {
        output.innerText = "Please enter your name";
        return;
    }

    const randomStyle = Math.floor(Math.random() * styles.length);
    output.innerText = `${name}'s nickname is "${styles[randomStyle]}"`;
}

document.getElementById("generateNickname").addEventListener("click", generateNickname);
