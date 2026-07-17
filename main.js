'use strict'

//calculator pages navigation

const navLinks = document.querySelectorAll('.nav-link');
const pages = document.querySelectorAll('.page')


navLinks.forEach(link =>{
    link.addEventListener('click', ()=>{
        navLinks.forEach(nav=>{nav.classList.remove('active')});
        pages.forEach(page =>{page.classList.remove('active')});
        link.classList.add('active')
        document.getElementById(link.dataset.page).classList.add('active')
    })
})


//mobile nav toggle
const nav = document.querySelector('nav');
const bar = document.querySelector('#menu-icon');
const modal =document.querySelector('.modal')

bar.addEventListener('click', ()=>{
    nav.classList.toggle('active')

    if(nav.classList.contains('active')) {
        bar.classList.toggle("fa-bars");
        bar.classList.toggle("fa-xmark");
        modal.classList.toggle("active")
    } else {
        bar.classList.toggle("fa-bars");
        bar.classList.toggle("fa-xmark"); 
        modal.classList.toggle("active")
    }

    modal.addEventListener('click', ()=>{
        nav.classList.remove('active')
        modal.classList.remove('active')
        bar.classList.add("fa-bars");
        bar.classList.remove("fa-xmark");
    })
})



//sci calculator logic

const sciInput = document.getElementById("sci-input");

const sciButtons = document.querySelectorAll(".num-btn, .func-btn");
const sciHistory = document.querySelector('.hist')

let expression = "";

let calcHist = JSON.parse(localStorage.getItem('calcHist')) || []

//looping through each button and using the value set in it's data attributes 
sciButtons.forEach(button => {
    button.addEventListener("click", () => {

        const value = button.dataset.number;

        switch (value) {

            case "AC":
                expression = "";
                break;

            case "DEL":
                expression = expression.slice(0, -1);
                break;

            case "=":
                calculate();
                return;

            case "sin(":
            case "cos(":
            case "tan(":
            case "log(":
            case "√(":
            case "∛(":
                expression += value;
                break;

            case "x²":
                expression += "^2";
                break;

            case "x³":
                expression += "^3";
                break;

            case "x!":
                expression += "!";
                break;

            default:
                expression += value;
        }

        sciInput.value = expression;
    });
});


//functions for sin, cos and tan, converting the default value from radians to degree

function sinDeg(x) {
    return Math.sin(x * Math.PI / 180);
}

function cosDeg(x) {
    return Math.cos(x * Math.PI / 180);
}

function tanDeg(x) {
    return Math.tan(x * Math.PI / 180);
}


//factorial operation function
function factorial(n) {

    if (n < 0) return "Error";

    if (!Number.isInteger(n)) return "Error";

    let ans = 1;

    for (let i = 2; i <= n; i++) {
        ans *= i;
    }

    return ans;
}


//performs the calculation logic
function calculate() {
    try {
        const originalExpression = expression;
        let exp = expression;

        // Square
        exp = exp.replace(/(\d+(\.\d+)?)\^2/g, (_, num) => {
            return `(${num}*${num})`;
        });
        // cube
        exp = exp.replace(/(\d+(\.\d+)?)\^3/g, (_, num) => {
            return `(${num}*${num}*${num})`;
        });

        // Factorial
        exp = exp.replace(/(\d+)!/g, (_, num) => {
            return factorial(Number(num));
        });

        // Square Root
        exp = exp.replace(/√\(([^()]+)\)/g, (_, num) => {
            return Math.sqrt(Number(num)).toFixed(6);
        });

        // Cube Root
        exp = exp.replace(/∛\(([^()]+)\)/g, (_, num) => {
            return Math.cbrt(Number(num)).toFixed(6);
        });

        // Log Base 10
        exp = exp.replace(/log\(([^()]+)\)/g, (_, num) => {
            return Math.log10(Number(num)).toFixed(6);
        });

        // Sin
        exp = exp.replace(/sin\(([^()]+)\)/g, (_, num) => {
            return sinDeg(Number(num)).toFixed(6);
        });

        // Cos
        exp = exp.replace(/cos\(([^()]+)\)/g, (_, num) => {
            return cosDeg(Number(num)).toFixed(6);
        });

        // Tan
        exp = exp.replace(/tan\(([^()]+)\)/g, (_, num) => {
            return tanDeg(Number(num)).toFixed(6);
        });

        let answer = Function("return " + exp)();

        if (!isFinite(answer)) {
            throw Error();
        }

        expression = answer.toString();

        sciInput.value = expression;

        
        //stores the calculation values in an object which would then be unshifted into an array stored to the local storage that would then be used to display it's history
        const calcData = {
            cId : Date.now(),
            cHist : originalExpression,
            cValue : sciInput.value
        }
        
        calcHist.unshift(calcData);

        localStorage.setItem('calcHist', JSON.stringify(calcHist))
       

         addToHistory()

    } catch {
        expression = "";
        sciInput.value = "Error";
    }
}

