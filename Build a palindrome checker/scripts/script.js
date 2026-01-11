const check = document.getElementById("check-btn")
const word = document.getElementById("text-input");
const result = document.getElementById("result")

const cleanInput = (input) => {
    const regex = /[^a-z0-9]/g;
    return input.toLowerCase().replace(regex,"");
}

const isPalindrome = (input) => {
    for (let left = 0, right = input.length-1; left < right; left++, right-- ){
        if (input[left] !== input[right]){
            return false
        }
    }
    return true;
}



check.addEventListener("click",(event)=>{

    let wordValue = word.value;

    if (wordValue === ""){
        alert("Please input a value");
        return
    }

    const input = cleanInput(wordValue);

    if (isPalindrome(input)){
        result.innerText = `${wordValue} is a palindrome.`
    } else{
        result.innerText = `${wordValue} is not a palindrome`
    }




    return


})