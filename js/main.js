var inputName = document.getElementById("bookmarkName");
var inputUrl = document.getElementById("bookmarkURL");
var submitBtn = document.getElementById("submitBtn");
var tableContent = document.getElementById("tableContent");
var deleteBtns; 
var visitBtns;
var closeBtn = document.getElementById("closeBtn");
var boxModal = document.getElementById("messageBox");
var bookmarks = [];

if (localStorage.getItem("bookmarksList")) {
  bookmarks = JSON.parse(localStorage.getItem("bookmarksList"));
  for (var i = 0; i < bookmarks.length; i++) {
    displayBookmark(i);
  }
}

// Display Function 
// Adding click event to visit and delete buttons

function displayBookmark(indexOfWebsite) {
  var userURL = bookmarks[indexOfWebsite].inputUrl;
  var httpsRegex = /^https?:\/\//g;
  if (httpsRegex.test(userURL)) {
    validURL = userURL;
    fixedURL = validURL
      .split("")
      .splice(validURL.match(httpsRegex)[0].length)
      .join("");
  } else {
    var fixedURL = userURL;
    validURL = `https://${userURL}`;
  }
  var newBookmark = `
              <tr>
                <td>${indexOfWebsite + 1}</td>
                <td>${bookmarks[indexOfWebsite].inputName}</td>              
                <td>
                  <button class="btn btn-visit" data-index="${indexOfWebsite}">
                    <i class="fa-solid fa-eye pe-2"></i>Visit
                  </button>
                </td>
                <td>
                  <button class="btn btn-delete pe-2" data-index="${indexOfWebsite}">
                    <i class="fa-solid fa-trash-can"></i>
                    Delete
                  </button>
                </td>
            </tr>
            `;
  tableContent.innerHTML += newBookmark;

  // Delete Button

  deleteBtns = document.querySelectorAll(".btn-delete");
  if (deleteBtns) {
    for (var i = 0; i < deleteBtns.length; i++) {
      deleteBtns[i].addEventListener("click", function (e) {
        deleteBookmark(e);
      });
    }
  }

  // Visit Button 

  visitBtns = document.querySelectorAll(".btn-visit");
  if (visitBtns) {
    for (var i = 0; i < visitBtns.length; i++) {
      visitBtns[i].addEventListener("click", function (e) {
        visitWebsite(e);
      });
    }
  }
}

// Clear Input Function

function clearInput() {
  inputName.value = "";
  inputUrl.value = "";
}

// Capitalize Function

function capitalize(str) {
  let strArr = str.split("");
  strArr[0] = strArr[0].toUpperCase();
  return strArr.join("");
}

// Submit Function

submitBtn.addEventListener("click", function () {
  if (
    inputName.classList.contains("is-valid") &&
    inputUrl.classList.contains("is-valid")
  ) {
    var bookmark = {
      inputName: capitalize(inputName.value),
      inputUrl: inputUrl.value,
    };
    bookmarks.push(bookmark);
    localStorage.setItem("bookmarksList", JSON.stringify(bookmarks));
    displayBookmark(bookmarks.length - 1);
    clearInput();
    inputName.classList.remove("is-valid");
    inputUrl.classList.remove("is-valid");
  } else {
    boxModal.classList.remove("d-none");
  }
});

// Delete Function

function deleteBookmark(e) {
  tableContent.innerHTML = "";
  var deletedIndex = e.target.dataset.index;
  bookmarks.splice(deletedIndex, 1);
  for (var i = 0; i < bookmarks.length; i++) {
    displayBookmark(i);
  }
  localStorage.setItem("bookmarksList", JSON.stringify(bookmarks));
}

// Visit Function

function visitWebsite(e) {
  var websiteIndex = e.target.dataset.index;
  var httpsRegex = /^https?:\/\//;
  if (httpsRegex.test(bookmarks[websiteIndex].inputUrl)) {
    open(bookmarks[websiteIndex].inputUrl);
  } else {
    open(`https://${bookmarks[websiteIndex].inputUrl}`);
  }
}


var nameRegex = /^\w{3,}(\s+\w+)*$/;
var urlRegex = /^(https?:\/\/)?(w{3}\.)?\w+\.\w{2,}\/?(:\d{2,5})?(\/\w+)*$/;

inputName.addEventListener("input", function () {
  validate(inputName, nameRegex);
});

inputUrl.addEventListener("input", function () {
  validate(inputUrl, urlRegex);
});

function validate(element, regex) {
  var testRegex = regex;
  if (testRegex.test(element.value)) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
  }
}

// Close Modal Function

function closeModal() {
  boxModal.classList.add("d-none");
}


closeBtn.addEventListener("click", closeModal);

document.addEventListener("keydown", function (e) {
  if (e.key == "Escape") {
    closeModal();
  }
});

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("box-info")) {
    closeModal();
  }
});
