    let lastpage=1
    let currentpost =1 
    ui()
    getposts()
    
  function getposts(reload=true, page=1){
    toggellodar(true)
      axios.get(`https://tarmeezacademy.com/api/v1/posts?limit=2&page=${page}`)
    .then((response) =>{
        toggellodar(false)
        const posts = response.data.data
        lastpage = response.data.meta.last_page
        if(reload){
        document.getElementById('posts').innerHTML=" "
    }
for(post of posts) {
    console.log(post);
    let posttitle = ""
    let user= getcurrentuser()
    let ismypost = user != null && post.author.id == user.id
    let btncontent = ""

if(ismypost){
    btncontent =  `
        <button class="btn btn-danger" style="float:right; margin-left:5px" onclick="deletpost('${encodeURIComponent(JSON.stringify(post))}')">delete</button>

    <button class="btn btn-secondary" style="float:right" onclick="editpost('${encodeURIComponent(JSON.stringify(post))}')">edit</button>`
}


    if(post.title != null ){
post.title = post.title
    }
    const authorImg = post.author.profile_image
  ? post.author.profile_image
  : "./projectimgs/image.png";

let content = `
  <div class="d-flex justify-content-center mt-5">
    <div class="col-9">
      <div class="card shadow-lg my-2">

        <div class="card-header d-flex align-items-center gap-2">
          <a href="profile.html?userid=${post.author.id}"
             class="d-flex align-items-center gap-2 text-decoration-none text-dark"
             style="cursor:pointer;">
            <img src="${authorImg}"
                 style="width:40px;height:40px;object-fit:cover;"
                 class="rounded-circle border border-3">
            <b>${post.author.name}</b>
          </a>

          <span class="ms-auto">${btncontent}</span>
        </div>

        <div class="card-body" onclick="postclicked(${post.id})" style="cursor:pointer">
          ${post.image ? `<img src="${post.image}" style="width:100%;">` : ""}
          <h6 style="color: rgb(110, 107, 107);">${post.created_at}</h6>
          <h5>${post.title ?? ""}</h5>
          <p>${post.body}</p>
          <hr>
          <div>
            <span>(${post.comments_count}) comments</span>
            <span id="posttags-${post.id}"></span>
          </div>
        </div>

      </div>
    </div>
  </div>
`;

document.getElementById('posts').innerHTML += content 
const posttagsid = `posttags-${post.id}`
document.getElementById(posttagsid).innerHTML = ""
for(tag of post.tags)
{
let tagcontent = `<button class="btn btn-sm rounded-5" style="background-color: gray; color: white;">${tag.name}</button>`
document.getElementById(posttagsid).innerHTML +=tagcontent
}
}

    })
  }
   

function createpost() {
    let postId = document.getElementById("edit-post-input").value
    let iscreate = postId == null || postId == ""



  let titlepost = document.getElementById('create-input').value
  let bodypost = document.getElementById('body-input').value
let imagepost = document.getElementById('image-input').files[0]
  
let formdata = new FormData()
formdata.append("body",bodypost)
formdata.append("title",titlepost) 
formdata.append("image",imagepost)



  let token = localStorage.getItem("token")
  if(iscreate) {
   url = `https://tarmeezacademy.com/api/v1/posts`  
   axios.post(
    url,
    formdata,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type" : "multipart/form-data"

      }
    }
  )
  .then((response) => {
     createmodal = document.getElementById('createmodal')
  let modelistance = bootstrap.Modal.getInstance(createmodal)
  modelistance.hide()
    alertPostSuccess()
    getposts()

  })
  .catch((error) => {
        alertPostError()

  })
  }
  else {
    formdata.append("_method","put")

   url =  `https://tarmeezacademy.com/api/v1/posts/${postId}`
   axios.post(
    url,
    formdata,
    {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type" : "multipart/form-data"

      }
    }
  )
  .then((response) => {
     createmodal = document.getElementById('createmodal')
  let modelistance = bootstrap.Modal.getInstance(createmodal)
  modelistance.hide()
    alertPostSuccess()
    getposts()

  })
  .catch((error) => {
        alertPostError()

  })
  }


  
}
window.addEventListener("scroll",function(){
     
    let endofpage= window.innerHeight + window.scrollY >=  document.documentElement.scrollHeight



    if(endofpage && currentpost < lastpage){
        getposts(false, currentpost+1)
        currentpost = currentpost + 1
    }

  
});
function postclicked(postid){
window.location = `post.html?postId=${postid}`
} 
function editpost(postobject){
    
 let post = JSON.parse(decodeURIComponent(postobject))
  document.getElementById("postmodaltitle").innerHTML = "Edit Post"
    document.getElementById("create-input").value = post.title
  document.getElementById("body-input").value = post.body 
    document.getElementById("edit-post-input").value = post.id;
document.getElementById("post-submit-edit").innerHTML = "Edit"

  
   let postmodal = new bootstrap.Modal(document.getElementById("createmodal"),{})
   postmodal.toggle()
} 
function addbtnclicked(){
     let post = JSON.parse(decodeURIComponent(postobject))
  document.getElementById("postmodaltitle").innerHTML = "Create A New Post"
    document.getElementById("create-input").value = ""
  document.getElementById("body-input").value = ""
    document.getElementById("edit-post-input").value = ""
document.getElementById("post-submit-edit").innerHTML = "Create"

} 
function deletpost(postobject){
    
 let post = JSON.parse(decodeURIComponent(postobject))
document.getElementById("delete-post-id-input").value = post.id
  
   let postmodal = new bootstrap.Modal(document.getElementById("deletemodal"),{})
   postmodal.toggle()
} 
function deletepostconfirm() {
  const postid = document.getElementById("delete-post-id-input").value;
  const token = localStorage.getItem("token");

  axios.delete(`https://tarmeezacademy.com/api/v1/posts/${postid}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json"
    }
  })
  .then(() => {
    const modal = document.getElementById("deletemodal");
    const modalinstance = bootstrap.Modal.getInstance(modal);
    modalinstance.hide();

    alertdelete();    
    getposts(true, 1); 
  })
  .catch((error) => {
    console.log(error);
    alerterror();
  });
}

function alerterror(){
  const alertPlaceholder = document.getElementById('alert');

  alertPlaceholder.innerHTML = `
    <div class="alert alert-danger alert-dismissible fade show" role="alert">
There is an error .
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
  `;
  setTimeout(() => {
  alertPlaceholder.innerHTML = "";
}, 2000);

}
function alertdelete(){
  const alertPlaceholder = document.getElementById('alert');

  alertPlaceholder.innerHTML = `
    <div class="alert alert-success alert-dismissible fade show" role="alert">
Delete is completed succesfully  .
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
  `;
  setTimeout(() => {
  alertPlaceholder.innerHTML = "";
}, 2000);

}
