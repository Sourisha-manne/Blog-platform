function addPost(){

let title=document.getElementById("title").value;
let content=document.getElementById("content").value;

if(title=="" || content==""){
alert("Fill all fields");
return;
}

let post=document.createElement("div");
post.className="post";

post.innerHTML=`
<h2>${title}</h2>

<p>${content}</p>

<input type="text" class="commentText" placeholder="Write Comment">

<button onclick="addComment(this)">Comment</button>

<div class="comments"></div>

<button onclick="deletePost(this)">Delete Post</button>
`;

document.getElementById("posts").appendChild(post);

document.getElementById("title").value="";
document.getElementById("content").value="";
}

function addComment(btn){

let text=btn.previousElementSibling.value;

if(text==""){
alert("Write comment");
return;
}

let comment=document.createElement("p");

comment.innerHTML=text;

btn.nextElementSibling.appendChild(comment);

btn.previousElementSibling.value="";
}

function deletePost(btn){
btn.parentElement.remove();
}