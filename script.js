let button = document.getElementById("getPosts");
let loading = document.getElementById("loading");
let error = document.getElementById("error");
let amount = document.getElementById("amount").value;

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
        
        let apibase = "https://jsonplaceholder.typicode.com/posts"
        if(amount != ""){
            console.log(amount != "");
            apibase += "?_limit="+ amount;
        }
        const response = await fetch(apibase);
        console.log(response);
        let json = await response.json();
        console.log(json);

        json.forEach(post => {
            const markup = 
            `<ul id="Post-${post.id}">
            <li>Title: ${post.title} </li>
            <li>Body: ${post.body} </li>
            <li>User ID: ${post.userId}</li>
            </ul>
            <br>`
            ;
            postdiv.append(markup);
        });
    } catch (errora) {
        console.error(errora);
        error.innerHTML = errora;
    } finally {
        loading.innerHTML = "Loading...";
    }
}