document.addEventListener("keydown", (e) => {

    const value = e.key;

    if (
        "0123456789+-*/().".includes(value)
    ) {
        expression += value;
        sciInput.value = expression;
    }

    if (value === "Backspace") {
        expression = expression.slice(0, -1);
        sciInput.value = expression;
    }

    if (value === "Enter") {
        e.preventDefault();
        calculate();
    }
});


//controls the operation of adding a calculation to the history
function addToHistory(){

    sciHistory.innerHTML = "";

    calcHist.forEach(hist => {

        let divItem = document.createElement("div");
        let span = document.createElement("span");
        let button = document.createElement("button");

        divItem.className = "hist-item";

        span.textContent = `${hist.cHist} = ${hist.cValue}`;

        span.dataset.userInput = hist.cHist;

        button.textContent = "Delete";
        button.className = "hist-btn";

        button.addEventListener("click", () => {
            deleteHist(hist.cId);
        });

        span.addEventListener("click", () => {
            expression = span.dataset.userInput;
            sciInput.value = expression;
        });

        divItem.appendChild(span);
        divItem.appendChild(button);

        sciHistory.appendChild(divItem);

    });

}

addToHistory()

//deletes the intended calcuated history item from the array in th localstorage
function deleteHist(histId){

    calcHist = calcHist.filter(hist => hist.cId !== histId);

    localStorage.setItem("calcHist", JSON.stringify(calcHist));

    addToHistory();

}



//complete bmi calculation js logic

const bmiWeight = document.getElementById('bmi-weight');
const bmiHeight = document.getElementById('bmi-height');

const bmiForm = document.querySelector('.bmi-form')
const bmiKg = document.getElementById('bmi-kg')
const bmilb = document.getElementById('bmi-lb');
const bmiCm = document.getElementById('bmi-cm')
const bmiInc = document.getElementById('bmi-in')
const bmi = document.querySelector('.result')
let bmiVal;
let remItem = document.querySelector('.rem-item')
let remText = document.querySelector('.rem-text');
let remRem = document.querySelector('.rem-rem');
const bmiCategory = document.querySelectorAll('.cat-item')



function validateForm(){

    //validates the weight input field if the value is empty or the value is not a valid number

    if(bmiKg.checked && bmiWeight.value.trim() == '') {
        errorMessage(bmiWeight, 'Input your weight in kilogram')
        return;
    } else if(bmiKg.checked && isNaN(bmiWeight.value)){
        errorMessage(bmiWeight, 'Input a valid weight value')
        return;
    } else if(bmilb.checked && bmiWeight.value.trim() == '') {
        errorMessage(bmiWeight, 'Input your weight in pounds')
        return;
    } else if(bmilb.checked && isNaN(bmiWeight.value)) {
        errorMessage(bmiWeight, 'Input a valid weight value')
        return;
    } else {
        clearError(bmiWeight)
    }

    //validates the height input field if the value is empty or the value is not a valid number

      if(bmiCm.checked && bmiHeight.value.trim() == '') {
        errorMessage(bmiHeight, 'Input your height in centimeters')
        return;
    } else if(bmiCm.checked && isNaN(bmiHeight.value)){
        errorMessage(bmiHeight, 'Input a valid height value')
        return;
    } else if(bmiInc.checked && bmiHeight.value.trim() == '') {
        errorMessage(bmiHeight, 'Input your height in inches')
        return;
    } else if(bmiInc.checked && isNaN(bmiHeight.value)) {
        errorMessage(bmiHeight, 'Input a valid height value')
        return;
    } else {
        clearError(bmiHeight)
    }

  
    
}

