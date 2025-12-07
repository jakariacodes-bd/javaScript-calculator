function DeleteMe() {
    document.getElementById("myResult").value = "" ;
}

function calculator(newValue){
    document.getElementById("myResult").value += newValue ;
}

function Answer() {
    var a = document.getElementById("myResult").value;
    var b = eval(a) ;
    document.getElementById("myResult").value = b;
}

function Back() {
    var current = document.getElementById("myResult").value;
    document.getElementById("myResult").value = current.slice(0, -1);
}
