
function save(){
    
    let TenLSP = document.getElementById('TenLSP').value;
    let Mota = document.getElementById('Mota').value;   
    
    console.log(TenLSP,Mota);

    if(_.isEmpty(TenLSP)){
        TenLSP="";
        document.getElementById('TenLSP-error').innerHTML="Vui lòng nhập tên loại sản phẩm!";
    }
    else if(TenLSP.trim().length<=2){
        TenLSP="";
        document.getElementById('TenLSP-error').innerHTML="Không được nhỏ hơn 2!";
    }
    else{
        document.getElementById('TenLSP-error').innerHTML="";
    }
    if(_.isEmpty(Mota)){
        Mota='';
        document.getElementById('Mota-error').innerHTML="Vui lòng nhập mô tả sản phẩm!";
    }
    else if(Mota.trim().length<=2){
        Mota="";
        document.getElementById('Mota-error').innerHTML="Không được nhỏ hơn 2!";
    }
    else{
        document.getElementById('Mota-error').innerHTML="";
    }

    if( TenLSP && Mota){
        //  Lưu vào trong danh sách loại sản phẩm
        let loaisanphams= localStorage.getItem('loaisanphams') ? JSON.parse(localStorage.getItem('loaisanphams')) : [];
        loaisanphams.push(loaisanpham={
            TenLSP:TenLSP,
            Mota:Mota
        });
        localStorage.setItem('loaisanphams', JSON.stringify(loaisanphams));
        this.renderListLoaiSanPham();
		alert('Thêm loại sản phẩm thành công!');

}
}
function renderListLoaiSanPham(){
	let loaisanphams = localStorage.getItem('loaisanphams') ? JSON.parse(localStorage.getItem('loaisanphams')) : [];
    
    let tableContent = "";

    if (loaisanphams.length === 0) {
    tableContent = `<tr>
        <td colspan="5" style="text-align: center; padding: 10px;">Không có loại sản phẩm nào.</td>
    </tr>`;
    document.getElementById('loaisanphamlist').innerHTML = tableContent;
    return;
}

    tableContent = ` <tr style="background-color: pink">
        <td>Mã loại sản phẩm</td>
        <td>Tên loại sản phẩm</td>
        <td>Mô tả</td>
        <td>Hành động</td>
    </tr>`;

    loaisanphams.forEach((loaisanpham, index) => {
        let loaisanphamId = index;
        tableContent += ` <tr>
            <td>${index + 1}</td>
            <td>${loaisanpham.TenLSP}</td>
            <td>${loaisanpham.Mota}</td>
            <td>
                <a href="#" onclick="editLoaiSanPham(${loaisanphamId})">Edit</a> | 
                <a href="#" onclick="deletLoaiSanPham(${loaisanphamId})">Delete</a>
            </td>
        </tr>`;
    });

    document.getElementById('loaisanphamlist').innerHTML = tableContent;
}
 function deletLoaiSanPham(id){
	let loaisanphams = localStorage.getItem('loaisanphams') ? JSON.parse(localStorage.getItem('loaisanphams')) : [];
    if(confirm("Bạn có muốn xóa không?")){
        loaisanphams.splice(id, 1);
        localStorage.setItem("loaisanphams", JSON.stringify(loaisanphams));
        renderListLoaiSanPham(); // Gọi lại để cập nhật bảng
    }
}
 function editLoaiSanPham(loaisanphamId){
	let loaisanphams= localStorage.getItem('loaisanphams') ? JSON.parse(localStorage.getItem('loaisanphams')) : [];
    TenLSP.value= loaisanphams[loaisanphamId].TenLSP;
    Mota.value= loaisanphams[loaisanphamId].Mota;
    document.getElementById("loaisanphamId").value=loaisanphamId;
    document.getElementById("btn").style.display="none";
    document.getElementById("btnCapNhat").style.display="inline-block";
}
function capNhatLoaiSanPham() {
    let loaisanphams= localStorage.getItem('loaisanphams') ? JSON.parse(localStorage.getItem('loaisanphams')) : [];
    let index= document.getElementById("loaisanphamId").value
    loaisanphams[index]={
        TenLSP:TenLSP.value,
        Mota:Mota.value,
    }
    localStorage.setItem("loaisanphams",JSON.stringify(loaisanphams));
    renderListLoaiSanPham();
 }
 function Reset(){
    TenLSP.value="";
    Mota.value="";
    document.getElementById("btn").style.display="inline-block";
    document.getElementById("btnCapNhat").style.display="none";

 }






