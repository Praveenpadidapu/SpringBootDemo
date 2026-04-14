async function showRandomUser() {
    const nameEl = document.getElementById("userName");
    const imgEl = document.getElementById("userImage");
    const desEl = document.getElementById("userDesignation");

    // Loading state
    nameEl.innerText = "Loading...";
    desEl.innerText = "Fetching user...";
    imgEl.src = "https://via.placeholder.com/150";

    try {
        const response = await fetch("https://randomuser.me/api/");
        const data = await response.json();

        const user = data.results[0];

        // Extract data
        const name = `${user.name.first} ${user.name.last}`;
        const image = user.picture.large;
        const country = user.location.country;

        // Small delay for smooth UX (optional but nice)
        setTimeout(() => {
            nameEl.innerText = name;
            imgEl.src = image;
            desEl.innerText = country;
        }, 300);

    } catch (error) {
        console.error("Error:", error);

        nameEl.innerText = "Error!";
        desEl.innerText = "Try again";
    }
}