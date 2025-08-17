/*
- Kiểu dữ liệu trong JS (dynamic type):
    Number
    String
    Boolean: kiểu logic, chỉ có 2 giá trị là true hoặc false
    Undefined
    Null
    Symbol
    Function
    Object: object, array
    ....
- Biến, cách khai báo biến
- quy tắc đặt tên biến: k bdau bằng số, ký tự đặc biệt (trừ $, _), k chứa dấu cách, ký tự đặc biệt...
thường tuân the camelCase, snack_case
Biến là 1 đại lượng lưu trữ giá trị và có thể thay đổi theo thời gian
- Hằng số

- Toán tử:
    + toán tử gán: =, +=, -=, *=, /=
    + toán tử tăng giảm: ++, --
    + số học: +, -, *, /, %
    + toán tử chuỗi: "văn bản", 'văn bản', template string `văn bản`
    + toán tử so sánh: >, >=, <, <=, ==, !=, ===, !==  -----> trả về 1 giá trị Boolean
    ==, !=: chỉ so sánh giá trị, k so sánh kiểu dữ liệu 
    ===, !==: so sánh cả giá trị và kiểu dữ liệu ----> 99% trường hợp sử dụng

- Cấu trúc rẽ nhánh: if else, switch case, toán tử 3 ngôi: ĐK ? T : F;
- BT1: khai báo 1 biến số, kiểm tra số đó là chẵn hay lẻ, in kq ra màn hình
- BT2: khai báo 3 biến số, viết code tìm ra số lớn nhất. 
có 3 quả cà chua A B C, lấy ra quả lớn nhất, còn lại vứt đi. điều kiện: nhắm mắt và khi so sánh 
mỗi tay chỉ được cầm lên 1 quả

- Vòng lặp: for, while, do while
- áp dụng: viết code tính tổng các số tự nhiên từ 1 đến 10
let sum = 0; //1 3 6 10 15
for (let i = 1; i <= 5; i++){
    sum += i; //sum = 10 + 5
}
console.log(sum);

- đọc thêm về vòng lặp (tập trung vào for)
*/

// while (điều kiện){
//     // công việc
// }
 
// do {
//     //công việc
// } while (điều kiện);

let sum = 0;
let i = 1;

do {
    sum += i;
    i++;
} while (i <= 5);

console.log(sum);

