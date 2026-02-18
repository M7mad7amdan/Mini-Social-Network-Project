function ui(){
  let token = localStorage.getItem("token")
  let logoutdiv = document.getElementById('logoutdiv')
  let logindiv = document.getElementById('logindiv')
  let addbtn = document.getElementById('addbtn')

  if(token == null){
    if(addbtn != null){
      addbtn.style.setProperty("display","none","important")
    }
    if(logindiv) logindiv.style.setProperty("display","flex","important")
    if(logoutdiv) logoutdiv.style.setProperty("display","none","important")
  } else {
    if(addbtn != null){
      addbtn.style.setProperty("display","block","important")
    }
    if(logindiv) logindiv.style.setProperty("display","none","important")
    if(logoutdiv) logoutdiv.style.setProperty("display","flex","important")
  }
}

function loginbtnclick(){
  let username = document.getElementById('username-input').value
  let password = document.getElementById('password-input').value

  let params = {
    "username": username,
    "password": password
  }
toggellodar(true)
  axios.post("https://tarmeezacademy.com/api/v1/login", params)
    .then((response) => {
      toggellodar(false)
      localStorage.setItem("token", response.data.token)
      localStorage.setItem("user", JSON.stringify(response.data.user))

      let loginmodel = document.getElementById('loginmodel')
      let modelistance = bootstrap.Modal.getInstance(loginmodel)
      if(modelistance) modelistance.hide()

      alertlogin()
      ui()
    }).catch(() => {
            
      toggellodar(false)
     
    })
}

function regbtnclick(){
  let username = document.getElementById('regusername-input').value
  let password = document.getElementById('regpassword-input').value
  let name = document.getElementById('regname-input').value
  let imageprofile = document.getElementById('regimg-input').files[0]

  let formdata = new FormData()
  formdata.append("username", username)
  formdata.append("password", password)
  formdata.append("name", name)
  formdata.append("profile_image", imageprofile)

  const headers = {
    "Content-Type": "multipart/form-data",
  }
toggellodar(true)
  axios.post("https://tarmeezacademy.com/api/v1/register", formdata, { headers })
    .then((response) => {
      toggellodar(false)
      localStorage.setItem("token", response.data.token)
      localStorage.setItem("user", JSON.stringify(response.data.user))

      let regmodel = document.getElementById('regmodel')
      let modelistance = bootstrap.Modal.getInstance(regmodel)
      if(modelistance) modelistance.hide()

      alertreg()
      ui()
    })
    .catch(() => {
            
      toggellodar(false)
      alerterror()
    })
}

function logout(){
  localStorage.removeItem("token")
  localStorage.removeItem("user")
  alertlogout()
  ui()
}

function alertPostSuccess() {
  const alertPlaceholder = document.getElementById('alert')
  if(!alertPlaceholder) return

  alertPlaceholder.innerHTML = `
    <div class="alert alert-success alert-dismissible fade show" role="alert">
      New Post Has Been Created Successfully ✅
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
  `
  setTimeout(() => alertPlaceholder.innerHTML = "", 2000)
}

function alertPostError() {
  const alertPlaceholder = document.getElementById('alert')
  if(!alertPlaceholder) return

  alertPlaceholder.innerHTML = `
    <div class="alert alert-danger alert-dismissible fade show" role="alert">
      Please upload an image. Maximum allowed size is 2MB.
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
  `
  setTimeout(() => alertPlaceholder.innerHTML = "", 2000)
}

function alertlogin(){
  const alertPlaceholder = document.getElementById('alert')
  if(!alertPlaceholder) return

  alertPlaceholder.innerHTML = `
    <div class="alert alert-success alert-dismissible fade show" role="alert">
      Logged in successfully ✅
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
  `
  setTimeout(() => alertPlaceholder.innerHTML = "", 2000)
}

function alertlogout(){
  const alertPlaceholder = document.getElementById('alert')
  if(!alertPlaceholder) return

  alertPlaceholder.innerHTML = `
    <div class="alert alert-success alert-dismissible fade show" role="alert">
      Logged out successfully ✅
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
  `
  setTimeout(() => alertPlaceholder.innerHTML = "", 2000)
}

