/*
Bài 1 (2 điểm): Viết hàm tạo mật khẩu ngẫu nhiên
Hàm generatePassword(length, suffix) sẽ tạo một chuỗi mật khẩu ngẫu nhiên với độ dài length và nối với hậu tố suffix (lưu ý độ dài length không tính suffix).

* Tạo hàm generatePassword(length, suffix) trả về chuỗi mật khẩu ngẫu nhiên với độ dài length nối với suffix. (0.5đ)
* Kiểm tra length phải là số nguyên dương nhỏ hơn 50. (0.5đ)
* Chuỗi mật khẩu ngẫu nhiên (trừ phần suffix) chỉ được phép chứa các ký tự trong allowedCharacters bao gồm chữ cái in hoa, thường và số. (0.5đ)
* Nếu người dùng không truyền suffix thì mặc định suffix là chuỗi rỗng. (0.5đ)
*/

const allowedCharacters =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

function generatePassword(length, suffix) {
  if (Number.isNaN(length) || length > 50 || length <= 0) {
    return "invalid";
  }
  // Xử lý và return về kết quả
  suffix = suffix || "";
  let password = "";
  for (let i = 0; i < length; i++) {
    // console.log(allowedCharacters[i]);
    const randomIndex = Math.floor(Math.random() * allowedCharacters.length);
    const randomChar = allowedCharacters[randomIndex];
    password += randomChar;
  }
  return password + suffix;
}

// Ví dụ:

// console.log(generatePassword(6, "_pass")); // Output: "Xy2aB9_pass"
// console.log(generatePassword(4, "_key")); // Output: "kL9m_key"
console.log(generatePassword(10)); // Output: "aB2cD9eF"
