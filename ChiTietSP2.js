var i =1;
var n = 4;
function next(){
	if (i == n)
		i = 1;
	else
		i++;
	document.getElementById("imgBox").setAttribute("src","phan_" + i + ".jpg");
}

function back(){
	if (i == 1)
		i = n;
	else
		i--;
	document.getElementById("imgBox").setAttribute("src","phan_" + i + ".jpg");
}