function alertreg(){
  const alertPlaceholder = document.getElementById('alert')
  if(!alertPlaceholder) return

  alertPlaceholder.innerHTML = `
    <div class="alert alert-success alert-dismissible fade show" role="alert">
      Account created successfully 🎉
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
  `
  setTimeout(() => alertPlaceholder.innerHTML = "", 2000)
}

function alerterror(){
  const alertPlaceholder = document.getElementById('alert')
  if(!alertPlaceholder) return

  alertPlaceholder.innerHTML = `
    <div class="alert alert-danger alert-dismissible fade show" role="alert">
      This username is already taken. Please choose another one.
      <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>
  `
  setTimeout(() => alertPlaceholder.innerHTML = "", 2000)
}

function getcurrentuser(){
  let user = null
  let storageuser = localStorage.getItem('user')
  if(storageuser != null){
    user = JSON.parse(storageuser)
  }
  return user
}

function postclicked(postid){
  window.location = `post.html?postId=${postid}`
}

function userclicked(event, userId){
  if(event) event.stopPropagation()
  window.location = `profile.html?userid=${userId}`
}

function editpost(postobject){
  let post = JSON.parse(decodeURIComponent(postobject))

  document.getElementById("postmodaltitle").innerHTML = "Edit Post"
  document.getElementById("create-input").value = post.title ?? ""
  document.getElementById("body-input").value = post.body ?? ""
  document.getElementById("edit-post-input").value = post.id
  document.getElementById("post-submit-edit").innerHTML = "Edit"

  let postmodal = new bootstrap.Modal(document.getElementById("createmodal"), {})
  postmodal.toggle()
}

function addbtnclicked(){
  document.getElementById("postmodaltitle").innerHTML = "Create A New Post"
  document.getElementById("create-input").value = ""
  document.getElementById("body-input").value = ""
  document.getElementById("edit-post-input").value = ""
  document.getElementById("post-submit-edit").innerHTML = "Create"
}

function deletpost(postobject){
  let post = JSON.parse(decodeURIComponent(postobject))
  document.getElementById("delete-post-id-input").value = post.id

  let postmodal = new bootstrap.Modal(document.getElementById("deletemodal"), {})
  postmodal.toggle()
}

function deletepostconfirm() {
  const postid = document.getElementById("delete-post-id-input").value
  const token = localStorage.getItem("token")

  axios.delete(`https://tarmeezacademy.com/api/v1/posts/${postid}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json"
    }
  })
  .then(() => {
    const modal = document.getElementById("deletemodal")
    const modalinstance = bootstrap.Modal.getInstance(modal)
    if(modalinstance) modalinstance.hide()

    if(typeof alertdelete === "function") alertdelete()
    if(typeof getposts === "function") getposts(true, 1)
  })
  .catch((error) => {
    console.log(error)
    alerterror()
  })
}

function createpost() {
  let postId = document.getElementById("edit-post-input").value
  let iscreate = postId == null || postId == ""

  let titlepost = document.getElementById('create-input').value
  let bodypost = document.getElementById('body-input').value
  let imagepost = document.getElementById('image-input').files[0]

  let formdata = new FormData()
  formdata.append("body", bodypost)
  formdata.append("title", titlepost)
  if(imagepost) formdata.append("image", imagepost)

  let token = localStorage.getItem("token")
  let url = ""

  if(iscreate) {
    url = `https://tarmeezacademy.com/api/v1/posts`
  } else {
    formdata.append("_method", "put")
    url = `https://tarmeezacademy.com/api/v1/posts/${postId}`
  }

  axios.post(url, formdata, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data"
    }
  })
  .then(() => {
    toggellodar(false)
    let createmodal = document.getElementById('createmodal')
    let modelistance = bootstrap.Modal.getInstance(createmodal)
    if(modelistance) modelistance.hide()

    alertPostSuccess()
    if(typeof getposts === "function") getposts()
  })
  .catch(() => {
    alertPostError()
    toggellodar(false)
  })
} 
function profileclicked(){
 const user = getcurrentuser()
 const userId = user.id
  window.location = `profile.html?userid=${userId}`
}
function toggellodar(show = true){
    if(show){
        document.getElementById("lodar").style.visibility = "visible"

    }
else{
            document.getElementById("lodar").style.visibility = "hidden"

}
}