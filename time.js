document.addEventListener("DOMContentLoaded", function () {
    const inputBox = document.getElementById("inputBox");
    const errorMsg = document.getElementById("errorMsg");
    const outputBox = document.getElementById("outputBox");

    function jalaliToGregorian(jy, jm, jd) {
        let gy;
        if (jy > 979) {
            gy = 1600;
            jy -= 979;
        } else {
            gy = 621;
        }

        let days =
            365 * jy +
            Math.floor(jy / 33) * 8 +
            Math.floor(((jy % 33) + 3) / 4) +
            jd +
            (jm < 7 ? (jm - 1) * 31 : (jm - 7) * 30 + 186);
        
        days += 78;

        gy += 400 * Math.floor(days / 146097);
        days %= 146097;

        if (days > 36524) {
            gy += 100 * Math.floor(--days / 36524);
            days %= 36524;
            if (days >= 365) days++;
        }

        gy += 4 * Math.floor(days / 1461);
        days %= 1461;

        if (days > 365) {
            gy += Math.floor((days - 1) / 365);
            days = (days - 1) % 365;
        }

        let sal_a = [0, 31, (gy % 4 === 0 && gy % 100 !== 0) || gy % 400 === 0 ? 29 : 28,
            31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        let gm;
        for (gm = 1; gm <= 12 && days >= sal_a[gm]; gm++) {
            days -= sal_a[gm];
        }
        let gd = days + 1;

        return { gy, gm, gd };
    }

    inputBox.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            console.log("Enter pressed, input:", inputBox.value);
            let inputValue = inputBox.value.trim();
            let parts = inputValue.split("/");

            errorMsg.classList.remove("show");
            outputBox.classList.remove("show");
            errorMsg.textContent = "";
            outputBox.textContent = "";

            if (parts.length !== 3) {
                errorMsg.textContent = "لطفاً تاریخ را به صورت YYYY/MM/DD وارد کنید";
                errorMsg.classList.add("show");
                return;
            }

            let jy = parseInt(parts[0]);
            let jm = parseInt(parts[1]);
            let jd = parseInt(parts[2]);
            console.log("Input values:", jy, jm, jd);

            if (Number.isNaN(jy) || Number.isNaN(jm) || Number.isNaN(jd)) {
                errorMsg.textContent = "ورودی باید عدد باشد";
                errorMsg.classList.add("show");
                return;
            }

            if (jm < 1 || jm > 12 || jd < 1) {
                errorMsg.textContent = "تاریخ نامعتبر است";
                errorMsg.classList.add("show");
                return;
            }

            let max_days;
            if (jm <= 6) {
                max_days = 31;
            } else if (jm <= 11) {
                max_days = 30;
            } else {
                let mod = jy % 33;
                let is_leap = [1, 5, 9, 13, 17, 22, 26, 30].includes(mod);
                max_days = is_leap ? 30 : 29;
            }

            if (jd > max_days) {
                errorMsg.textContent = "تاریخ نامعتبر است";
                errorMsg.classList.add("show");
                return;
            }

            let g = jalaliToGregorian(jy, jm, jd);
            console.log("Gregorian result:", g);
            outputBox.textContent = `${g.gy}/${String(g.gm).padStart(2, '0')}/${String(g.gd).padStart(2, '0')}`;
            outputBox.classList.add("show");
            console.log("Output set to:", outputBox.textContent);
        }
    });
});