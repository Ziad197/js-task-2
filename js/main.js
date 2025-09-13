function Converter(){
    var dollar = document.getElementById("dollar").value;
    var result = document.getElementById("result");


    if(dollar<0)
    {
        result.innerHTML="enter posative number";
        return false;
    }
    else if(isNaN(dollar))
    {
        result.innerHTML= "enter a number";
        return false;
    }
    else
    {
        result.innerHTML=dollar*48;
        return false;
    }
    
    
}