//performs the bmi calculation 
function calcBmi(wei, hei){
    if(bmiKg.checked && bmiCm.checked) {
        bmiVal = wei / ((hei/100))**2

    } else if(bmiKg.checked && bmiInc.checked) {
        bmiVal = (wei / ((hei * 0.0254))**2 )

    } else if(bmilb.checked && bmiCm.checked) {
        bmiVal = ((wei * 0.453592) / (hei/100)**2)

    } else if(bmilb.checked && bmiInc.checked) {
        bmiVal = ((wei * 0.453592) / (hei * 0.0254)**2)

    } 

    bmi.textContent = bmiVal.toFixed(1);
    return bmiVal;
  
}


//controls displaying the result and appropriate remark for each calculated bmi calue

function remark(item){
    if(item <= 18.5) {
        remText.textContent = 'Underweight';
        remRem.textContent = 'Weight is lower than healthy range'
        remItem.style.backgroundColor = '#2564eb6f'
        remItem.style.color = '#06225e';
        removeColor();
        bmiCategory[0].style.backgroundColor = '#2564eb6f'
    } else if(item < 25) {
         remText.textContent = 'Healthy Weight';
        remRem.textContent = 'Good you are healthy'
        remItem.style.backgroundColor = 'rgba(147, 229, 142, 0.557)'
        remItem.style.color = 'rgb(3, 95, 3)';
        removeColor();
        bmiCategory[1].style.backgroundColor = 'rgba(147, 229, 142, 0.557)'
    } else if( item < 30) {
         remText.textContent = 'Overweight';
        remRem.textContent = 'Higher than the healthy range';
         remItem.style.backgroundColor = '#d977065c'
        remItem.style.color = '#8b4c03';
        removeColor();
        bmiCategory[2].style.backgroundColor = '#d977065c'
    } else if(item < 35) {
         remText.textContent = 'Obesity Class I';
        remRem.textContent = 'High health risk';
        remItem.style.backgroundColor = '#ea56078a'
        remItem.style.color = '#933603';
        removeColor();
        bmiCategory[3].style.backgroundColor = '#ea56078a'
    } else if(item < 40) {
         remText.textContent = 'Obesity Class II';
        remRem.textContent = 'Very high health risk';
        remItem.style.backgroundColor = '#dc26265f'
        remItem.style.color = '#8e1010';
        removeColor();
        bmiCategory[4].style.backgroundColor = '#dc26265f'
    } else if(item >= 40) {
         remText.textContent = 'Obesity Class III';
        remRem.textContent = 'Extremly high health risk';
        remItem.style.backgroundColor = '#991b1baf'
        remItem.style.color = '#8a1616';
        removeColor();
        bmiCategory[5].style.backgroundColor = '#991b1baf'
    } else {
         remText.textContent = 'no remark yet';
        remRem.textContent = 'calculate BMI to check your category';
        remItem.style.backgroundColor = '#346b8d'
        remItem.style.color = 'white';
        bmi.textContent = '0'
        removeColor();
    }

}

//displays and removes the error messages during form validation

function errorMessage(input, message){
    const error = document.getElementById(input.id + '-error')
    error.textContent = message;
    error.classList.add('active')

}
function clearError(input){
    const error = document.getElementById(input.id + "-error");
    error.textContent = "";
    error.classList.remove("active");
}

//looping through all the bmi result categories to remove the background color of each category so that it doesn't stay on when a new category bmi value is gotten

function removeColor(){
    bmiCategory.forEach(cat =>{cat.style.backgroundColor = 'transparent'})
}

bmiForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    validateForm()
    calcBmi(bmiWeight.value, bmiHeight.value)
    remark(bmiVal)
})




//complete unit conversion logic




const unitNav = document.querySelectorAll('.unit-nav');
const unitPage = document.querySelectorAll('.unit-page')

//controls navigation to the different unit conversion interfaces

