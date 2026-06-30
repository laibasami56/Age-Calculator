const btn = document.getElementById('btn'); 
const result = document.getElementById('result') ;
const birthday = document.getElementById('birthday');


function  ageCalculator(){
    const birthdayValue = birthday.value ;
    if(birthdayValue === ""){
        swal({
  title: "Birthday",
  text: "Please Enter your birthday!",
  icon: "warning",
  buttons: true
})

    }
    else{
        const age =  getAge(birthdayValue);
           result.innerText=`Your Age is ${age} ${ age > 1 ? "Years" : "Year"} old` ;

    }

}

function getAge(birthdayValue){
    const currentDate = new Date();
    const birthdayDate = new Date(birthdayValue);
    let age = currentDate.getFullYear()-birthdayDate.getFullYear();
    let month = currentDate.getMonth()-birthdayDate.getMonth();
    if(month <0 || (month === 0 && currentDate.getDate() < birthdayDate.getDate())){
        age--;
    }
    return age ;
}

btn.addEventListener('click' , ageCalculator) ;