function login(e){
    event.preventDefault();
    var username =document.getElementById("username").value;
    var password =document.getElementById("password").value;
    if(username==null || password == null ){
        alert("Vui lòng nhập thông tin cần nhập!!!")
    }
    else if (username=="nhung" && password=="123"){
        alert("Đăng nhập thành công")
        window.location.href="QuanTriNoiDung.html"
        
    }
    else{
        alert("Đăng nhập thất bại")
    }
}