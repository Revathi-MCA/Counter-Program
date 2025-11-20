let inc=document.getElementById("inc");
let dec=document.getElementById("dec");
let res=document.getElementById("res");
let result=document.getElementById("result");
count=0;

inc.onclick=function(){
    count++;
    result.textContent=count;
}
dec.onclick=function(){
    count--;
    result.textContent=count;
}
res.onclick=function(){
    count=0;
    result.textContent=count;
}

