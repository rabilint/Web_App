function addElement(login, avatar, repos_url, element) {
    const li = document.createElement('li');
    li.innerHTML = `
        <img src="${avatar}" alt="Avatar of ${login}" style="width:50px; height:50px;">
        <h3>${login}</h3>
        <a href="${repos_url}" target="_blank">View Repositories</a>
    `;
    element.appendChild(li);
}

async function fetchUsers() {
    try{
        let response = await fetch('https://api.github.com/users')

        if(!response.ok) {
            console.error('Error: ' + response.status)
            return
        }

        const usersListContainer = document.getElementById('users-list');

        const users = await response.json();

        users.forEach(user => {
            addElement(user.login, user.avatar_url, user.repos_url, usersListContainer);
        })
    } catch (error) {
        console.error('Fetch error: ', error)
    }
}


fetchUsers();