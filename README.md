# 📅 Jalali to Gregorian Date Converter

A simple and user-friendly web tool to convert Jalali (Persian) dates to Gregorian dates.  
Users can enter a Jalali date in YYYY/MM/DD format, press Enter (or click the Convert button), and instantly see the converted Gregorian date in Day, Month, Year format.

---

## ✨ Features

- Accurate conversion from Jalali to Gregorian without external APIs
- Leap year support
- Input validation (only numbers and valid dates)
- Clean and modern UI with custom CSS
- Enter key support for quick conversion

---

## 📂 Project Structure
project-folder/
│
├── index.html       # Main HTML file
├── time.css         # Styles and UI design
├── time.js          # Logic and date conversion script
└── README.md        # Project documentation

---

## 🚀 How to Use

1. Clone the repository or download the files:
     git clone https://github.com/username/jalali-to-gregorian.git
      Or download manually.

2. Open index.html in your browser.

3. Enter a Jalali date in the input box:
     1382/09/05
   
4. Press Enter or click the Convert button.

5. See the output in Gregorian format:
     21, 11, 2003
   
---

## 📜 Input Format

- Valid format:  
   YYYY/MM/DD
    Example:
   1403/05/20
  
- Rules:
  - Year, month, and day must be numbers.
  - Month must be between 1 and 12.
  - Day must be between 1 and 31.

---

## 🖼 UI Preview

![UI Preview](screenshot.png)

> ⚠ The screenshot above is just a sample. You can customize the style in time.css.

---

## 🔧 Conversion Logic

The main function of this project is jalaliToGregorian, which converts Jalali dates to Gregorian based on an accurate algorithm.  
It works without external libraries or APIs.
const g = jalaliToGregorian(jy, jm, jd);
console.log(`${g.gd}, ${g.gm}, ${g.gy}`);

---

## 📌 Notes

- Make sure to use English digits (0-9), not Persian/Arabic numerals.
- If the entered date is invalid, an error message will be shown.
- You can fully customize the appearance in time.css.

---

## 📄 License

This project is licensed under the MIT License.
