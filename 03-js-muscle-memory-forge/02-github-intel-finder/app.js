const usernameInput = document.createElement('input');
usernameInput.placeholder = "Enter GitHub username (e.g. Azizul-11)";
const searchBtn = document.createElement('button');
searchBtn.innerText = "Search User"
const profileContainer = document.createElement('div');



document.body.appendChild(usernameInput);
document.body.appendChild(searchBtn);
document.body.appendChild(profileContainer);


function renderProfile(user) {
    const { name, login, bio, public_repos, followers, avatar_url } = user;

    const displayName = name ?? login;

    const displayBio = bio ?? "No bio Available";

    profileContainer.innerHTML = "";

    const avatar = document.createElement("img");
    avatar.src = avatar_url;
    avatar.width = 100;

    const Pname = document.createElement("h2");
    Pname.innerText = displayName;
    const DBio = document.createElement('p');
    DBio.innerText = displayBio
    const FBio = document.createElement('p');
    FBio.innerText = `Repos: ${public_repos} | Followers: ${followers}`;

    profileContainer.appendChild(avatar)
    profileContainer.appendChild(Pname)
    profileContainer.appendChild(DBio)
    profileContainer.appendChild(FBio)

}


function createUserFetcher(){
    const cache={};
    return async function(username){
        const key=username.toLowerCase();

        if(cache[key]){
            console.log("CACHE HIT - 0ms network cost", key);
            renderProfile(cache[key]);
            return
        }

        searchBtn.disabled = true;
    searchBtn.innerText = "Searching...."
    try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        if (!response.ok) {
            throw new Error(`User not found (${response.status})`);
        }
        const data = await response.json();
        cache[key]=data;
        renderProfile(data);
        console.log(data);
    } catch (error) {
        profileContainer.innerHTML = "";
        const ErrorP = document.createElement('p');
        ErrorP.innerText = error.message ||"User not found (404)"
        profileContainer.appendChild(ErrorP);
    }
    finally {
        searchBtn.disabled = false;
        searchBtn.innerText = "Search User";
    }
    }
}

const fetchUser=createUserFetcher();


searchBtn.addEventListener('click', () => {
    const username = usernameInput.value.trim();

    if (username == "") {
        return;
    }
    else {

        fetchUser(username)
    }
    usernameInput.value="";
})