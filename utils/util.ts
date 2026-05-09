export function convertPrice(value:number):string{
    let s=""
    if(value>=10000000){
        s= (value/10000000).toFixed(1)+'Cr'
    }
    else if(value>=100000){
        s= (value/100000).toFixed(1)+'L'
    }
    return "₹"+s;

}