import services from "../services.js";

const prflAvtr = document.querySelector("#profile-avatar");
const COLLEGE_NAME = "Chandigarh Group of Colleges, Landran";
const name = document.querySelector("#profile-name");
const username = document.querySelector("#profile-username");
const college = document.querySelector("#profile-college");
const abtCollege = document.querySelector("#about-college");
const department = document.querySelector("#profile-department");
const abtDepartment = document.querySelector("#about-department");
const degree = document.querySelector("#degree");
const location = document.querySelector("#profile-location");
const year = document.querySelector("#profile-passingYear");
const abtYear = document.querySelector("#about-passingYear");
const edtPrflBtn = document.querySelector("#edit-profile-btn");
const shareBtn = document.querySelector("#share-profile-btn");
const postsCount = document.querySelector("#stat-posts");
const followingCount = document.querySelector("#stat-following");
const followersCount = document.querySelector("#stat-followers");
const bio = document.querySelector("#profile-bio");
const coverImg = document.querySelector(".cover__img");
const cvrEdtBtn = document.querySelector("#edit-cover-btn");

const editForm = document.querySelector(".edit-profile-overlay");
const cancelBtnForm = document.querySelector("#cancel-edit-profile");
const closeEditProfile = document.querySelector("#close-edit-profile");
const editProfileModal = document.querySelector("#edit-profile-modal");

const profile_id= "user_001";

const user = services.getUserById(profile_id);

name.textContent= user.name;
username.textContent="@"+user.username;
college.textContent = COLLEGE_NAME;
year.textContent = user.graduationYear;
department.textContent = user.department;
location.textContent = user.hometown;
postsCount.textContent = user.postsCount
followersCount.textContent = user.followers.length;
followingCount.textContent = user.following.length;
bio.textContent= user.bio;
coverImg.src = user.coverImage;
prflAvtr.src = user.avatar;
abtCollege.textContent = COLLEGE_NAME;
abtDepartment.textContent = user.department;
abtYear.textContent = user.graduationYear;
degree.textContent = user.degree;

function showForm(){
    editForm.classList.add("active");
}

function hideForm(){
    editForm.classList.remove("active");
}

edtPrflBtn.addEventListener("click", showForm);
cancelBtnForm.addEventListener("click", hideForm);
closeEditProfile.addEventListener("click", hideForm);
editProfileModal.addEventListener("click", hideForm);
