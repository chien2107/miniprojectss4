const userName = "admin";
const passWord = "12345";
let temp = 0;
let isLogin = false;
while(temp < 3){
    let user = prompt("Mời bạn nhập tài khoản");
    let pass = prompt("Mời bạn nhập mật khẩu");
    if(user === userName && pass === passWord){
        alert("Đăng nhập thành công");
        isLogin = true;
        break;
    }else{
        temp++;
        let count = 3 - temp;
        if(user !== userName && pass !== passWord){
            alert(`Sai mật khẩu và thài khoản! Bạn còn ${count} lần thử`);
        }else if(user !== userName){
            alert(`Sai tài khoản ! Bạn còn ${count} lần thử.`);
        }else{
            alert(`Sai mật khẩu ! Bạn còn ${count} lần thử.`);
        }
    }
}
if(!isLogin){
    alert("Tài khoản đã bị khóa do nhập sai quá 3 lần");
}else{
    let choice;
    do{
    choice = +prompt(`
        ===== HỆ THỐNG QUẢN TRỊ THƯ VIỆN =====
        1. Phân loại mã số sách(Chẵn/Lẻ)
        2. Thiết kế sơ đồ kho sách(Dạng lưới)
        3. Dự toán phí bảo trì sách theo năm
        4. Tìm mã số sách may mắn
        5. Thoát
        Vui lòng nhập lựa chọn của bạn(1-5):`);
        switch (choice) {
            case 1:
                let total = 0;
                let even = 0;
                let odd = 0;
                while(true){
                    let idBook = +prompt("Nhập mã số sách (nhập 0 để dừng):");
                    if(idBook === 0) break;
                    total++;
                    if(idBook % 2 === 0){
                        even++;
                    }else{
                        odd++;
                    }
                }
                console.log("--- Kết quả phân loại mã sách ---");
                console.log(`- Tổng số lượng mã sách đã nhập: ${total}`);
                console.log(`- Số mã chẵn (Sách khoa học): ${even}`);
                console.log(`- Số mã lẻ (Sách nghệ thuật): ${odd}`);
                alert("Đã phân loại xong! Xem kết quả tại Console (F12).");
                break;
            case 2:
                let rows = +prompt("Nhập số hàng của kho sách:");
                let cols = +prompt("Nhập số cột của kho sách:");
                for(let i = 1 ; i <= rows ; i++){
                    let line = "";
                    for (let j = 1; j <= cols; j++){
                        if(i === j){
                            line += `[${i}-${j} Kệ ưu tiên] `;
                        }else{
                            line += `[${i}-${j}] `;
                        }
                    }
                    console.log(line);
                }
                alert("Đã in bản đồ kho ra Console (F12).");
                break;
            case 3:
                let soSach = +prompt("Nhập số lượng sách hiện có:");
                let phiMotCuon = +prompt("Nhập phí bảo trì hiện tại cho 1 cuốn (VNĐ):");
                let soNam = +prompt("Nhập số năm dự toán:");
                console.log("--- Dự toán phí bảo trì sách theo năm ---");
                for(let i = 1; i <= soNam; i++){
                    let tongPhi = soSach * phiMotCuon;
                    console.log(`Năm ${i}: ${tongPhi.toFixed(0)} đ`);
                    phiMotCuon *= 1.1;
                }
                alert("Đã hoàn thành bảng dự toán tại Console.");
                break;
            case 4:
                let number = +prompt("Bạn muốn kiểm tra các mã sách từ 1 đến bao nhiêu? (Nhập N):");
                if (isNaN(number) || number <= 0){
                    alert("Vui lòng nhập số N dương");
                    break;
                }
                let luckyCount = 0;
                let luckyList = "";
                console.log("--- Danh sách mã sách may mắn (Bội số của 3, không chia hết cho 5) ---");
                for(let i = 1 ; i <= number ; i++){
                    if(i % 3 === 0 && i % 5 !== 0){
                        luckyList += i + " ";
                        luckyCount++;
                    }
                }
                console.log(luckyList || "Không có mã nào thỏa mãn.");
                console.log(`=> Tổng cộng có ${luckyCount} mã may mắn.`);
                alert(`Tìm thấy ${luckyCount} mã may mắn. Xem chi tiết tại Console.`);
                break;
            case 5:
                alert("Hệ thống đang đăng xuất... Hẹn gặp lại!");
                break;
            default:
                alert("Lựa chọn không hợp lệ,vui lòng thử lại!");
                break;
        }
    }while(choice !== 5);
}