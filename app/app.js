let container = document.getElementById("container")

async function usersView() {
    const backEndLink = await fetch("https://jsonplaceholder.typicode.com/comments")
    const userGotting = await backEndLink.json()
    pushingUsersInHtml(container, userGotting);
    console.log(userGotting);

}
function pushingUsersInHtml(container, userGotting) {
    container.innerHTML = "";
    userGotting.forEach((user) => {
        const box = document.createElement("div")
        box.classList.add("boxUsers")

        box.innerHTML = `
            <div> <span>Name:</span> ${user.name}</div>
            <div> <span>Email:</span> ${user.email}</div>
            <div> <span>Body:</span> ${user.body}...</div>
            <div> <span>Post ID:</span> ${user.postId}</div>
        `;
        container.appendChild(box)

    })
};
usersView();