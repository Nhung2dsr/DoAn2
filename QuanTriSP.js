function save(){
    
    let TenSP =document.getElementById('TenSP').value;
    let GiaSP =document.getElementById('GiaSP').value;
    let Mota =document.getElementById('Mota').value;   
    let Quycach =document.getElementById('Quycach').value;
    let Sol =document.getElementById('Sol').value;
    let Tinhtrang =document.getElementById('Tinhtrang').value;
    let Xuatxu =document.getElementById('Xuatxu').value;
    
    console.log(TenSP,Quycach,Sol,GiaSP,Mota,Tinhtrang,Xuatxu);

    if(_.isEmpty(Tinhtrang)){
        MaSP="";
        document.getElementById('Tinhtrang-error').innerHTML="Vui lòng nhập mã sảm phẩm!";
    }
    else{
        document.getElementById('Tinhtrang-error').innerHTML="";
    }

    if(_.isEmpty(TenSP)){
        TenSP="";
        document.getElementById('TenSP-error').innerHTML="Vui lòng nhập tên sản phẩm!";
    }
    else if(TenSP.trim().length<=2){
        TenSP="";
        document.getElementById('TenSP-error').innerHTML="Không được nhỏ hơn 2!";
    }
    else{
        document.getElementById('TenSP-error').innerHTML="";
    }
    if(_.isEmpty(GiaSP)){
        GiaSP="";
        document.getElementById('GiaSP-error').innerHTML="Vui lòng nhập giá sản phẩm!";
    }
    else if(GiaSP === String){
        document.getElementById('GiaSP-error').innerHTML="Giá sản phẩm phải là một số";
    }
    else{
        document.getElementById('GiaSP-error').innerHTML="";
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

    if( TenSP && Quycach && Sol && GiaSP && Mota && Tinhtrang && Xuatxu){
        //  Lưu vào trong danh sách sản phẩm
        let sanphams= localStorage.getItem('sanphams') ? JSON.parse(localStorage.getItem('sanphams')) : [];
        sanphams.push(sanpham={
            TenSP:TenSP,
            Quycach:Quycach,
            Sol:Sol,
            GiaSP:GiaSP,
            Mota:Mota,
            Tinhtrang:Tinhtrang,
            Xuatxu:Xuatxu
        });
        localStorage.setItem('sanphams', JSON.stringify(sanphams));
        this.renderListSanPham();
        alert('Thêm sản phẩm thành công!');
    }
}
function renderListSanPham(){
    let sanphams = localStorage.getItem('sanphams') ? JSON.parse(localStorage.getItem('sanphams')) : [];
    
    let tableContent = "";

    if (sanphams.length === 0) {
        tableContent = `<tr><td colspan="9" style="text-align: center; padding: 10px;">Không có sản phẩm nào.</td></tr>`;
        document.getElementById('sanphamlist').innerHTML = tableContent;
        return;
    }

    tableContent = ` <tr style="background-color: pink">
        <td>Mã SP</td>
        <td>Tên Sản Phẩm</td>
        <td>Quy Cách</td>
        <td>Số lượng</td>
        <td>Giá sản phẩm</td>
        <td>Mô tả</td>
        <td>Tình trạng</td>
        <td>Xuất xứ</td>
        <td>Hành động</td>
    </tr>`;

    sanphams.forEach((sanpham, index) => {
        let sanphamId = index;
        tableContent += ` <tr>
            <td>${index + 1}</td>
            <td>${sanpham.TenSP}</td>
            <td>${sanpham.Quycach}</td>
            <td>${sanpham.Sol}</td>
            <td>${sanpham.GiaSP}</td>
            <td>${sanpham.Mota}</td>
            <td>${sanpham.Tinhtrang}</td>
            <td>${sanpham.Xuatxu}</td>
            <td>
                <a href="#" onclick="editSanPham(${sanphamId})">Edit</a> | 
                <a href="#" onclick="deletSanPham(${sanphamId})">Delete</a>
            </td>
        </tr>`;
    });

    document.getElementById('sanphamlist').innerHTML = tableContent;
}

function deletSanPham(id){
    let sanphams = localStorage.getItem('sanphams') ? JSON.parse(localStorage.getItem('sanphams')) : [];
    if(confirm("Bạn có muốn xóa không?")){
        sanphams.splice(id, 1);
        localStorage.setItem("sanphams", JSON.stringify(sanphams));
        renderListSanPham(); // Gọi lại để cập nhật bảng
    }
}

 
 function editSanPham(sanphamId){
    let sanphams= localStorage.getItem('sanphams') ? JSON.parse(localStorage.getItem('sanphams')) : [];
    TenSP.value=sanphams[sanphamId].TenSP;
    Quycach.value=sanphams[sanphamId].Quycach;
    Sol.value=sanphams[sanphamId].Sol;
    GiaSP.value=sanphams[sanphamId].GiaSP;
    Mota.value=sanphams[sanphamId].Mota;
    Tinhtrang.value=sanphams[sanphamId].Tinhtrang;
    Xuatxu.value=sanphams[sanphamId].Xuatxu;
    document.getElementById("sanphamId").value=sanphamId;
    document.getElementById("btn").style.display="none";
    document.getElementById("btnCapNhat").style.display="inline-block";
 }
 function capNhatSanPham() {
    let sanphams= localStorage.getItem('sanphams') ? JSON.parse(localStorage.getItem('sanphams')) : [];
    let index= document.getElementById("sanphamId").value
    sanphams[index]={
        TenSP:TenSP.value,
        Quycach:Quycach.value,
        Sol:Sol.value,
        GiaSP:GiaSP.value,
        Mota:Mota.value,
        Tinhtrang:Tinhtrang.value,
        Xuatxu:Xuatxu.value
    }
    localStorage.setItem("sanphams",JSON.stringify(sanphams));
    renderListSanPham();
 }
 function Reset(){
    TenSP.value="";
    Quycach.value="";
    Sol.value="";
    GiaSP.value="";
    Mota.value="";
    Tinhtrang.value="";
    Xuatxu.value="";
    document.getElementById("btn").style.display="inline-block";
    document.getElementById("btnCapNhat").style.display="none";

 }
