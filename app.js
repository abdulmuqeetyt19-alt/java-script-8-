function showData() {

    var userName = document.getElementById("name").value;
    var userEmail = document.getElementById("email").value;
    var userPassword = document.getElementById("password").value;


    document.getElementById("result").innerHTML =
        "Name: " + userName + "<br>" +
        "Email: " + userEmail + "<br>" +
        "Password: " + userPassword;

    return false;
}


function expand() {
    var more = "Here is the full detail: This item is made from high-quality materials and is designed to last for years. It's available in multiple sizes and colors, with excellent customer reviews....";
    document.getElementById("info").innerHTML = more;
}

function deleteRow(rowId) {

  document.getElementById(rowId).className = "hidden";
}

function editRow(rowId) {
  
  document.getElementById("editForm").className = "";

  var row = document.getElementById(rowId);
  var name = row.cells[1].innerHTML;
  var marks = row.cells[2].innerHTML;


  document.getElementById("editName").value = name;
  document.getElementById("editMarks").value = marks;
}

