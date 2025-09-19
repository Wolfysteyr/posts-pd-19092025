let button = document.getElementById("getPosts");
let loading = document.getElementById("loading");
let error = document.getElementById("error");
let amount = document.getElementById("amount");

let postdiv = document.getElementById("posts");

button.addEventListener("click", fetchPosts);


function createPost(){
    // const data = fetchPosts();
    // console.log(data);
    // data.forEach(post => {
    //     const markup = 
    // `<ul id="Post-${post.id}">
    // <li>Title: ${post.title} </li>
    // <li>Body: ${post.body} </li>
    // <li>User ID: ${post.userId}</li>
    // </ul>`;
    //     postdiv.append(markup);
    // });

    // Object.entries(data).forEach(([key, value]) => {
    //     console.log(`${key}: ${value} `);
    // });


}

async function fetchPosts(){
    try {
        postdiv.innerHTML = "";
        loading.innerHTML = "Loading...";
        let apibase = "https://jsonplaceholder.typicode.com/posts"
        if(amount.value != ""){
            console.log(amount.value);
            apibase += "?_limit="+ amount.value;
        }
        let response = await fetch(apibase);
        console.log(response);
        let json = await response.json();
        console.log(json);

        json.forEach(post => {
            const markup = 
            `<ul id="Post-${post.id}">
            <li>Post ID: ${post.id} </li>
            <li>Title: ${post.title} </li>
            <li>Body: ${post.body} </li>
            <li>User ID: ${post.userId}</li>
            </ul>
            <br>`
            ;
            postdiv.innerHTML += (markup);
        });
    } catch (errora) {
        console.error(errora);
        error.innerHTML = errora;
    } finally {
        loading.innerHTML = ""
    }
}