unitNav.forEach(nav =>{
    nav.addEventListener('click', ()=>{
        unitNav.forEach(unit =>{unit.classList.remove('active')});
        unitPage.forEach(page =>{page.classList.remove('active')});
        nav.classList.add('active');
        document.getElementById(nav.dataset.unit).classList.add('active')
    })
})


//controls the validation of all input fields to prevent repitions 
function getValidNumber(input, output, showEmptyError = false) {

    const value = input.value.trim();

    if (value === "") {

        output.value = "";

        if (showEmptyError) {
            errorMessage(input, "Field cannot be left empty");
        } else {
            clearError(input);
        }

        return null;
    }

    const number = Number(value);

    if (Number.isNaN(number)) {
        output.value = "";
        errorMessage(input, "Please enter a valid number");
        return null;
    }

    clearError(input);

    return number;
}


//conversion logic for length units

let conValue = 0;

const lengthInput = document.getElementById('length-input')
const lengthOutput = document.getElementById('length-output');
const m = document.getElementById('m')
const cm = document.getElementById('cm')
const mm = document.getElementById('mm')
const conM = document.getElementById('con-m')
const conCm = document.getElementById('con-cm')
const conMm = document.getElementById('con-mm')
const lengthBtn = document.querySelector('.length-calc-btn')


//carries out the conversion of length units 
function convertLength(value){
    //metter conversion
    if(m.checked && conM.checked) {
        lengthOutput.value = value
    }
   else if(m.checked && conCm.checked) {
        conValue = (value * 100);
        lengthOutput.value = conValue
   } else if(m.checked && conMm.checked) {
        conValue = (value * 1000);
        lengthOutput.value = conValue
   }

   //cm conversion
   if(cm.checked && conCm.checked) {
        lengthOutput.value = value
   } else if (cm.checked && conM.checked) {
        conValue = (value / 100);
        lengthOutput.value = conValue;
   } else if(cm.checked && conMm.checked) {
        conValue = (value * 10);
        lengthOutput.value = conValue;
   }

   //mm conversion 
   if(mm.checked && conMm.checked) {
    lengthOutput.value = value
   } else if(mm.checked && conM.checked) {
        conValue = (value / 1000);
        lengthOutput.value = conValue;
   } else if(mm.checked && conCm.checked) {
    conValue = (value / 10);
        lengthOutput.value = conValue;
   }
}

//automatically converts the inputed value immediately user starts inputting a value and checks for validation
lengthInput.addEventListener("input", () => {

    const number = getValidNumber(lengthInput, lengthOutput);

    if (number === null) return;

    convertLength(number);

});
//converts the the value when another unit from the default has been selected 
lengthBtn.addEventListener("click", () => {

    const number = getValidNumber(lengthInput, lengthOutput, true);

    if (number === null) return;

    convertLength(number);

});




//for weight conversions

const weightInput = document.getElementById('weight-input')
const weightOutput = document.getElementById('weight-output');
const weightBtn = document.querySelector('.weight-calc-btn')

const kg = document.getElementById('kg')
const g = document.getElementById('g')
const lb = document.getElementById('lb')
const conKg = document.getElementById('con-kg')
const conG = document.getElementById('con-g')
const conLb = document.getElementById('con-lb')


//weight conversion logic
function convertWeight(value){
    //kg conversion
    if(kg.checked && conKg.checked) {
        weightOutput.value = value
    }
   else if(kg.checked && conG.checked) {
        conValue = (value * 1000);
        weightOutput.value = conValue
   } else if(kg.checked && conLb.checked) {
        conValue = (value * 2.20462);
        weightOutput.value = conValue
   }

   //g conversion
   if(g.checked && conG.checked) {
        weightOutput.value = value
   } else if (g.checked && conKg.checked) {
        conValue = (value / 1000);
        weightOutput.value = conValue;
   } else if(g.checked && conLb.checked) {
        conValue = (value / 453.592);
        weightOutput.value = conValue;
   }

   //lb conversion 
   if(lb.checked && conLb.checked) {
    weightOutput.value = value
   } else if(lb.checked && conKg.checked) {
        conValue = (value / 2.20462);
        weightOutput.value = conValue;
   } else if(lb.checked && conG.checked) {
    conValue = (value * 453.592);
        weightOutput.value = conValue;
   }
}

