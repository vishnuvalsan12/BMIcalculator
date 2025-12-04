const Weight = document.getElementById('wei');
const Height = document.getElementById('hei');
const Result = document.getElementById('res');
const age = document.getElementById('age');



function cal() {
    if (age.value > 0) {
        let h = parseFloat(Height.value);
        let w = parseFloat(Weight.value);
        let BMI = w / (h * h)

        if (BMI < 18.5) {

            Result.value = "Underweight : Risk of nutrient deficiency, weakened immunity";
        }
        else if (BMI >= 18.5 && BMI < 24.9) {
            Result.value = `Normalweight : A good weight ${BMI}`
        }
        else if (BMI >= 25 && BMI < 29.9) {
            Result.value = "Overweight : Higher risk of heart disease, diabetes";
        }
        else if (BMI >= 30 && BMI < 34.9) {
            Result.value = "Obesity Class I : High health risk";
        }
        else if (BMI >= 35 && BMI < 39.9) {
            Result.value = "Obesity Class II : Very high health risk";
        }
        else {
            Result.value = "Obesity Class III : Extremely high health risk";
        }
    }
    else{
        Result.value = "Please Enter Age must be greater than (0)";
    }
}

function res() {
    Height.value = ""
    Weight.value = ""
    Result.value = "";
}