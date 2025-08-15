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
            let inputValue = inputBox.value.trim();
            let parts = inputValue.split("/");

            if (parts.length !== 3) {
                errorMsg.textContent = "لطفاً تاریخ را به صورت YYYY/MM/DD وارد کنید";
                outputBox.textContent = "";
                return;
            }

            let jy = parseInt(parts[0]);
            let jm = parseInt(parts[1]);
            let jd = parseInt(parts[2]);

            if (Number.isNaN(jy) || Number.isNaN(jm) || Number.isNaN(jd)) {
                errorMsg.textContent = "ورودی باید عدد باشد";
                outputBox.textContent = "";
                return;
            }
            if (jm < 1 || jm > 12 || jd < 1 || jd > 31) {
                errorMsg.textContent = "تاریخ نامعتبر است";
                outputBox.textContent = "";
                return;
            }

            errorMsg.textContent = "";

            let g = jalaliToGregorian(jy, jm, jd);
            outputBox.textContent = `${g.gd}, ${g.gm}, ${g.gy}`;
        }
    });
});
