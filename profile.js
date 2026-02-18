ui()
getuser()
getposts()

function getuser(){
  const id =  getcurrentuserid()

  axios.get(`https://tarmeezacademy.com/api/v1/users/${id}`)
    .then((response) =>{
      const user = response.data.data

      document.getElementById("email").innerHTML = user.email
      document.getElementById("name").innerHTML = user.name
      document.getElementById("username").innerHTML = user.username
      document.getElementById("postscount").innerHTML = user.posts_count
      document.getElementById("commentscount").innerHTML = user.comments_count

      document.getElementById("maininfoimg").src =
        user.profile_image ? user.profile_image : "./projectimgs/image.png"

      document.getElementById("name-posts").innerHTML = `${user.username}'s `
    })
}

function getposts(){
  const id = getcurrentuserid()

  axios.get(`https://tarmeezacademy.com/api/v1/users/${id}/posts`)
    .then((response) =>{
      const posts = response.data.data
      document.getElementById("userposts").innerHTML = ""

      for (const post of posts) {
        let posttitle = ""
        const currentUser = getcurrentuser()
        const ismypost = currentUser != null && post.author.id == currentUser.id

        let btncontent = ""
        if(ismypost){
          btncontent = `
            <button class="btn btn-danger" style="float:right; margin-left:5px"
              onclick="deletpost('${encodeURIComponent(JSON.stringify(post))}')">delete</button>

            <button class="btn btn-secondary" style="float:right"
              onclick="editpost('${encodeURIComponent(JSON.stringify(post))}')">edit</button>
          `
        }

        if(post.title != null){
          posttitle = post.title
        }

        const authorImg = post.author.profile_image ? post.author.profile_image : "./projectimgs/image.png"
        const postImg = post.image ? post.image : ""

        const content = `
          <div class="d-flex justify-content-center mt-5">
            <div class="col-9">
              <div class="card shadow-lg my-2">

                <div class="card-header d-flex align-items-center gap-2">
<span onclick="userclicked(event, ${post.author.id})">
                    <img src="${authorImg}" alt="" style="width:40px;height:40px;object-fit:cover;"
                      class="rounded-circle border border-3" >
                    <b>${post.author.name}</b>
                  </span>

                  <span class="ms-auto">${btncontent}</span>
                </div>

                <div class="card-body" onclick="postclicked(${post.id})" style="cursor:pointer">
                  ${postImg ? `<img src="${postImg}" style="width:100%;">` : ""}

                  <h6 style="color: rgb(110, 107, 107);">${post.created_at}</h6>
                  <h5>${posttitle}</h5>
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
        `

        document.getElementById("userposts").innerHTML += content

        const posttagsid = `posttags-${post.id}`
        document.getElementById(posttagsid).innerHTML = ""

        for (const tag of post.tags) {
          const tagcontent = `<button class="btn btn-sm rounded-5" style="background-color: gray; color: white;">${tag.name}</button>`
          document.getElementById(posttagsid).innerHTML += tagcontent
        }
      }
    })
}

function userclicked(event, userId){
  event.stopPropagation() 
  window.location = `profile.html?userid=${userId}`
}
function getcurrentuserid(){
    const urlParams = new URLSearchParams(window.location.search)
    const id= urlParams.get("userid")
    return id 
}