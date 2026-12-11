let email_input = document.getElementById("exampleInputEmail1");
let password_input = document.getElementById("exampleInputPassword1");
let submit = document.getElementById("submit");

function fakeapi() {
    let email = email_input.value.trim();
    let password = password_input.value;
  // بررسی خالی نبودن فیلدها
  if (email === "" || password.trim() === "") {
    alert("لطفاً ایمیل و پسورد را وارد کنید.");
    return;
  }

  // بررسی فرمت ایمیل
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    alert("لطفاً یک ایمیل معتبر وارد کنید.");
    return;
  }

  // بررسی حداقل طول پسورد
  if (password.length < 8) {
    alert("پسورد باید حداقل ۸ کاراکتر داشته باشد.");
    return;
  }



  return new Promise((resolve, reject) => {
    let xhr = new XMLHttpRequest();
    xhr.open("POST", "http://localhost:3000/users");

    xhr.setRequestHeader(
      "Content-Type",

      "application/json",
    );

    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        console.log("اطلاعات با موفقیت ارسال ش");
        console.log(xhr.responseText);
        resolve(xhr.responseText);
        alert("ثبت‌نام موفق بود!");
        email_input.value = "";
        password_input.value = "";
      } else {
        console.log("error:", xhr.responseText);
        reject(new Error("HTTP Error: " + xhr.status));
      }
    };
    xhr.onerror = function () {
      console.log("Network Error");
    };

    let user = {
      email: email_input.value,
      password: password_input.value,
    };

    xhr.send(JSON.stringify(user));
  });
}

submit.addEventListener("click", function () {
  fakeapi();
});
