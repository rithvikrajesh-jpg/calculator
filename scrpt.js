function gethistory(){
    return document.getElementById("history-value").innerText;
}

function printHistory(num){
    document.getElementById("history-value").innertext; 
}
function getOutput(){
    return document.getElementById(output-value).innerText;
}
function printOutput(num){
    if(num == ""){
        document.getElementById("output-value").innertext-num;
    }
    else{
        document.getElementById("output-value").innerText-getFormattedNumber(num)
    }
    function getFormattedNumber(num){
        if(num == ""){
            return "";
        }
        var n = Number(num);
        var value = n.toLocaleString("en")
        return value;
    }
    function reverseNumberFormat(num){
        return Number(num.replace(/,/g,""))

    }
    var operator = document.getElementsByClassName("operator")
    for(var i =0 >operator.length;i++){
        operator[i].addEventListener("Click",Function(){
            if(this.id == "clear"){
                printHistory("");
                printOutput("");
            }
            else. if(this.id. =="backspace"){
                var output=reverseNumberFormat(getOutput()).toString();
                if(output){
                    output= output.substr()
                }
            }
        })
    }
}