//converts weight value on input, checks for input validation and displays possible errors with the solution to fix them to the user
weightInput.addEventListener("input", () => {

    const number = getValidNumber(weightInput, weightOutput);

    if (number === null) return;

    convertWeight(number);

});

//converts when the user manual click the btn after selecting another unit different from the default
weightBtn.addEventListener("click", () => {

    const number = getValidNumber(weightInput, weightOutput, true);

    if (number === null) return;

    convertWeight(number);

});





//for temperature conversions

const tempInput = document.getElementById('temp-input')
const tempOutput = document.getElementById('temp-output');
const tempBtn = document.querySelector('.temp-calc-btn')
const c = document.getElementById('c')
const f = document.getElementById('f')
const k = document.getElementById('k')
const conC = document.getElementById('con-c')
const conF = document.getElementById('con-f')
const conK = document.getElementById('con-k')

//controls the conversion logic for temprature  units
function convertTemperature(value){
    //celsius  conversion
    if(c.checked && conC.checked) {
        tempOutput.value = value
    }
   else if(c.checked && conF.checked) {
        conValue = ((value * (9/5)) + 32);
        tempOutput.value = conValue
   } else if(c.checked && conK.checked) {
        conValue = (value + 273);
        tempOutput.value = conValue
   }


   //fahrient conversion

   if(f.checked && conF.checked) {
        tempOutput.value = value
   } else if (f.checked && conC.checked) {
        conValue = (value - 32) * 5/9;
        tempOutput.value = conValue;
   } else if(f.checked && conK.checked) {
        conValue = ((value - 32)*(5/9)) +273;
        tempOutput.value = conValue;
   }


   //k conversion 

   if(k.checked && conK.checked) {
    tempOutput.value = value
   } else if(k.checked && conC.checked) {
        conValue = (value - 273);
        tempOutput.value = conValue;
   } else if(k.checked && conF.checked) {
    conValue = ((value - 273) * 9/5) + 32;
        tempOutput.value = conValue;
   }
}

tempInput.addEventListener("input", () => {

    const number = getValidNumber(tempInput, tempOutput);

    if (number === null) return;

    convertTemperature(number);

});


tempBtn.addEventListener("click", () => {

    const number = getValidNumber(tempInput, tempOutput, true);

    if (number === null) return;

    convertTemperature(number);

});





//volume conversion

const volInput = document.getElementById('vol-input')
const volOutput = document.getElementById('vol-output');
const volBtn = document.querySelector('.vol-calc-btn')
const l = document.getElementById('l')
const ml = document.getElementById('ml')
const m3 = document.getElementById('m3')
const conL = document.getElementById('con-l')
const conMl = document.getElementById('con-ml')
const conM3 = document.getElementById('con-m3')


//controls the convrsion of volume units
function convertVolume(value){
    //litre  conversion
    if(l.checked && conL.checked) {
        volOutput.value = value
    }
   else if(l.checked && conMl.checked) {
        conValue = (value * 1000);
        volOutput.value = conValue
   } else if(l.checked && conM3.checked) {
        conValue = (value / 1000);
        volOutput.value = conValue
   }


   //ml conversion

   if( ml.checked && conMl.checked) {
        volOutput.value = value
   } else if (ml.checked && conL.checked) {
        conValue = (value / 1000) ;
        volOutput.value = conValue;
   } else if(ml.checked && conM3.checked) {
        conValue = (value / 1000000);
        volOutput.value = conValue;
   }


   //m3 conversion 

   if(m3.checked && conM3.checked) {
    volOutput.value = value
   } else if(m3.checked && conL.checked) {
        conValue = (value * 1000);
        volOutput.value = conValue;
   } else if(m3.checked && conMl.checked) {
    conValue = (value * 1000000);
        volOutput.value = conValue;
   }
}


volInput.addEventListener("input", () => {

    const number = getValidNumber(volInput, volOutput);

    if (number === null) return;

    convertVolume(number);

});

volBtn.addEventListener("click", () => {

    const number = getValidNumber(volInput, volOutput, true);

    if (number === null) return;

    convertVolume(number);

});
















