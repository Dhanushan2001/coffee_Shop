function calc(){
    var num=parseInt(document.querySelector('#num').value);
    var unit=parseInt(document.querySelector('#unit').value);

    
    document.getElementById('total').innerHTML=num*unit;
    
    
}