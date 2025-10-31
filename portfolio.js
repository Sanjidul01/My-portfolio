

let menuList = document.getElementById("menuList")
        menuList.style.maxHeight = "0px";

        function toggleMenu(){
            if(menuList.style.maxHeight == "0px")
            {
                menuList.style.maxHeight = "300px";
            }
            else{
                menuList.style.maxHeight = "0px";
            }
        }


document.getElementById("email").addEventListener("input",inputheader);

function inputheader(){
	let error= document.getElementById("errormsg");

	if(!this.value.includes("@")){
		error.textContent="This is invalid Email Address";
		error.style.color="red";
		error.style.fontSize= "20px";
	}else{
		error.textContent="This is a vaild Email Address";
		error.style.color="#2AFF63";
		error.style.fontSize= "20px";
	}

}
document.getElementById("phone").addEventListener("input",inputmsg);

function inputmsg(){
	let error= document.getElementById("errormsg");

	if(!this.value.includes("01")){
		error.textContent="This is invalid Phone number";
		error.style.color="red";
		error.style.fontSize= "20px";
	}else{
		error.textContent="This is a vaild Phone number";
		error.style.color="#2AFF63";
		error.style.fontSize= "20px";
	}

}