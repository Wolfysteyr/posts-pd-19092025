let button = document.getElementById("getPosts");
let loading = document.getElementById("loading");
let error = document.getElementById("error");
let amount = document.getElementById("amount").value;
let postdiv = document.getElementById("posts");

button.addEventListener("click", createPost);


function createPost(){
    const data = fetchPosts();

    data.forEach(post => {
        const markup = 
    `<ul id="Post-${post.id}">
    <li>Title: ${post.title} </li>
    <li>Body: ${post.body} </li>
    <li>User ID: ${post.userId}</li>
    </ul>`;
        postdiv.append(markup);
    });
    


}

async function fetchPosts(){
    try {
        if(amount != ""){
            const response = await fetch('https://jsonplaceholder.typicode.com/posts'+"?_limit=" + amount);
        } else { 
            const response = await fetch('https://jsonplaceholder.typicode.com/posts')
        }
        let json = response.json();
        console.log(json);
        return json;
    } catch (errora) {
        console.error(errora);
        error.innerHTML = errora;
    } finally {
        loading.innerHTML = "Loading...";
    }
}

