var i =1;
var n = 3;
function next(){
	if (i == n)
		i = 1;
	else
		i++;
	document.getElementById("imgBox").setAttribute("src","co_" + i + ".jpg");
}

function back(){
	if (i == 1)
		i = n;
	else
		i--;
	document.getElementById("imgBox").setAttribute("src","co_" + i + ".jpg");
}

document.addEventListener("DOMContentLoaded", function () {
    // Xử lý nút tăng
    document.querySelectorAll(".plus").forEach(function (btn) {
        btn.addEventListener("click", function () {
            let input = this.parentElement.querySelector(".quantity");
            let value = parseInt(input.value) || 0;
            if (value < 10) {
                input.value = value + 1;
            }
        });
    });

    // Xử lý nút giảm
    document.querySelectorAll(".minus").forEach(function (btn) {
        btn.addEventListener("click", function () {
            let input = this.parentElement.querySelector(".quantity");
            let value = parseInt(input.value) || 0;
            if (value > 1) {
                input.value = value - 1;
            }
        });
    });
});


